# 具身纪事 · Embodied AI Chronicle

[在线阅读](https://guochen-xv.github.io/embodied-ai-chronicle/?lang=zh) · [English](https://guochen-xv.github.io/embodied-ai-chronicle/?lang=en)

一部从工业机械臂到具身智能的双线年鉴。沿时间轴阅读论文、真机实验与企业记录，比较同一项能力在实验室和实际部署中的表现。

## 阅读入口

- [历史年鉴](index.html) · 1954 年至 2026 年 11 月的学术与产业事件
- [企业专题](companies/index.html) · 研究团队、产品迭代、演示与客户记录
- [具身 Agent](discussion-agents.html) · [世界模型](discussion-world-models.html) · [强化学习](discussion-rl.html)
- [规模实验](discussion-scaling.html) · [上下文学习](discussion-icl.html) · [跨机械臂泛化](discussion-arms.html)
- [数据采集](discussion-data.html) · [触觉](discussion-tactile.html) · [仿真与评测](discussion-simulation.html) · [企业比较](discussion-companies.html)

## 本地运行

在仓库根目录使用 Python 3 启动静态服务器。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

浏览器打开 [中文版](http://127.0.0.1:8000/index.html?lang=zh) 或 [English](http://127.0.0.1:8000/index.html?lang=en)。macOS 用户也可以运行 `启动具身纪事.command`。YouTube 等第三方播放器需要联网，直接打开 HTML 时部分视频会显示原片链接。

## 内容维护

年鉴分期和专题条目保存在 `assets/yearbook.js`，原始事件与公司时间线分别见 `assets/data.js` 和 `assets/timeline-companies.js`。专题页面为静态 HTML。提交勘误时请附上页面、对应段落和原始来源，实验结果请注明任务、机器人和评测条件。

## 许可与来源

本仓库原创程序代码按 [MIT 许可证](LICENSE) 发布。文章、研究整理和数据表由各自权利人保留权利。论文图表、照片、演示视频、商标和外部嵌入内容的权利归原作者或相关机构所有，转载或再利用时请核对各来源的许可。第三方依赖与图标适用随附的许可证，见 [hls.js](assets/vendor/hls/LICENSE) 和 [时间轴图标](assets/timeline-icons/LICENSE)。
