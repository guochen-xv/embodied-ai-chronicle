(() => {
  const key = 'embodied-chronicle.language';
  const url = new URL(location.href);
  let lang = url.searchParams.get('lang');
  try { lang ||= localStorage.getItem(key); } catch {}
  lang = lang === 'zh' ? 'zh' : 'en';
  const dictionary = window.englishText;
  const original = new WeakMap();
  const chinese = /[\u3400-\u9fff]/;
  const labels = ['alt','aria-label','placeholder','label','title'];
  const months = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
  function translate(value) {
    if (['，','。','、'].includes(value)) return dictionary[value];
    if (!value || typeof value !== 'string' || !chinese.test(value)) return value;
    const s = value.trim();
    if (s === '1954 — 至今') return '1954 — Present';
    if (dictionary[s]) return value.replace(s,()=>dictionary[s]);
    const fullImage = s.match(/^查看原图：(.+)$/);
    if (fullImage && dictionary[fullImage[1]]) return 'View full image: '+dictionary[fullImage[1]];
    const intro=s.match(/^从示教回放到现场策略更新。([0-9]+) 篇/);
    if (intro) return 'Explore '+intro[1]+' reports on robotics research and industrial deployment, from teach-and-playback systems to policies that learn in the field.';
    if (s.startsWith('年鉴共 ')) return 'The timeline includes '+window.YEARBOOK.entries.length+' reports, ordered by the first public release of a paper, experiment or company announcement. Each report dates earlier work and subsequent results separately.';
    if (s.includes(' · ') && s.split(' · ').some(part=>dictionary[part]) && !dictionary[s]) return s.split(' · ').map(translate).join(' · ');
    if (!dictionary[s] && s.endsWith(' ↗')) return translate(s.slice(0,-2))+' ↗';
    const date = s.match(/^(\d{4}) 年 (\d+)(?:–(\d+))? 月$/);
    if (date) return months[date[2]-1]+(date[3]?'–'+months[date[3]-1]:'')+' '+date[1];
    const count = s.match(/^(?:显示 )?(\d+) (家企业|家公司|条事件|条参与记录|条记录)$/);
    if (count) return count[1]+' '+({'家企业':'companies','家公司':'companies','条事件':'events','条参与记录':'exhibitor records','条记录':'records'})[count[2]];
    if (/^年鉴 · [0-9]/.test(s)) return s.replace('年鉴','Timeline');
    if (/^第 \d+–/.test(s)) return s.replace(/^第 /,'').replace(' 项，共 ',' of ').replace(' 项','');
    const translated = dictionary[s] || s;
    return value.replace(s,()=>translated);
  }
  window.englishLabel = translate;
  function localize(node, field) {
    const current = field ? node.getAttribute(field) : node.data;
    if (!current) return;
    const saved = original.get(node) || {};
    if (saved[field]?.shown !== current) {
      if (!chinese.test(current) && !['。','，','、'].includes(current.trim())) return;
      saved[field] = {zh:current};
      original.set(node,saved);
    }
    const state = saved[field];
    const text = state.zh.trim()==='。' ? '.' : translate(state.zh);
    state.shown = lang==='en' ? text : state.zh;
    if (state.shown===current) return;
    if (field) node.setAttribute(field,state.shown);
    else node.data=state.shown;
  }
  function visit(node) {
    if (node.nodeType===3) {
      if (!node.parentElement || node.parentElement.closest('script,style,code,pre,[data-language]')) return;
      if (node.parentElement.matches('option:not([value])')) node.parentElement.value=node.parentElement.textContent;
      localize(node,'');
      return;
    }
    if (node.nodeType!==1 || node.matches('script,style,[data-language]')) return;
    for (const field of labels) if(node.hasAttribute(field)) localize(node,field);
    for (const child of node.childNodes) visit(child);
  }
  const control = '<span data-language><button type="button" lang="en" data-lang="en">EN</button><span aria-hidden="true"> / </span><button type="button" lang="zh-CN" data-lang="zh">中文</button></span>';
  const host = document.querySelector('.navwrap, .mast nav, main > nav, body > header nav, nav');
  if (host) host.insertAdjacentHTML('beforeend',control);
  else document.body.insertAdjacentHTML('afterbegin',control);
  function refresh() {
    document.documentElement.lang = lang==='zh'?'zh-CN':'en';
    document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
    visit(document.documentElement);
  }
  const observer = new MutationObserver(records=>{
    for (const r of records) {
      if (r.type==='attributes') localize(r.target,r.attributeName);
      else if (r.type==='characterData') visit(r.target);
      else for (const node of r.addedNodes) visit(node);
    }
    for (const bar of document.querySelectorAll('.readerTop:not(:has([data-language]))')) {
      bar.insertAdjacentHTML('beforeend',control);
      bar.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
    }
  });
  observer.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:labels});
  refresh();
  window.addEventListener('pageshow',event=>{
    if (!event.persisted) return;
    try {
      lang=localStorage.getItem(key) || lang;
      refresh();
    } catch {}
  });
  document.addEventListener('click',event=>{
    const button=event.target.closest('[data-lang]');
    if (!button) return;
    lang=button.dataset.lang;
    try { localStorage.setItem(key,lang); } catch {}
    const target=new URL(location.href);
    target.searchParams.set('lang',lang);
    try { history.replaceState(history.state,'',target); } catch {}
    refresh();
    window.dispatchEvent(new Event('resize'));
  });
  // Local files may have separate storage origins. Carry the language across pages.
  function forward(event) {
    const anchor=event.target.closest('a[href]');
    if (!anchor || anchor.getAttribute('href').startsWith('#') || anchor.download) return;
    const target=new URL(anchor.href);
    if (target.origin!==location.origin || target.protocol!==location.protocol || !target.pathname.endsWith('.html')) return;
    target.searchParams.set('lang',lang);
    anchor.href=target.href;
  }
  document.addEventListener('click',forward,true);
  document.addEventListener('auxclick',forward,true);

  // All site pages load this script, including reports opened as local files.
  const viewer = document.createElement('script');
  viewer.src = new URL('image-viewer.js', document.currentScript.src);
  document.head.append(viewer);
})();
