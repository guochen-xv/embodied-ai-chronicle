#!/usr/bin/env python3
"""检索具身研究的公开材料，输出 JSON。要求 Python 3.9+，只用标准库。
  python3 search_sources.py papers "EgoScale dexterous manipulation"
  python3 search_sources.py web "site:mp.weixin.qq.com 星动纪元 顺丰 融资"
  python3 search_sources.py web "site:xiaohongshu.com/explore/ DiT4DiT"
  python3 search_sources.py filings 1159167 --limit 8
web 可用 Exa 公共 MCP。若配置 EXA_API_KEY，则通过 Exa 搜索 API 的请求头认证。
papers 支持可选 OPENALEX_API_KEY。首发日应回到预印本首版或公告正文核对。
"""
import argparse
import json
import os
import re
import sys
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

def request(url, body=None, headers=None, stream=False):
    options = {"User-Agent": "EmbodiedResearchStudyGroup/1.0", **(headers or {})}
    payload = None
    if body is not None:
        payload = json.dumps(body).encode()
        options["Content-Type"] = "application/json"
    with urlopen(Request(url, data=payload, headers=options), timeout=40) as response:
        text = response.read().decode("utf-8")
    if stream and not text.lstrip().startswith("{"):
        text = next((line[6:] for line in text.splitlines() if line.startswith("data: ")), "")
    return json.loads(text)

def papers(query, limit):
    params = {"search": query, "per_page": limit, "select": "id,title,doi,publication_date,primary_location"}
    key = os.getenv("OPENALEX_API_KEY")
    if key:
        params["api_key"] = key
    works = request("https://api.openalex.org/works?" + urlencode(params))["results"]
    return [{"title": x["title"], "doi": x["doi"], "index_date": x["publication_date"],
             "source": (x.get("primary_location") or {}).get("landing_page_url"), "id": x["id"]}
            for x in works]

def clean_public_url(url):
    if isinstance(url, str) and re.match(r"https?://(?:www\.)?xiaohongshu\.com/", url):
        return url.partition("?")[0]
    return url

def web(query, limit):
    key = os.getenv("EXA_API_KEY")
    if key:
        result = request("https://api.exa.ai/search", {"query": query, "type": "auto",
                         "numResults": limit}, {"x-api-key": key})
        return [{"title": x.get("title"), "source": clean_public_url(x.get("url")),
                 "indexed_date": x.get("publishedDate")} for x in result["results"]]
    args = {"query": query, "numResults": limit,
            "objective": "Find first-party dated papers, company or customer announcements, and original public posts."}
    result = request("https://mcp.exa.ai/mcp", {"jsonrpc": "2.0", "id": 1, "method": "tools/call",
                     "params": {"name": "web_search_exa", "arguments": args}},
                     {"Accept": "application/json, text/event-stream"}, stream=True)
    if "error" in result or result.get("result", {}).get("isError"):
        raise ValueError("Exa 公共接口暂不可用或已限流。可稍后再试，或在本机配置 EXA_API_KEY。")
    records = []
    text = "\n".join(x.get("text", "") for x in result["result"].get("content", []))
    for block in re.split(r"(?m)^Title: ", text)[1:]:
        url = re.search(r"(?m)^URL: (.+)$", block)
        date = re.search(r"(?m)^Published: (.+)$", block)
        if url:
            records.append({"title": block.splitlines()[0], "source": clean_public_url(url[1]),
                            "indexed_date": date[1] if date else None})
    return records

def filings(cik, limit):
    if not cik.isdecimal() or len(cik) > 10:
        raise ValueError("CIK 应为不超过十位的数字。")
    info = request("https://data.sec.gov/submissions/CIK" + cik.zfill(10) + ".json")
    forms = info["filings"]["recent"]
    return [{"issuer": info["name"], "date": date, "form": form, "accession": acc,
             "source": f"https://www.sec.gov/Archives/edgar/data/{int(cik)}/{acc.replace('-', '')}/{doc}"}
            for date, form, acc, doc in list(zip(forms["filingDate"], forms["form"],
                                                 forms["accessionNumber"], forms["primaryDocument"]))[:limit]]

def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("channel", choices=["papers", "web", "filings"])
    parser.add_argument("query")
    parser.add_argument("--limit", type=int, choices=range(1, 21), default=5, metavar="1-20")
    args = parser.parse_args()
    try:
        hits = {"papers": papers, "web": web, "filings": filings}[args.channel](args.query, args.limit)
    except HTTPError as error:
        sys.exit(f"公开服务返回 HTTP {error.code}。请检查访问权限、接口配额与服务状态。")
    except (URLError, TimeoutError, KeyError, ValueError) as error:
        sys.exit(str(error) if isinstance(error, ValueError) else "检索未完成，请检查网络或服务返回格式。")
    print(json.dumps({"channel": args.channel, "query": args.query, "results": hits},
                     ensure_ascii=False, indent=2))

if __name__ == "__main__":
    main()
