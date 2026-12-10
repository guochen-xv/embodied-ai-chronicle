'use strict';
(() => {
const db=window.ARCHIVE;
const historyData=window.COMPANY_HISTORY;
const directory=historyData.companies;
const editions=historyData.years;
db.events.push(...historyData.events);
for(const event of db.events) Object.assign(event,historyData.patch[event.id]||{});
db.events.sort((a,b)=>(a.sortDate||a.date).localeCompare(b.sortDate||b.date));
const researchIds=new Set(historyData.researchIds);
const highlighted=e=>Boolean(e.feature||e.spotlight);
const orgURL=id=>href('timeline',{...defaults,company:id,mode:'all'});
function orgLink(id){
 return '<a href="'+orgURL(id)+'">'+esc(directory[id].name)+'</a>';
}
function orgMenu(){
 const group=(list,label)=>'<optgroup label="'+label+'">'+list.map(c=>'<option value="'+esc(c.id)+'" '+(route.company===c.id?'selected':'')+'>'+esc(c.name)+'</option>').join('')+'</optgroup>';
 const all=Object.values(directory);
 return '<select class="topicselect companySelect" data-company aria-label="选择公司轨迹"><option value="">所有公司</option>'+group(all.filter(c=>!c.extra),'公司目录')+group(all.filter(c=>c.extra),'其他大会参与方')+'</select>';
}
function displayPeriod(e){
 if(e.expo&&route.company){const [begin,end]=editions[e.expo].dates.split('/');return e.expo+'.'+begin.replace('-','.')+'–'+end.replace('-','.')}
 return shortDate(e);
}
function expoCompany(e){
 return e.expo&&route.company?editions[e.expo].records.find(r=>r.id===route.company):null;
}
function contextTitle(e){
 const r=expoCompany(e);
 return r?'WAIC '+e.expo+' · '+r.item:e.title;
}
function filmList(pairs){
 if(!pairs?.length)return '';
 return '<ul class="filmLinks">'+pairs.map(([c,n])=>{
  const m=directory[c].media[n];
  return '<li>'+ext(m.url,m.title)+' <small>'+esc(m.origin)+' · '+esc(m.check)+'</small>'+(m.page!==m.url?' '+ext(m.page,'出处'):'')+'</li>'
 }).join('')+'</ul>';
}
function profile(c){
 const missing=historyData.facets.filter(g=>!c.coverage[g].length);
 const media=c.media.map((_,i)=>[c.id,i]);
 return '<section class="profile">'+(history.state?.via?'<button class="plain orgReturn" data-previous>← 返回上一视图</button>':'')+'<a class="backlink" href="'+resetLink('timeline')+'">← 双线时间轴</a><h1>'+esc(c.name)+'</h1><p>'+esc(c.description||'按届查阅这家机构的展品、参与身份和出处。')+'</p><p class="profileLinks">'+(c.extra?'':'<a href="companies/'+esc(c.id)+'.html">企业专题 ↗</a> · <a href="atlas.html#company-'+esc(c.id)+'">产品目录 ↗</a> · ')+ext(c.source,'业务资料')+'</p><div class="coverageStrip">'+historyData.facets.map(g=>'<span>'+g+' <b>'+new Set(c.coverage[g].map(canonical)).size+'</b></span>').join('')+'<span>WAIC <b>'+c.waic.length+'</b> 届</span></div>'+(missing.length?'<p class="fine">待补有日期的材料　'+missing.join('、')+'。</p>':'')+(media.length?'<details><summary>产品与演示 · '+media.length+' 个视频入口</summary>'+filmList(media)+'</details>':'')+'</section>';
}
const roleOrder=['现场报道','现场联合展示','合作方展台','企业会后或现场自述','现场报道列名','展位指南','论坛日程'];
function editionRows(y){
 const v=editions[y],q=route.expoq.toLowerCase().trim();
 const rows=v.records.filter(r=>(!route.role||route.role===r.role)&&(!q||[r.company,r.item,...directory[r.id].aliases,window.englishLabel(r.item)].join(' ').toLowerCase().includes(q)))
 .sort((a,b)=>Number(b.id===route.company)-Number(a.id===route.company)||roleOrder.indexOf(a.role)-roleOrder.indexOf(b.role));
 if(!rows.length)return '<p role="status">没有匹配的参与记录。</p>';
 return '<p class="fine" role="status">'+rows.length+' 条参与记录</p><ul class="expoList">'+rows.map(r=>'<li><div>'+orgLink(r.id)+' <small>'+esc(r.role)+'</small></div><span>'+esc(r.item)+'</span><span>'+ext(r.source.url,'原文')+r.eventIds.map(i=>' · '+cross(i)).join('')+'</span></li>').join('')+'</ul>';
}
function editionPanel(y,inline=false){
 const v=editions[y];if(!v)return '';
 const roleCounts=new Map();v.records.forEach(r=>roleCounts.set(r.role,(roleCounts.get(r.role)||0)+1));
 const options=roleOrder.filter(r=>roleCounts.has(r)).map(r=>'<option value="'+r+'" '+(route.role===r?'selected':'')+'>'+r+' · '+roleCounts.get(r)+'</option>').join('');
 return '<section class="expoPanel" aria-label="WAIC 参展方"><div class="expoTitle"><div><h2>WAIC '+y+' · '+esc(v.title)+'</h2><p>上海　'+v.dates.replace('/',' 至 ')+' · '+v.records.length+' 条记录</p></div>'+(inline?'<button data-toggle-expo="'+y+'" class="control" aria-label="收起本届展会">×</button>':'')+'</div><div class="expoTools"><label>搜索展品或参展方 <input data-expoq type="search" value="'+esc(route.expoq)+'" placeholder="公司、产品、展位"></label><label>参与方式 <select data-role><option value="">全部证据</option>'+options+'</select></label></div><div data-expo-results>'+editionRows(y)+'</div><p class="fine">'+v.references.map(s=>ext(s.url,s.title)).join(' · ')+'</p></section>';
}
function editionButton(e){
 if(!e?.expo)return '';
 const open=route.expo===e.expo;
 return '<button class="expoToggle" data-toggle-expo="'+e.expo+'" aria-expanded="'+open+'">'+(open?'收起参展记录':'展开 '+editions[e.expo].records.length+' 条参与记录')+'</button>';
}

const {pages:events,byId,canonical,sequences}=assembleEventPages(db.events,window.EVENT_GROUPS,window.EVENT_SERIES);
const rawLinks=db.links;
db.links=rawLinks.map(r=>({...r,p:canonical(r.p),c:canonical(r.c)})).filter(r=>r.p!==r.c);
const main=document.querySelector('main');
const eras = window.YEARBOOK.eras;
const tracks = window.YEARBOOK.tracks || [];
const trackMap = new Map(tracks.map(t => [t.id, t]));
const yearbookRedirects = window.YEARBOOK.redirects || {};
// Date keys keep links stable when a period is subdivided.
const periodKeys = eras.map((_, i) => i ? eras[i - 1].until : '1954');
const legacyPeriods = ['1954','1997','2010','2022','2025','2026','2026-07'];
const idEra = e => eras.findIndex(era => e.date < era.until);
const rawEvents = new Map(db.events.map(e => [e.id, e]));
const earlyEvents = events.filter(e => idEra(e) === 0);
const yearbook = window.YEARBOOK.entries.map(entry => {
 const source = entry.primary || rawEvents.get(entry.anchor);
 const records = entry.members.map(id => rawEvents.get(id)).sort((a,b) => a.date.localeCompare(b.date));
 const lanes = [...new Set([...records.map(record => record.lane), ...(entry.sources?.length ? ['a'] : [])])];
 return {...entry, primary:source, date:source.date, image:source.image, 
   lanes, org:source.org, expo:source.expo, yearbook:true, evidence:records};
}).sort((a,b) => a.date.localeCompare(b.date));
const owners = new Map();
for (const entry of yearbook) {
 byId.set(entry.id, entry);
 for (const record of new Set([entry.primary,...entry.evidence])) {
  const id = canonical(record.id);
  if (!owners.has(id)) owners.set(id, new Set());
  owners.get(id).add(entry);
 }
}
const earlyChapter = yearbook[0];
const isYearbook = r => !(r.company || r.topic || r.q || r.lane || r.scope || r.mode==='all');
function yearbookItems(r) {
 return r.track ? yearbook.filter(e => e.tracks?.includes(r.track)) : yearbook;
}
function timelineItems(r) {
 return isYearbook(r) ? yearbookItems(r) : events.filter(e => matches(e,r));
}
const esc=v=>String(v??'').replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
const ext=(u,t)=>`<a class="source" target="_blank" rel="noopener noreferrer" href="${esc(u)}">${esc(t)} ↗</a>`;
const shortDate=e=>e.yearbook?(e.period||e.date):e.date.replaceAll('-','.');
const laneName=e=>e.lanes?.length>1?'学术 · 产业':e.lane==='a'?'学术':'产业';
const lane=e=>`<span class="lanemark"><i class="dot ${e.lane}"></i>${laneName(e)}</span>`;
const isMobile=()=>matchMedia('(max-width:700px)').matches;
const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const cleanHash=()=>location.hash.slice(1)||'timeline';
const reader=document.getElementById('eventReader');
let backgroundRoute, opener, readerOrigin, readerHasParent=false;
const mem=new Map();let route, currentEra=0,groups=[],currentList=[],scrollTick=0,resizeTick=0;
const defaults={mode:'featured',topic:'',q:'',lane:'',from:'timeline',scope:'',company:'',expo:'',expoq:'',role:'',period:'',track:''};
function parse(hash=cleanHash()){
 const [base,str='']=hash.split('?'),[view,id]=base.split('/'),p=new URLSearchParams(str);
 const r={...defaults,view:['timeline','index','about','read'].includes(view)?view:'timeline',id:canonical(id||''),record:id||''};
 for(const k of Object.keys(defaults))if(p.has(k))r[k]=p.get(k);
 if(r.topic==='工位与部署')r.topic='实际部署';
 if(!db.tags.includes(r.topic))r.topic='';if(!['a','i'].includes(r.lane))r.lane='';
 if(!['all','featured'].includes(r.mode))r.mode='featured';if(r.view==='index')r.mode='all';
 if(!Object.hasOwn(directory,r.company))r.company='';
 if(r.company)r.mode='all';
 if(!Object.hasOwn(editions,r.expo))r.expo='';
 if(!roleOrder.includes(r.role))r.role='';
 if(/^[0-6]$/.test(r.period))r.period=legacyPeriods[Number(r.period)];
 if(!periodKeys.includes(r.period))r.period='';
 if(!trackMap.has(r.track))r.track='';
 if(r.from!=='index')r.from='timeline';
 if(r.scope!=='grouped')r.scope='';
 return r;
}
function href(view,changes={}){
 const r={...defaults,...route,...changes,view};const p=new URLSearchParams();
 for(const k of Object.keys(defaults))if(r[k]&&r[k]!==defaults[k])p.set(k,r[k]);
 return '#'+view+(view==='read'?'/'+encodeURIComponent(r.id):'')+(p.size?'?'+p:'');
}
function readURL(id,extra={}){
 return href('read',{from:route.view==='read'?route.from:route.view==='index'?'index':'timeline',id:canonical(id),...extra});
}
function matches(e,r){
 if(r.scope==='grouped'&&!e.records)return false;
 if(r.company&&!e.orgIds?.includes(r.company))return false;
 if(r.mode!=='all'&&!highlighted(e)||r.lane&&!(e.lanes||[e.lane]).includes(r.lane))return false;
 const participants=e.expo?editions[e.expo].records.filter(x=>!r.company||x.id===r.company):[];
 if(r.topic&&!e.tags.includes(r.topic)&&!(r.topic==='触觉'&&participants.some(x=>directory[x.id].group==='触觉与手'||x.item.includes('触觉'))))return false;
 if(!r.q)return true;
 const names=(e.orgIds||[]).flatMap(id=>directory[id].aliases);
 return [e.id,e.title,e.original,e.org,e.theme,e.summary,e.date,...e.tags,...names,...(e.records||[]).flatMap(x=>[x.id,x.title,x.summary,x.original,x.date,x.org]),...participants.map(x=>x.item)].flatMap(value=>[value,window.englishLabel(value)]).join(' ').toLowerCase().includes(r.q.trim().toLowerCase());
}
const key=r=>[r.view,r.mode,r.topic,r.q,r.lane,r.scope,r.company,r.expo,r.expoq,r.role,r.period,r.track].join('|');
function snapshot(){
 if(!route)return;
 if(route.view==='timeline'||route.view==='index')mem.set(key(route),{x:document.querySelector('.axis-scroll')?.scrollLeft||0,y:scrollY,era:currentEra});
}
function go(url,replace=false,restore=null){
 snapshot();
 const opening=url.startsWith('#read/');
 const current=location.hash||'#timeline';
 if(opening&&reader.open)replace=true;
 const state=replace?history.state:{via:current};
 if(opening&&!reader.open&&route?.view!=='read'){
  readerOrigin=current;
  readerHasParent=!replace;
  if(state)state.readerOrigin=current;
 }
 try {
  if(replace)history.replaceState(state,'',url);else history.pushState(state,'',url);
 }catch(err){
  if(err.name!=='SecurityError')throw err;
  if(replace)location.replace(url);else location.hash=url.slice(1);
 }
 render(restore);
}
const resetLink=(view)=>href(view,{...defaults,mode:view==='index'?'all':'featured'});
function nav(){
 document.querySelectorAll('[data-nav]').forEach(a=>{let v=a.dataset.nav;a.classList.toggle('active',v===(route.view==='read'?route.from:route.view));a.href=resetLink(v)});
 document.querySelector('[data-home]').href=resetLink('timeline');
}
function cover(){
 return `<section class="cover"><div><div class="eyebrow">机器人双线史 <span aria-hidden="true">/</span> 1954 — 2026</div><h1>从机械臂，<br>到<span class="accent">具身智能</span>。</h1><p>从示教回放到现场策略更新。${yearbook.length} 篇年鉴报告按历史分期对读机器人研究、企业投入与实际应用。</p><div class="coverActions"><a class="primary" href="${readURL(earlyChapter.id,{mode:'featured',topic:'',q:'',lane:''})}">从 1954 年读起 <span aria-hidden="true">→</span></a><button class="plain" data-jump="${eras.length-1}">跳到当代 <span aria-hidden="true">↘</span></button></div></div>
 <figure class="coverFig"><div class="plate"><img src="assets/welding.webp" alt="一列汽车车身穿过通用汽车工厂的自动焊装工位"></div><figcaption><span><b class="captionkey">1969</b> 通用汽车 Lordstown 工厂的焊装线</span><a href="https://ifr.org/robot-history" target="_blank" rel="noopener">IFR 档案 ↗</a></figcaption></figure></section>`;
}
function selectTopics(){return `<select class="topicselect" data-topic aria-label="筛选研究方向"><option value="">所有方向</option>${db.tags.map(t=>`<option ${t===route.topic?'selected':''}>${esc(t)}</option>`).join('')}</select>`;}
function isPlayable(m){return m?.type==='video'||m?.type==='embed';}
function videoCount(e){
 if(!e?.yearbook)return 0;
 if(e===earlyChapter)return 2;
 let n=0;
 if(isPlayable(e.cover))n++;
 if(isPlayable(e.exhibit))n++;
 for(const sec of e.sections||[])if(sec[2])for(const m of sec[2])if(isPlayable(m))n++;
 if(!n&&e.evidence?.some(r=>r.media?.file))n=1;
 return n;
}
function node(e){
 if(!e)return '';
 const thumbnail=(e.cover && !isPlayable(e.cover) && e.cover.src) ? e.cover.src : e.cover?.poster || (e.image ? 'assets/'+e.image+'.webp' : '');
 const trackTag=e.yearbook&&e.tracks?.length?(route.track&&e.tracks.includes(route.track)?trackMap.get(route.track)?.short:trackMap.get(e.tracks[0])?.short):'';
 const subtitle=e.yearbook?[e.type,trackTag].filter(Boolean).join(' · '):expoCompany(e)?.role||e.feature?.label||e.org;
 const demos=videoCount(e);
 const demoBadge=demos?`<span class="demoBadge" title="含演示">▶ ${demos}</span>`:'';
 return `<a class="node ${e.lane}" aria-haspopup="dialog" data-event="${esc(e.id)}" href="${readURL(e.id)}"><div class="nodehead"><time class="cardDate" datetime="${e.date}">${displayPeriod(e)}</time><span class="nodeFlags">${demoBadge}<span class="lane-name">${lane(e)}</span></span></div><div class="nodebody">${thumbnail?`<img class="nodethumb" loading="lazy" alt="" src="${esc(thumbnail)}">`:''}<div class="nodeText"><h3>${esc(contextTitle(e))}</h3><small>${esc(subtitle)}</small></div></div></a>`;
}
function makeGroups(list){
 const out=[];let current=null;
 for(const e of list){
  const label=e.yearbook?e.date:shortDate(e);
  if(e.yearbook||!current||label!==current.label||current[e.lane]){
   const continuation=current?.label===label;
   current={label,continuation,era:idEra(e)};out.push(current);
  }
  current[e.lane]=e;
 }
 return out;
}
function eraBar(list){return `<div class="eraNav" aria-label="按历史分期跳转">${eras.map((er,i)=>`<button data-jump="${i}" ${list.some(e=>idEra(e)===i)?'':'disabled'}><strong>${er.name}</strong><small>${er.period}</small></button>`).join('')}</div>`;}
function trackBar(){
 if(!tracks.length)return '';
 const allBtn=`<button type="button" data-track="" class="${route.track?'':'active'}" aria-pressed="${!route.track}"><span>全部</span><small>${yearbook.length}</small></button>`;
 const btns=tracks.map(t=>{
  const count=yearbook.filter(e=>e.tracks?.includes(t.id)).length;
  const active=route.track===t.id;
  return `<button type="button" data-track="${esc(t.id)}" title="${esc(t.name)}" class="${active?'active':''}" aria-pressed="${active}"><span>${esc(t.short||t.name)}</span><small>${count}</small></button>`;
 }).join('');
 return `<div class="trackNav" role="toolbar" aria-label="按研究主线筛选">${allBtn}${btns}</div>`;
}
function trackBanner(){
 const t=trackMap.get(route.track);if(!t)return '';
 const links=(t.discussions||[]).map(([url,label])=>`<a class="trackLink" href="${esc(url)}">${esc(label)} ↗</a>`).join('');
 return `<div class="trackBanner"><div class="trackMeta"><strong>${esc(t.name)}</strong><span>${esc(t.question)}</span></div>${links?`<div class="trackLinks">${links}</div>`:''}</div>`;
}
const empty=()=>'<p class="empty">当前条件下没有事件。<button data-reset>清除筛选</button></p>';
function timeline(){
 const curated=isYearbook(route);
 currentList=timelineItems(route);groups=makeGroups(currentList);
 const firstEra=groups[0]?.era||0;currentEra=firstEra;
 const track=curated?currentList.map((e,i)=>`<div class="col annalCol" data-group="${i}" data-era="${idEra(e)}"><div class="mid"><span class="yearlabel">${esc(e.date)}</span></div>${node(e)}</div>`).join(''):groups.map((g,i)=>`<div class="col" data-group="${i}" data-era="${g.era}"><div class="slot a">${node(g.a)}</div><div class="mid"><span class="yearlabel">${g.continuation?(g.label.length===10?'同日':g.label.length===7?'同月':'同年'):g.label}</span></div><div class="slot i">${node(g.i)}${editionButton(g.i)}</div></div>`).join('');
 let last=-1,lastDate='';let mobile=currentList.map(e=>{let i=idEra(e),mark=i===last?'':`<div class="mobileRange" data-era="${i}">${eras[i].name} · ${eras[i].period}<small>${esc(eras[i].note)}</small></div>`;last=i;const dateLabel=e.date===lastDate?'':'<time class="mobileDate">'+shortDate(e)+'</time>';lastDate=e.date;return mark+dateLabel+`<div class="mobRow ${e.lane}">${node(e)}${editionButton(e)}${e.expo&&e.expo===route.expo?'<div data-mobile-expo></div>':''}</div>`}).join('');
 return `<div class="wrap">${route.company?profile(directory[route.company]):cover()}<section class="timelineSec" id="atlas"><div class="timelineHead"><div class="sectionbar"><div class="sectiontitle"><h2>${curated?'历史年鉴':route.company?'公司时间轴':'事件时间轴'}</h2><div class="legend"><span><i class="dot"></i>学术</span><span><i class="dot i"></i>产业</span></div></div><div class="toolbar">${curated?'':orgMenu()+selectTopics()+'<a class="plain" href="#timeline">返回年鉴 ↗</a>'}<div class="nearPan"><button class="control" data-pan="-1" aria-label="向前浏览时间轴">←</button><button class="control" data-pan="1" aria-label="向后浏览时间轴">→</button></div></div></div>${curated?trackBar():''}${eraBar(currentList)}</div>${curated&&route.track?trackBanner():(currentList.length?'<p class="eraLens" id="eraLens">'+eraLens(firstEra)+'</p>':'')}
 <div id="relInfo" aria-live="polite"></div>${currentList.length?`<div class="axis-scroll" tabindex="0" aria-label="双轨时间轴，左右方向键浏览"><div class="axis-track">${track}</div></div><div class="mobileSeq">${mobile}</div>`:empty()}
 <div data-desktop-expo></div><div class="axisfoot"><div><span id="eraCaption"></span></div><div class="desktopNav"><span>← → 方向键横向浏览</span></div></div></section>${route.company?'':`<section class="section discussionShelf" aria-labelledby="discussion-heading"><h2 id="discussion-heading">专题讨论</h2><a href="discussion-data.html"><img src="assets/collection-media/television.webp" loading="lazy" alt=""><div><small>数采专题 · 机器人示范数据</small><h3>机器人示范数据：从遥操作到人类视频</h3><p>拖动示教、遥操作、手持示范与人类视频生成。</p></div><span aria-hidden="true">↗</span></a><a href="discussion-scaling.html"><img src="assets/research/generalist-real_robot_success_rate_scaling.webp" loading="lazy" alt=""><div><small>Scaling · 机器人操作</small><h3>扩大训练规模，何时能提高真机成功率？</h3><p>对读预训练误差与真机实验，比较数据量、任务覆盖和目标机器人适配预算。</p></div><span aria-hidden="true">↗</span></a><a href="discussion-arms.html"><img src="assets/famulus.webp" loading="lazy" alt=""><div><small>工业操作 · 六轴机械臂</small><h3>具身研究有必要追求跨机械臂泛化吗？</h3><p>从六轴的“甜点区”出发，讨论为什么更值得研究从人类示范到一款机械臂的迁移。</p></div><span aria-hidden="true">↗</span></a><a href="discussion-world-models.html"><img src="assets/wm-g1.jpg" loading="lazy" alt=""><div><small>世界模型 · 操作与全身控制</small><h3>机器人怎样用世界模型？</h3><p>比较世界模型在机器人规划、策略训练和仿真评测中的作用。</p></div><span aria-hidden="true">↗</span></a><a href="discussion-rl.html"><img src="assets/rl/grasp.webp" loading="lazy" alt=""><div><small>强化学习 · 真机操作</small><h3>从真机试错到 VLA 后训练</h3><p>从抓取与插接实验，读到 RECAP 的分轮更新、RL Token 的在线控制器和世界模型中的试错。</p></div><span aria-hidden="true">↗</span></a><a href="discussion-icl.html"><img src="assets/icl-study/gen-robot.webp" loading="lazy" alt=""><div><small>上下文学习 · 机器人操作</small><h3>机器人如何从一段示范中学习？</h3><p>从选对目标、跟随指定路径到完成整道工序，比较一段示范能教给机器人什么。</p></div><span aria-hidden="true">↗</span></a><a href="discussion-agents.html"><img src="assets/agent-recover.webp" loading="lazy" alt=""><div><small>具身 Agent · 技能、轨迹与真机</small><h3>GPT-6 Astra 前后的具身 Agent 研究</h3><p>从技能选择、执行记忆与 VLA 编排，到跨任务评测和降低推理开销的蒸馏实验。</p></div><span aria-hidden="true">↗</span></a><a href="discussion-tactile.html"><img src="assets/research-media/touch/gorig-5.webp" loading="lazy" alt=""><div><small>触觉 · 感知与控制</small><h3>触觉何时改变机器人的动作？</h3><p>从 2026 年的真机对照看触觉预训练、接触预测与动作修正。</p></div><span aria-hidden="true">↗</span></a><a href="discussion-simulation.html"><img src="assets/simulation-media/kitchen.webp" loading="lazy" alt=""><div><small>机器人仿真</small><h3>Benchmark 与仿真应用</h3><p>查阅六套操作基准的任务与协议，比较仿真在数采、策略训练和上机评测中的实验结果。</p></div><span aria-hidden="true">↗</span></a><a href="discussion-companies.html"><img src="assets/bmw.webp" loading="lazy" alt=""><div><small>产业研究 · 中美企业</small><h3>具身公司比较：技术路线、资本与部署</h3><p>对照模型的真机试验、整机的客户作业和数采商的交付记录，逐轮核对同行资本披露。</p></div><span aria-hidden="true">↗</span></a></section>`}</div>`;
}
function drawConnections(){
 const track=document.querySelector('.axis-track');if(!track||isMobile()||isYearbook(route))return;
 track.querySelectorAll('.links-layer,.connLabel').forEach(el=>el.remove());
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('class','links-layer');svg.setAttribute('width',track.offsetWidth);svg.setAttribute('height',track.offsetHeight);svg.setAttribute('aria-hidden','true');
 const positions=new Map();groups.forEach((g,i)=>{for(const k of ['a','i'])if(g[k])positions.set(g[k].id,i)});
 const cols=track.querySelectorAll('.col');if(!cols.length)return;
 const row=cols[0].querySelector('.slot').offsetHeight,w=cols[0].offsetWidth,used=[];
 db.links.forEach((r,n)=>{
  let a=positions.get(r.p),b=positions.get(r.c);if(a==null||b==null||byId.get(r.p).lane!=='a'||byId.get(r.c).lane!=='i'||!db.strong.includes(r.kind)||Math.abs(a-b)>3)return;
  let x=a*w+w*.7,x2=b*w+w*.65,y=row+24,mid=(x+x2)/2;
  const path=document.createElementNS(ns,'path');
  path.setAttribute('d',`M ${x} ${row-1} V ${y-6} Q ${x} ${y} ${x+(x2>x?6:-6)} ${y} H ${x2} V ${row+49}`);path.setAttribute('fill','none');path.setAttribute('stroke','#71816b');path.setAttribute('stroke-width','1.7');svg.append(path);
  if(used.some(t=>Math.abs(t-mid)<90))return;used.push(mid);
  const btn=document.createElement('button');btn.className='connLabel';btn.style.left=mid+'px';btn.dataset.relation=n;btn.textContent=r.kind==='企业明确采用'?'丰田明确采用 ↗':r.kind+' ↗';btn.setAttribute('aria-label','查看联系：'+btn.textContent);track.append(btn);
 });
 track.prepend(svg);
}
function eraLens(active){
 return eras.map((era,index)=>`
  <span class="eraSummary" aria-hidden="${index!==active}">
   <strong>${esc(era.period)} · ${esc(era.name)}</strong>
   <span>${esc(era.note)}</span>
  </span>`).join('');
}
function updateEra(i){
 if(i===undefined)i=currentEra;currentEra=i;
 document.querySelectorAll('.eraNav button').forEach((b,n)=>{b.classList.toggle('active',i===n);b.setAttribute('aria-current',i===n?'true':'false')});
 const lens=document.getElementById('eraLens');
 if(lens && lens.dataset.era!==String(i)){
  const active=main.querySelector('.eraNav .active');
  if(active){
   const bar=active.parentElement;
   const left=active.getBoundingClientRect().left-bar.getBoundingClientRect().left;
   if(left<0)bar.scrollLeft+=left;
   else if(left+active.offsetWidth>bar.clientWidth)bar.scrollLeft+=left+active.offsetWidth-bar.clientWidth;
  }
  lens.querySelectorAll('.eraSummary').forEach((item,index)=>item.setAttribute('aria-hidden',String(index!==i)));
  lens.dataset.era=i;
 }
 const cap=document.getElementById('eraCaption');if(cap)cap.textContent=eras[i].name+' · '+eras[i].period;
 const box=document.querySelector('.axis-scroll');if(box&&!isMobile())document.querySelectorAll('[data-pan]').forEach(b=>b.disabled=Number(b.dataset.pan)<0?box.scrollLeft<2:box.scrollLeft+box.clientWidth>=box.scrollWidth-2);
}
function onScrollAxis(){
 const box=document.querySelector('.axis-scroll'),cols=document.querySelectorAll('.col');if(isMobile()||!box||!cols.length||!cols[0].offsetWidth)return;
 const i=Math.min(cols.length-1,Math.floor((box.scrollLeft+8)/cols[0].offsetWidth));
 updateEra(box.scrollLeft>0&&box.scrollLeft+box.clientWidth>=box.scrollWidth-2?groups.at(-1).era:groups[i].era);
}
function jumpEra(i,scrollPage=true,smooth=true){
 let group=groups.findIndex(g=>g.era===i);if(group<0)return;
 const el=isMobile()?document.querySelector(`.mobileRange[data-era="${i}"]`):document.querySelector('.timelineSec'),box=document.querySelector('.axis-scroll');
 if(scrollPage&&el)el.scrollIntoView({block:'start',behavior:smooth&&!reduce()?'smooth':'instant'});
 if(box&&!isMobile()){let target=box.querySelector(`.col[data-group="${group}"]`);box.scrollTo({left:target.offsetLeft,behavior:smooth&&!reduce()?'smooth':'instant'});}
 updateEra(i);
}
function pan(dir){const box=document.querySelector('.axis-scroll');if(box)box.scrollBy({left:dir*(box.querySelector('.col')?.offsetWidth||280),behavior:reduce()?'instant':'smooth'});}
function popRel(i){
 const rel=db.links[i],el=document.querySelector('#relInfo');if(!el||!rel)return;
 el.innerHTML=`<div class="related-pop"><b>${esc(rel.kind)}</b><span>${esc(rel.why)}</span>${[rel.p,rel.c].map(id=>`<a href="${readURL(id)}">${esc(byId.get(id).feature?.label||byId.get(id).org)} ↗</a>`).join('')}<button data-close aria-label="收起关联说明">×</button></div>`;
}
function indexRows(){
 currentList=events.filter(e=>matches(e,route));return currentList.map(e=>`<a class="idxRow" aria-haspopup="dialog" href="${readURL(e.id)}"><time>${displayPeriod(e)}</time>${lane(e)}<strong>${esc(contextTitle(e))}</strong><small>${esc(e.org)}</small><span aria-hidden="true">↗</span></a>`).join('')||empty();
}
function indexPage(){
 const rows=indexRows();
 return `<section class="wrap"><div class="viewtitle"><div class="eyebrow">1954 — 2026</div><h1>事件索引</h1><p>按论文、公司、任务或日期检索，沿当前结果依次翻页。</p></div><div class="indexTools"><select class="topicselect" data-scope aria-label="资料范围"><option value="">全部事件</option><option value="grouped" ${route.scope==='grouped'?'selected':''}>合读事件</option></select><input type="search" id="query" value="${esc(route.q)}" placeholder="搜索，例如：丰田、GEN-0、力控" aria-label="搜索事件">${orgMenu()}${selectTopics()}<select class="topicselect" data-lane aria-label="选择时间线"><option value="">学术与产业</option><option value="a" ${route.lane==='a'?'selected':''}>仅学术</option><option value="i" ${route.lane==='i'?'selected':''}>仅产业</option></select><span class="resultSum" aria-live="polite">${currentList.length} 条事件</span></div><div class="indexRows">${rows}</div></section>`;
}
function about(){
 const topics = [
  ['data','机器人示范数据'],
  ['scaling','机器人模型的规模效应'],
  ['arms','六轴机械臂与跨本体泛化'],
  ['world-models','世界模型与规划'],
  ['rl','真机强化学习'],
  ['icl','从示范中学习'],
  ['agents','具身 Agent'],
  ['tactile','触觉与接触控制'],
  ['simulation','仿真训练与操作基准'],
  ['companies','融资与商业部署']
 ];
 return `<article class="wrap readerGuide">
  <header class="viewtitle">
   <h1>阅读指南</h1>
   <p>《具身纪事》从早期机器人控制讲起，梳理具身智能的发展脉络。机器人如何在与物理世界的交互中学习，又如何将经验迁移到新的任务和环境？我们对照学术论文与企业发展史，追踪研究成果如何影响硬件设计、数据采集与模型训练，以及实际部署中的难题如何改变研究方向。</p>
  </header>
  <div class="guidePaths">
   <section>
    <a href="#timeline"><img src="assets/welding.webp" alt=""><h2>历史年鉴</h2></a>
    <p>按年代读技术和产业的变化。打开时间轴上的节点，可以看到当时的设备、实验录像和原始材料。用左右方向键切换报告，按 Esc 返回。</p>
    <a class="guideLink" href="${yearbookURL(earlyChapter.id)}">从早期工业机械臂读起</a>
   </section>
   <section>
    <a href="#index"><img src="assets/company-films/pi.jpg" alt="Physical Intelligence 机器人操作场景"><h2>事件索引</h2></a>
    <p>按论文名、公司、任务或日期查找记录。例如搜索 Physical Intelligence，可以对照论文和团队公告，查看训练数据、测试条件和结果出处。</p>
    <a class="guideLink" href="#index?q=Physical%20Intelligence">查找 Physical Intelligence 的相关记录</a>
   </section>
   <section>
    <a href="companies/index.html"><img src="assets/bmw.webp" alt=""><h2>企业专题</h2></a>
    <p>沿一家公司的时间线读研究、产品迭代和现场演示。以 Figure 为例，可以把不同代机器人的操作录像与 BMW 工厂披露的作业记录放在一起看。</p>
    <a class="guideLink" href="companies/fig.html">阅读 Figure 企业专题</a>
   </section>
  </div>
  <section class="guideTopics">
   <h2>专题讨论</h2>
   <p>从一个问题出发，比较不同团队的实验。例如，同一项操作在仿真中得分更高，换到真机上还能保持优势吗？</p>
   <div>${topics.map(([slug,title])=>`<a class="guideLink" href="discussion-${slug}.html">${title}</a>`).join('')}</div>
  </section>
  <section class="guideSources">
   <h2>原始资料与下载</h2>
   <p>资料截至 2026 年 11 月 30 日。年鉴按论文、实验或企业公告首次公开的时间编排。报告中的图注和出处可追溯到原文、项目页或客户记录。部分演示视频需联网播放。</p>
   <div><a href="assets/研究证据库.xlsx" download>研究证据库（XLSX）</a><a href="公司时间轴覆盖表.md" download>企业事件覆盖表（Markdown）</a></div>
  </section>
 </article>`;
}
function section(h,txt){return `<section class="section"><h2>${esc(h)}</h2><p>${esc(txt)}</p></section>`;}
function evidence(pairs){return `<dl class="evidence">${pairs.filter(([,x])=>x!=null&&x!=='').map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;}
function fig(e){
 if(!e.image)return '';const [cap,who,src]=db.images[e.image];
 return `<figure class="articleFig ${['prototype','unimate','asea','toyota','bmw','qt','dp','shop'].includes(e.image)?'photo':''}"><img src="assets/${e.image}.webp" alt="${esc(cap)}"><figcaption><span>${esc(cap)}</span>${ext(src,who)}</figcaption></figure>`;
}
function videoBox(m){
 if(!m)return '';
 return `<section class="section vidBox"><h2>现场与演示</h2><h3>${esc(m.name)}</h3>${m.file?`<video controls preload="metadata" playsinline ${m.file==='dp.mp4'&&byId.get('2303.04137').image?'poster="assets/dp.webp"':''}><source src="assets/${esc(m.file)}" type="video/mp4"></video>`:''}<p>${esc(m.note)}<br>${ext(m.url,m.source+(m.file?' · 原始视频':' · 在线观看'))}</p></section>`;
}
function finance(f){if(!f)return '';return `<section class="module"><h3>资金披露</h3><div class="fine">单位：百万 ${esc(f.currency)}</div>${evidence([['本轮／发行毛额',f.round?.toLocaleString()],['累计融资',f.sum?.toLocaleString()],['明确投后估值',f.post?.toLocaleString()],['性质未明估值',f.other?.toLocaleString()]])}<p class="fine">${esc(f.note)}</p></section>`;}
function market(w){
 if(!w)return '';
 const pct=n=>(n>=0?'+':'')+n.toFixed(2)+'%';
 return `<section class="section"><h2>公告前后的股价</h2><p class="fine">基期 ${w.prior} 前收 · 首个交易日 ${w.start}。t+4 为含事件日的第五个交易日。</p><table class="dataTable"><thead><tr><th>窗口</th><th>${esc(w.code)}</th><th>${esc(w.benchmark)}</th><th>收益差</th></tr></thead><tbody>${w.points.map(p=>`<tr><td>${p.label} · ${p.date.slice(5)}</td><td>${pct(p.stock)}</td><td>${pct(p.index)}</td><td>${(p.stock-p.index).toFixed(2)} pp</td></tr>`).join('')}</tbody></table><p class="fine">${esc(w.note)}</p><details open><summary>长期走势 · 共同起点＝100</summary><canvas class="chart" id="priceChart" role="img" aria-label="个股与当地宽基归一化长期走势"></canvas><p class="fine">赭色为 ${esc(w.code)} 复权序列，蓝色为 ${esc(w.benchmark)} 价格指数。终点 2026-11-27。 ${ext(w.company,'个股数据')} · ${ext(w.index,'指数数据')}</p></details></section>`;
}
function priceChart(code){
 const c=document.getElementById('priceChart'),rows=db.prices[code];if(!c||!rows||!c.clientWidth)return;
 const w=c.clientWidth,h=170,dpr=window.devicePixelRatio||1;c.width=w*dpr;c.height=h*dpr;const ctx=c.getContext('2d');ctx.scale(dpr,dpr);
 const series=[1,2].map(j=>rows.map(r=>r[j]/rows[0][j]*100)),max=Math.ceil(Math.max(...series.flat())/20)*20,min=Math.max(0,Math.floor(Math.min(...series.flat())/20)*20);
 const x=i=>37+(w-53)*i/Math.max(rows.length-1,1),y=v=>12+(h-42)*(max-v)/Math.max(max-min,1);
 ctx.font='10px monospace';ctx.fillStyle='#596053';
 for(const val of [min,(max+min)/2,max]){ctx.fillText(val.toFixed(0),1,y(val)+3);ctx.strokeStyle='#d6d5cc';ctx.beginPath();ctx.moveTo(34,y(val));ctx.lineTo(w-8,y(val));ctx.stroke()}
 series.forEach((s,j)=>{ctx.beginPath();ctx.strokeStyle=j?'#345e70':'#a5472c';ctx.lineWidth=2;s.forEach((v,i)=>i?ctx.lineTo(x(i),y(v)):ctx.moveTo(x(i),y(v)));ctx.stroke()});
 ctx.fillText(rows[0][0],34,h-5);ctx.textAlign='right';ctx.fillText(rows.at(-1)[0],w-8,h-5);
}
function cross(id){const e=byId.get(id);return e?`<a class="cross" href="${readURL(id)}"><time>${shortDate(e)}</time>${esc(e.title)} ↗</a>`:'';}
function neighbors(e){
 if(e.yearbook){
  const inTrack=Boolean(route.track&&e.tracks?.includes(route.track));
  const pool=inTrack?yearbookItems(route):yearbook;
  const i=pool.indexOf(e);
  return {prev:pool[i-1],next:pool[i+1],info:(i+1)+' / '+pool.length,scopeLabel:inTrack?trackMap.get(route.track).short:'年鉴'};
 }
 let list;
 if(route.from==='index')list=events.filter(x=>matches(x,route));
 else{
  list=isYearbook(route)?events:timelineItems(route);
 }
 const i=list.indexOf(e);
 if(i>=0)return {prev:list[i-1],next:list[i+1],info:(i+1)+' / '+list.length};
 return {prev:list.filter(x=>x.date<e.date).at(-1),next:list.find(x=>x.date>e.date),info:'延伸阅读'};
}
function recordDetails(e){
 const ex=e.exp,co=e.company;
 return ex?evidence([['研究',e.original],['作者',ex.authors],['机构',e.org],['任务',ex.task],['数据与本体',ex.data],['比较条件',ex.base],['报告结果',ex.result],['试验规模',ex.n],['原文定位',ex.loc]]):evidence([['主体',e.org],['地区',co.place],['披露事项',co.fact],['证据范围',co.limit]]);
}
function recordSections(page){
 return [...page.records].sort((a,b)=>a.date.localeCompare(b.date)).map(item=>{
  const sources=new Map([[item.source,item.exp?'论文或技术报告':'公告或报道']]);
  for(const [title,url] of item.refs||[])if(!sources.has(url))sources.set(url,title);
  const supplement=researchIds.has(item.id)?` · <a href="research.html#ev-${encodeURIComponent(item.id)}">研究增补</a>`:'';
  return `<section class="section dossierRecord"><time>${shortDate(item)}</time> · ${esc(item.org)}<h2>${esc(item.original||item.title)}</h2>${recordDetails(item)}${finance(item.finance)}${videoBox(item.media)}${market(db.windows[item.id])}<p class="fine">${[...sources].map(([url,label])=>ext(url,label)).join(' · ')}${supplement}</p></section>`;
 }).join('');
}
function relatedReading(e){
 const trails=sequences.filter(s=>s.ids.includes(e.id));
 const trailHtml=trails.map(s=>`<section class="module"><h3>${esc(s.title)}</h3>${s.ids.map(id=>id===e.id?`<p class="currentReading"><time>${shortDate(e)}</time> 本页</p>`:cross(id)).join('')}</section>`).join('');
 const peers=e.date.length===10?events.filter(p=>p.id!==e.id&&p.date===e.date):[];
 return trailHtml+(peers.length?`<section class="module"><h3>同日的其他题目</h3>${peers.map(p=>cross(p.id)).join('')}</section>`:'');
}
function chartFor(e){return e&&(e.records||[e]).find(item=>db.windows[item.id])}
function eventReport(e){
 const library=window.REPORT_LIBRARY, r=library.pages[e.id], fragments=library.blocks;
 const chapters=library.books[r.book];
 const chapterMenu=chapters.length>1?`<details class="chapterSwitch"><summary>本专题的 ${chapters.length} 个日期章节</summary><nav aria-label="同一专题的日期章节">${chapters.map(id=>id===e.id?`<span aria-current="page">${esc(byId.get(id).date)}　${esc(e.title)}</span>`:cross(id)).join('')}</nav></details>`:'';
 const companyId = r.book.startsWith('company-') ? r.book.slice(8) : '';
 const company = historyData.companies[companyId];
 const full = company && !company.extra ? 'companies/'+companyId+'.html#ch-'+e.id : 'reports/'+r.book+'.html#ch-'+e.id;
 const original=e.records?.find(item=>item.id===route.record&&item.id!==e.id);
 const originNote=original?`<p class="chapterSwitch"><time>${esc(original.date)}</time>　${esc(original.original)}　${ext(original.source,'这条记录的出处')}</p>`:'';
 return `<section class="reportReader" aria-label="时间点研究报告"><div class="reportEntry"><h2>研究报告</h2><a href="${full}">整篇阅读 ↗</a></div>${originNote}${chapterMenu}${[r.focus,r.front,r.comparison,r.body,r.extra].map(i=>fragments[i]).join('')}</section>`;
}
function earlyReport(){
 const {next}=neighbors(earlyChapter);
 const movingParts=`<div class="vidBox"><h3>Unimate 的压铸件搬运</h3><video aria-label="Unimate 工业机器人新闻片" controls playsinline preload="none" poster="assets/unimate-1967-frame.jpg"><source src="assets/unimate-1967.mp4" type="video/mp4"></video></div>
 <p>British Movietone 新闻片，1967 年 3 月 20 日，节选原片 00:20–01:25。机械臂放下工件后沿预定路径返回取件位置。</p>
 <h3>Lordstown 车身焊装线，1969 年</h3>${fig({image:'welding'})}<p>通用汽车在 Lordstown 将示教回放用于车身点焊。夹具先固定下一具车身，使待焊部位落在预定位置，焊枪才可以重复上一具车身的焊接轨迹。轨迹能够复用，有赖于车身相对于工位的定位精度。</p>`;
 const assembly=`<div class="vidBox"><h3>ATI 柔顺对中装置</h3><video aria-label="ATI 柔顺对中装配演示" controls playsinline preload="none" poster="assets/ati-rcc-frame.jpg"><source src="assets/ati-rcc.mp4" type="video/mp4"></video></div>
 <p>A3 Robotics 发布的 ATI 产品演示，49 秒。该片摄于后来，用实物展示轴接触孔口时柔顺机构的横向位移。</p>`;
 const sections=[
  ['1954–1969 · 位置记录与示教回放',[
    '1954 年，George Devol 提交可编程搬运装置专利申请，其基本思想是记录一系列位置和操作顺序，随后由机器重复执行。压铸生产提供了适合这种控制方式的工序：出料位置和堆放位置均可预设，而每一循环都要有人接近高温铸件。',
    '1961 年，通用汽车在 Trenton 工厂使用 Unimate 堆放热压铸件。控制系统以磁鼓保存分步指令，机械臂依次完成取件、转运和堆放。这一作业过程已经具备今天所称“回放”的基本特征。'
   ],'H01 H02 K02 K03',movingParts],
  ['1972–1977 · 六轴构型与可用工作空间',[
    '1973 年，KUKA 推出采用六个电驱转轴的 FAMULUS。对于伸入车身的焊枪，工艺既规定焊点的位置，也规定焊枪的接近方向。刚性工具的位置和朝向各有三个自由度，在一般位形下，六个独立关节可同时调节这六个量。',
    '几何上可达的位置并非都适合连续作业。靠近关节限位时，焊枪可能到得了焊点，却没有足够余量按要求转动。接近奇异位形时，末端很小的速度变化也可能要求某个关节高速运动。机械臂选型时常说的“甜点区”，指一段轨迹既可达、又留有姿态和关节运动余量的区域。平面取放和竖直插入对姿态的要求较低，四轴机构也可胜任。'
   ],'K04 K07 K05 K06 K08',fig({image:'famulus'})+annalMedia({type:'img',src:'assets/torch-pose.webp',caption:'焊枪的可用姿态与关节余量。图中标出了机械臂与工件的相对位置。',source:'discussion-arms.html'})+'<p class="reportRefs"><a href="discussion-arms.html">专题 · 工作空间与跨机械臂迁移 →</a></p>'],
  ['1981–1987 · 轴孔插装中的被动柔顺与力控',[
    '夹爪中心与孔中心略有偏差时，刚性手腕继续下压可能使轴卡在孔口。远程柔顺中心装置（RCC）在机械臂与夹爪之间引入弹性元件，将等效转动中心设在轴尖附近。轴尖接触孔口倒角时，接触力使夹爪横向位移或小幅转动，轴线因而能够在一定偏差范围内自行对中。',
    'Whitney 在 1982 年分析了这种装配发生对中与卡滞的条件。同期的混合位置／力控制可分别指定运动方向与施力方向，阻抗控制则规定外力与末端运动之间的动态关系。前述 RCC 通过机构自身的变形补偿偏差，后两类方法把接触响应写入控制律。'
   ],'H03 H04 H05 H06',assembly],
  ['1992–1996 · 视觉伺服与同期企业沿革','1996 年的视觉伺服综述系统整理了相机反馈在机械臂控制中的用法。控制器比较当前图像特征与目标特征，据此修正末端运动。目标或相机的位置略有变化时，这一误差可以在运动过程中重新测量。图 4 给出了图像误差经控制器回到机械臂的反馈路径。','H07',`${fig(byId.get('H07'))}
   <h3>Boston Dynamics，1992 年</h3><p>Marc Raibert 从 MIT Leg Lab 的动态平衡与腿式运动研究出发创办 Boston Dynamics。下图的 Spot 是公司后续产品。</p>${fig({image:'bd-founder-spot'})}
   <h3>NVIDIA，1993 年</h3><p>1993 年 4 月 5 日，黄仁勋、Chris Malachowsky 与 Curtis Priem 创办 NVIDIA，公司早期业务集中于三维图形。其面向机器人仿真与模型训练的产品属于后来的业务扩展。</p>${fig({image:'nvidia-1993'})}`]
 ];
 return `<article class="wrap story"><div class="readerTop"><button data-back class="readerClose" aria-label="关闭报告"><span aria-hidden="true">×</span> 关闭报告</button>${next?`<a href="${readURL(next.id)}">下一个节点 →</a>`:''}</div>
 <div class="articleHead"><div><div class="metaLine"><time>${eras[0].period}</time><span>学术 · 产业专题</span></div><h1>${earlyChapter.title}</h1><p>${esc(earlyChapter.lead)}</p></div>${fig(earlyChapter)}</div>
 ${earlyChapter.brief?annalBrief(earlyChapter.brief):''}
 ${sections.map(([title,text,ids,media=''])=>`<section class="section"><h2>${title}</h2>${[text].flat().map(p=>`<p>${esc(p)}</p>`).join('')}<div class="reportRefs">${ids.split(' ').map(id=>{const e=byId.get(id);return ext(e.source,e.org+' · '+e.date)}).join(' · ')}</div>${media}</section>`).join('')}
 <section class="section"><h2>本阶段的 ${earlyEvents.length} 个原始节点</h2>${earlyEvents.map(e=>`<a class="cross" href="${readURL(e.id)}"><time>${shortDate(e)}</time> ${laneName(e)} · ${esc(e.title)} ↗</a>`).join('')}</section></article>`;
}
function yearbookURL(id) {
 return href('read',{...defaults, from:'timeline', track:route.track, id});
}
function yearbookReturn(e) {
 if(e.id==="K34") return '<nav class="annalReturn"><a href="discussion-companies.html#figure">Figure 的融资与生产记录 · 同行比较 ↗</a></nav>';
 const assigned = [...(owners.get(canonical(e.id)) || [])];
 const back = assigned.map(ch => `<a href="${yearbookURL(ch.id)}">${esc(ch.title)} ↗</a>`).join(' · ');
 return back ? '<nav class="annalReturn" aria-label="所属年鉴节点">年鉴　'+back+'</nav>' :
   '<nav class="annalReturn"><a href="#timeline?period='+periodKeys[idEra(e)]+'">浏览同期年鉴 · '+esc(eras[idEra(e)].name)+' ↗</a></nav>';
}
function annalEvidence(r) {
 const ex=r.exp, co=r.company;
 const fields=ex?[['任务与本体',[ex.task,ex.data].filter(Boolean).join(' · ')],['基线',ex.base],['实验结果',ex.result],['评测规模',ex.n]]:
   [['披露事项',co?.fact],['披露范围',co?.limit || r.summary]];
 return `<section class="annalRecord"><time>${esc(r.date)}</time> · ${esc(r.org)}<h3>${esc(r.original || r.title)}</h3>${evidence(fields)}<p class="reportRefs">${ext(r.source,ex?'论文原文':'资料来源')} · <a href="${href('read',{...defaults,mode:'all',id:r.id})}">站内事件档案</a></p></section>`;
}
function annalMedia(art, cover=false) {
 const caption=esc(art.caption);
 const media=art.type==='video'
   ? `<video controls playsinline preload="${art.poster ? 'none' : 'metadata'}" aria-label="${caption}"${art.poster ? ` poster="${esc(art.poster)}"` : ''}><source src="${esc(art.src)}" type="video/mp4"></video>`
   : art.type==='embed'
   ? `<iframe loading="lazy" src="${esc(art.src)}" title="${caption}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`
   : `<a href="${esc(art.src)}" target="_blank" rel="noopener" aria-label="查看原图：${caption}"><img loading="lazy" src="${esc(art.src)}" alt="${caption}"></a>`;
 const credit=art.source ? (art.source.startsWith('https:') ? ext(art.source,'出处') : `<a href="${esc(art.source)}">出处 ↗</a>`) : '';
 return `<figure class="annalExhibit${cover?' annalCover':''}">${media}<figcaption>${caption}${credit ? '　'+credit : ''}</figcaption></figure>`;
}
function annalBrief(brief){
 if(!brief?.length)return '';
 return `<section class="annalBrief" aria-label="研究摘要"><dl class="briefGrid">${brief.map(([k,v])=>`<div class="briefItem"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></section>`;
}
function annalCompare(cmp){
 if(!cmp?.columns?.length||!cmp?.rows?.length)return '';
 return `<section class="section annalCompare">${cmp.title?`<h2>${esc(cmp.title)}</h2>`:''}<div class="compareWrap"><table class="compareTable"><thead><tr>${cmp.columns.map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${cmp.rows.map(r=>`<tr>${r.map(cell=>`<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`;
}
function yearbookReport(e) {
 const {prev,next,info,scopeLabel='年鉴'}=neighbors(e);
 const arrow=(entry,text,name)=>entry?`<a class="control" href="${yearbookURL(entry.id)}" aria-label="${name}：${esc(entry.title)}">${text}</a>`:'';
 const fallbackFilm=e.exhibit || e.sections.some(([, , media])=>media?.some(isPlayable)) ? null : e.evidence.find(r=>r.media?.file)?.media;
 const primary=e.primary;
 const trackChips=(e.tracks||[]).map(id=>trackMap.get(id)).filter(Boolean).map(t=>`<a class="chip" href="${href('timeline',{...defaults,track:t.id})}">${esc(t.name)}</a>`).join('');
 const demos=videoCount(e);
 const demoJump=demos&&!isPlayable(e.cover)?`<button type="button" class="demoJump" data-jump-demo><span>▶</span><span>跳到演示视频</span><small>${demos}</small></button>`:'';
 const evidenceSections=[...e.evidence.map(r=>({date:r.date,body:annalEvidence(r)})),
 ...(e.sources||[]).map(([date,title,url])=>({date,body:`<section class="annalRecord"><time>${esc(date)}</time><h3>${esc(title)}</h3>${ext(url,'论文与实验')}</section>`}))
 ].sort((a,b)=>a.date.localeCompare(b.date)).map(row=>row.body).join('');
 return `<article class="wrap story annalReport"><div class="readerTop"><button data-back class="readerClose" aria-label="关闭报告"><span aria-hidden="true">×</span> 关闭报告</button><div class="readerTools"><span class="progress">${esc(scopeLabel)} · ${info}</span>${arrow(prev,'←','上一篇')}${arrow(next,'→','下一篇')}</div></div>
 <header class="articleHead ${e.cover||e.image?'':'textonly'}"><div><div class="metaLine"><time>${esc(e.period||e.date)}</time><span>${e.type}</span><span>${esc(eras[idEra(e)].name)}</span></div><h1>${esc(e.title)}</h1><p>${esc(e.lead)}</p>${trackChips||demoJump?`<div class="tags">${trackChips}${demoJump}</div>`:''}<p class="reportRefs">${ext(primary.source,primary.date+' · '+primary.org)}</p></div>${e.cover ? annalMedia(e.cover,true) : fig(e)}</header>
 ${e.brief?annalBrief(e.brief):''}
 ${e.compare?annalCompare(e.compare):''}
 ${e.sections.map(([heading,text,media=[],points=[]],i)=>{
   const original=e.exhibit && i===(e.exhibit.section??0) ? annalMedia(e.exhibit) : '';
   const pts=points?.length?`<ul class="mechanismList">${points.map(([k,v])=>`<li><strong class="pointLabel">${esc(k)}</strong><span class="pointBody">${esc(v)}</span></li>`).join('')}</ul>`:'';
   return `<section class="section"><h2>${esc(heading)}</h2>${text?`<p>${esc(text)}</p>`:''}${pts}${original}${i===0 && fallbackFilm ? videoBox(fallbackFilm) : ''}${media.map(annalMedia).join('')}</section>`;
 }).join('')}
 ${e.expo?editionPanel(e.expo):''}
 ${evidenceSections ? `<section class="section annalSources"><h2>相关记录与出处</h2>${evidenceSections}</section>` : ''}
 ${e.links?.length?`<nav class="section annalFurther" aria-label="相关专题"><h2>专题延伸</h2>${e.links.map(([url,label])=>`<a class="cross" href="${esc(url)}">${esc(label)} ↗</a>`).join('')}</nav>`:''}
 <div class="articleFoot"><div>${prev?`<a href="${yearbookURL(prev.id)}"><small>← 上一篇</small>${esc(prev.title)}</a>`:''}</div><button class="plain" data-back>关闭报告</button><div>${next?`<a href="${yearbookURL(next.id)}"><small>下一篇 →</small>${esc(next.title)}</a>`:''}</div></div></article>`;
}

function article(e){
 const {prev,next,info}=neighbors(e),f=e.feature,ex=e.exp,co=e.company,relations=db.links.filter(l=>l.p===e.id||l.c===e.id);
 const ids=[...new Set((f?.rel||[]).map(canonical))].filter(id=>id!==e.id);const back=href(route.from,{id:''});
 const articleLink=(item,dir)=>item?`<a class="control" href="${readURL(item.id)}" aria-label="${dir==='←'?'上一篇':'下一篇'}：${esc(item.title)}">${dir}</a>`:`<button class="control" disabled>${dir}</button>`;
 return `<article class="wrap story"><div class="readerTop"><button data-back class="readerClose" aria-label="关闭报告"><span aria-hidden="true">×</span> 关闭报告</button><div class="readerTools"><span class="progress">${esc(route.topic|| (route.from==='index'?'查询结果':route.mode==='all'?'全部事件':'历史年鉴'))} · ${info}</span>${articleLink(prev,'←')}${articleLink(next,'→')}</div></div>
 <div class="articleHead ${e.image?'':'textonly'}"><div><div class="metaLine">${lane(e)}<time>${shortDate(e)}</time><span>${esc(e.type)}</span><span>${eras[idEra(e)].name}</span></div><h1>${esc(e.title)}</h1>${e.productChapter?'':'<p>'+esc(e.records?e.summary:f?.lead||e.summary)+'</p>'}<div class="tags">${e.tags.map(t=>`<a class="chip" href="${href('index',{mode:'all',topic:t,q:'',lane:''})}">${esc(t)}</a>`).join('')}</div></div>${fig(e)}</div>
 ${e.orgIds?.length&&!e.expo?`<nav class="orgChips" aria-label="公司轨迹">公司轨迹　${e.orgIds.map(orgLink).join(' · ')}</nav>`:''}
 ${yearbookReturn(e)}
 <div class="articleGrid"><div>${eventReport(e)}${e.expo?editionPanel(e.expo):''}
 ${e.records?recordSections(e):e.productChapter?market(db.windows[e.id]):`<section class="section"><h2>${ex?'实验记录':'产业记录'}</h2>${recordDetails(e)}</section>${videoBox(e.media)}${market(db.windows[e.id])}`}${e.films?.length?`<section class="section"><h2>相关产品视频</h2>${filmList(e.films)}</section>`:''}</div>
 <aside>${relatedReading(e)}${e.records?'':`<section class="module"><h3>当时的${ex?'原始材料':'披露'}</h3><div class="fine">${shortDate(e)} · ${esc(e.org)}</div>${ext(e.source,ex?'阅读论文或技术报告':'阅读公告或报道')}</section>${e.refs?.length?`<p class="fine">${e.refs.filter(([,u])=>u!==e.source).map(([t,u])=>ext(u,t)).join(' · ')}</p>`:''}${finance(e.finance)}`}
 ${e.expoRef?`<section class="module"><h3>所属展会</h3>${cross('WAIC'+e.expoRef)}</section>`:''}
 ${e.relatedEvents?.length?`<section class="module"><h3>前后记录</h3>${e.relatedEvents.map(cross).join('')}</section>`:''}
 ${ids.length?`<section class="module"><h3>跨时间对读</h3>${ids.map(cross).join('')}</section>`:''}
 ${relations.length?`<section class="module"><h3>双线证据</h3>${relations.map(r=>`<details><summary>${esc(r.kind)}</summary><p>${esc(r.why)}。${esc(r.limit)}。</p>${cross(e.id===r.p?r.c:r.p)}</details>`).join('')}</section>`:''}</aside></div>
 ${e.id.startsWith('WAIC')?`<p><a class="backlink" href="atlas.html#waic-${e.date.slice(0,4)}">查看本届参展方、展品与逐条来源 ↗</a></p>`:researchIds.has(e.id)?`<p><a class="backlink" href="research.html#ev-${encodeURIComponent(e.id)}">查看这一节点的研究增补 ↗</a></p>`:''}<div class="articleFoot"><div>${prev?`<a href="${readURL(prev.id)}"><small>← 上一篇 · ${shortDate(prev)}</small>${esc(prev.title)}</a>`:''}</div><a class="backlink" href="${back}" data-back>回到${route.from==='index'?'索引':'时间轴'}</a><div>${next?`<a href="${readURL(next.id)}"><small>下一篇 · ${shortDate(next)} →</small>${esc(next.title)}</a>`:''}</div></div></article>`;
}
function returnToTimeline(report) {
 if(route.view!=='timeline'||!report)return false;
 const list=main.querySelector(isMobile()?'.mobileSeq':'.axis-track');
 if(!list)return false;
 const findCard=id=>list.querySelector('[data-event="'+CSS.escape(id)+'"]');
 let card=findCard(report.id);
 if(!card&&isYearbook(route)){
  const chapters=[...(owners.get(canonical(report.id))||[])];
  const chapter=chapters.find(item=>item.id===opener?.dataset.event)||chapters[0];
  if(chapter)card=findCard(chapter.id);
 }else if(!card&&report.yearbook){
  card=findCard(canonical(report.primary.id));
 }
 if(!card)return false;
 const bounds=card.getBoundingClientRect();
 const top=siteHeader.offsetHeight+main.querySelector('.timelineHead').offsetHeight;
 const box=main.querySelector('.axis-scroll');
 const track=box.getBoundingClientRect();
 if(card!==opener||bounds.top<top||bounds.bottom>innerHeight||
    (!isMobile()&&(bounds.left<track.left||bounds.right>track.right))){
  if(isMobile()){
   const date=card.closest('.mobRow').previousElementSibling;
   const target=date?.matches('.mobileDate')?date:card;
   window.scrollBy({top:target.getBoundingClientRect().top-top-12,behavior:'instant'});
  }else{
   main.querySelector('.timelineSec').scrollIntoView({block:'start',behavior:'instant'});
   box.scrollTo({left:card.closest('.col').offsetLeft,behavior:'instant'});
   card.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
  }
 }
 updateEra(idEra(byId.get(card.dataset.event)));
 card.focus({preventScroll:true});
 return true;
}
function render(restore=null){
 const previous=route, next=parse();
 if(next.view==='read' && next.id==='annal-figure-c'){location.replace('discussion-companies.html'+location.search+'#figure');return;}
 if(next.view==='read' && yearbookRedirects[next.id]){
  next.id=yearbookRedirects[next.id];
  try{history.replaceState(history.state,'',href('read',next))}catch{}
 }
 const event=byId.get(next.id);
 if(next.view==='read'&&event){
  if(!reader.open){
   readerOrigin=history.state?.readerOrigin||readerOrigin||href(next.from,{...next,id:''});
   readerHasParent=Boolean(history.state?.readerOrigin)||readerHasParent;
   const originRoute=parse(readerOrigin.slice(1));
   if(!backgroundRoute||key(backgroundRoute)!==key(originRoute)){
    route=originRoute;
    renderBase();
   }
   opener=opener||document.activeElement;
  }
  route=next;nav();
  document.title=event.title+' · 具身纪事';
  reader.innerHTML=event===earlyChapter?earlyReport():event.yearbook?yearbookReport(event):article(event);
  reader.setAttribute('aria-label',event.title);
  if(!reader.open)reader.showModal();
  document.body.classList.add('reading-event');
  reader.scrollTop=0;
  reader.querySelector('.readerClose').focus({preventScroll:true});
  if(chartFor(event))priceChart(db.windows[chartFor(event).id].code);
  return;
 }
 const closing=reader.open;
 if(closing){
  reader.close();
  reader.innerHTML='';
  document.body.classList.remove('reading-event');
  readerOrigin=null;readerHasParent=false;
 }
 route=next;nav();
 document.title=(route.company&&route.view==='timeline'?directory[route.company].name+' · 公司轨迹':route.view==='index'?'事件索引':route.view==='about'?'阅读指南':'从机械臂，到具身智能')+' · 具身纪事';
 if(route.view==='read'){
  backgroundRoute=null;opener=null;
  main.innerHTML='<section class="wrap viewtitle"><h1>未找到这条事件</h1><p><a href="#index">返回事件索引 →</a></p></section>';return;
 }
 if(closing&&backgroundRoute&&key(backgroundRoute)===key(route)){
  backgroundRoute=route;
  if(!returnToTimeline(byId.get(previous.id))){
   (opener?.isConnected?opener:main).focus({preventScroll:true});
  }
  opener=null;
  return;
 }
 opener=null;
 renderBase(restore,previous);
}
function closeReader(){
 if(readerHasParent){history.back();return}
 go(readerOrigin||href(route.from,{id:''}),true);
}
const siteHeader=document.querySelector('header.top');
const headerSizes=new ResizeObserver(measureHeaders);
function measureHeaders(){
 const timelineHead=main.querySelector('.timelineHead');
 document.documentElement.style.setProperty('--site-header',siteHeader.offsetHeight+'px');
 main.style.setProperty('--timeline-header',(timelineHead?.offsetHeight||0)+'px');
}
function renderBase(restore=null,previous=null){
 backgroundRoute=route;
 main.innerHTML=route.view==='timeline'?timeline():route.view==='index'?indexPage():about();
 headerSizes.disconnect();
 headerSizes.observe(siteHeader);
 const timelineHead=main.querySelector('.timelineHead');
 if(timelineHead)headerSizes.observe(timelineHead);
 measureHeaders();
 const box=document.querySelector('.axis-scroll');if(box){box.addEventListener('scroll',()=>{if(!scrollTick)scrollTick=requestAnimationFrame(()=>{scrollTick=0;onScrollAxis()})},{passive:true});drawConnections();updateEra(currentEra)}
 if(route.view==='timeline'&&route.expo&&currentList.some(item=>item.expo===route.expo)){
  const panel=main.querySelector(isMobile()?'[data-mobile-expo]':'[data-desktop-expo]');
  if(panel)panel.innerHTML=editionPanel(route.expo,true);
 }
 const saved=restore||mem.get(key(route));
 if(route.view==='timeline'&&route.period!==''&&!saved){
  jumpEra(periodKeys.indexOf(route.period),true,false);
 }else if((route.view==='timeline'||route.view==='index')&&saved){
  if(box)box.scrollLeft=saved.x||0;window.scrollTo(0,saved.y||0);if(saved.jump!=null)jumpEra(saved.jump,true,false);else if(box)onScrollAxis();
 }else if(route.view==='timeline'&&route.expo&&main.querySelector('.expoPanel')){
  const event=byId.get('WAIC'+route.expo);
  if(event&&box){const col=box.querySelector('[data-event="'+event.id+'"]')?.closest('.col');if(col)box.scrollLeft=col.offsetLeft}
  main.querySelector('.expoPanel').scrollIntoView({block:'start'});
 }else if(route.view==='timeline'&&previous?.view==='read'&&byId.has(previous.id)){
  jumpEra(idEra(byId.get(previous.id)),true,false);
 }else window.scrollTo(0,0);
 if(previous && previous.view!==route.view) main.focus({preventScroll:true});
}
reader.addEventListener('cancel',e=>{e.preventDefault();closeReader()});
let outsidePress=false;
reader.addEventListener('pointerdown',e=>{outsidePress=e.target===reader});
reader.addEventListener('click',e=>{if(outsidePress&&e.target===reader)closeReader();outsidePress=false});
document.addEventListener('click',e=>{
 const target=e.target.closest('a,button');if(!target)return;
 const d=target.dataset;
 if('back' in d&&reader.open&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();closeReader();return}
 if('previous' in d){history.back();return}
 if(d.toggleExpo){
  const open=route.expo!==d.toggleExpo;
  const saved={x:document.querySelector('.axis-scroll')?.scrollLeft||0,y:scrollY};
  go(href('timeline',{expo:open?d.toggleExpo:'',expoq:'',role:''}),false,saved);
  if(open)document.querySelector('.expoPanel')?.scrollIntoView({block:'start'});
  else main.querySelector((isMobile()?'.mobileSeq ':'.axis-track ')+'[data-toggle-expo="'+d.toggleExpo+'"]')?.focus();
  return;
 }
 if(d.mode===route.mode)return;
 if(d.mode){const saved={x:0,y:scrollY,jump:currentEra};go(href('timeline',{mode:d.mode}),false,saved);return}
 if('expand' in d){
  if(currentEra===0&&currentList.includes(earlyChapter)){opener=target;go(readURL(earlyChapter.id));return}
  go(href('timeline',{mode:'all'}),false,{jump:currentEra});return
 }
 if('jumpDemo' in d){const vid=reader.querySelector('video, iframe');if(vid)vid.scrollIntoView({block:'center',behavior:reduce()?'instant':'smooth'});return}
 if(d.track!=null){if(d.track===route.track)return;go(href('timeline',{track:d.track,period:''}),false,{x:0,y:scrollY});return}
 if(d.jump!=null){const n=Number(d.jump);if(groups.some(g=>g.era===n))jumpEra(n,isMobile()||!target.closest('.eraNav'));else go(resetLink('timeline'),false,{jump:n});return}
 if(d.pan){pan(Number(d.pan));return}
 if(d.relation!=null){popRel(+d.relation);return}
 if('close' in d){document.querySelector('#relInfo').innerHTML='';return}
 if('reset' in d){go(resetLink(route.view));return}
 if(('home' in d||'nav' in d)&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){
  e.preventDefault();go(target.getAttribute('href'),false,{x:0,y:0});return
 }
 if(target.tagName==='A'&&target.getAttribute('href')?.startsWith('#')&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey&&!e.defaultPrevented){e.preventDefault();if(!reader.open&&target.hash.startsWith('#read/'))opener=target;go(target.getAttribute('href'))}
});
document.addEventListener('change',e=>{
 if(e.target.matches('[data-company]')){
  go(href(route.view,{company:e.target.value,mode:'all',expo:'',expoq:'',role:'',q:''}));
  return;
 }
 if(e.target.matches('[data-scope]')){go(href('index',{scope:e.target.value}));return}
 if(e.target.matches('[data-role]')){filterExpo('role',e.target.value);return}
 if(e.target.matches('[data-topic],[data-lane]')){
  const field=e.target.matches('[data-topic]')?'topic':'lane',changes={[field]:e.target.value};
  if(route.view==='timeline'&&changes.topic)changes.mode='all';
  go(href(route.view,changes),false,{y:route.view==='timeline'?document.querySelector('#atlas').offsetTop-14:0});
 }
});
function filterExpo(field,value){
 const year=route.view==='read'?byId.get(route.id)?.expo:route.expo;
 if(!year)return;
 route[field]=value;
 try{history.replaceState(history.state,'',href(route.view))}catch(err){if(err.name!=='SecurityError')throw err}
 const target=(reader.open?reader:main).querySelector('[data-expo-results]');if(target)target.innerHTML=editionRows(year);
}
document.addEventListener('input',e=>{
 if(e.target.matches('[data-expoq]')){filterExpo('expoq',e.target.value);return}
 if(e.target.id!=='query')return;
 route.q=e.target.value;try{history.replaceState(history.state,'',href('index',{q:route.q}))}catch(err){if(err.name!=='SecurityError')throw err;}document.querySelector('.indexRows').innerHTML=indexRows();document.querySelector('.resultSum').textContent=currentList.length+' 条事件';
});
document.addEventListener('keydown',e=>{
 if(e.target.closest('input,select,textarea,video,[contenteditable]')||e.altKey||e.ctrlKey||e.metaKey)return;
 if(route.view==='read'&&byId.has(route.id)){
  if(e.key==='Escape'){e.preventDefault();closeReader();return}
  const {prev,next}=neighbors(byId.get(route.id));const dest=e.key==='ArrowLeft'?prev:e.key==='ArrowRight'?next:null;if(dest){e.preventDefault();go(readURL(dest.id))}
 }else if(route.view==='timeline'&&!isMobile()&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();pan(e.key==='ArrowLeft'?-1:1)}
});
window.addEventListener('popstate',()=>{snapshot();render()});
window.addEventListener('resize',()=>{clearTimeout(resizeTick);resizeTick=setTimeout(()=>{if(route.view==='timeline'){
 const panel=main.querySelector('.expoPanel'),dest=main.querySelector(isMobile()?'[data-mobile-expo]':'[data-desktop-expo]');
 if(panel&&dest&&panel.parentNode!==dest)dest.append(panel);
 drawConnections();onScrollAxis()
 }else if(chartFor(byId.get(route.id)))priceChart(db.windows[chartFor(byId.get(route.id)).id].code)},120)});
window.addEventListener('scroll',()=>{if(route?.view!=='timeline'||!isMobile()||scrollTick)return;scrollTick=requestAnimationFrame(()=>{scrollTick=0;const head=main.querySelector('.timelineHead');
 if(!head)return;
 const threshold=siteHeader.offsetHeight+head.offsetHeight+24;
 let i=groups[0]?.era||0;
 document.querySelectorAll('.mobileRange').forEach(el=>{if(el.getBoundingClientRect().top<threshold)i=+el.dataset.era});
 updateEra(i)})},{passive:true});
history.scrollRestoration='manual';render();
})();
