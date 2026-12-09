(() => {
  const catalog = window.simulationTaskCatalog;
  const root = document.getElementById('task-directory');
  const pick = name => root.querySelector('[data-field="' + name + '"]');
  const list = pick('list'), group = pick('group'), facet = pick('facet');
  const query = pick('query'), size = pick('size'), status = pick('status');
  const previous = pick('previous'), next = pick('next');
  const drawerTitle = pick('drawer-title');
  let key, rows, page = 0;

  const isEn = () => document.documentElement.lang === 'en';
  const hasZh = s => /[\u4e00-\u9fff]/.test(s || '');
  function prettyId(id) {
    return String(id || '').replace(/_/g, ' ');
  }
  function element(tag, text) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function options(select, values, first) {
    select.replaceChildren(new Option(first, ''));
    for (const value of values) select.add(new Option(value, value));
  }
  function link(text, url) {
    const node = element('a', text);
    node.href = url;
    return node;
  }
  function activate(id) {
    if (!Object.hasOwn(catalog, id)) return;
    key = id;
    const dataset = catalog[id];
    rows = dataset.rows;
    if (dataset.chains) {
      const names = new Map(rows.map(row => [row.id, row.title]));
      rows = rows.concat(dataset.chains.map(({steps, initial}, i) => ({
        id: '链 ' + String(i + 1).padStart(4,'0'),
        group: '五步指令链',
        title: steps.map(s => names.get(s)).join(' → '),
        note: steps.join(' → '),
        extra: '初始状态　' + Object.entries(initial).map(([k,v]) => k + '=' + v).join('，')
      })));
    }
    pick('description').textContent = dataset.description;
    const examples = document.getElementById('clips-' + id);
    pick('examples').replaceChildren(examples.content.cloneNode(true));
    const sources = pick('sources');
    sources.replaceChildren(...dataset.sources.map(s => link(s.label,s.url)));
    root.querySelectorAll('[data-benchmark]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.benchmark === id));
    });
    options(group, new Set(rows.map(r => r.group)), '全部分组');
    const categories = [...new Set(rows.map(r => r.category).filter(Boolean))];
    options(facet, categories, '全部类别');
    facet.parentElement.hidden = !categories.length;
    query.value = '';
    size.value = '12';
    page = 0;
    if (drawerTitle) drawerTitle.textContent = dataset.name + ' 完整任务清单（共 ' + rows.length + ' 项，支持搜索与分组筛选）';
    render();
  }
  function taskItem(row, idx) {
    const en = isEn();
    const item = element('li');
    const top = element('div'); top.className = 'catalog-item-top';
    const titleWrap = element('div'); titleWrap.className = 'catalog-item-title';
    const num = element('span', String(idx + 1).padStart(2, '0')); num.className = 'catalog-num';
    if (en && hasZh(row.title) && row.id && !hasZh(row.id)) {
      titleWrap.append(num, element('strong', prettyId(row.id)));
      if (row.id.includes('_')) titleWrap.append(element('code', row.id));
    } else if (en && hasZh(row.id) && row.note && !hasZh(row.note)) {
      const chainNum = row.id.replace(/^链\s*/, 'Chain ');
      titleWrap.append(num, element('strong', chainNum));
    } else {
      titleWrap.append(num, element('strong', row.title || row.id));
      if (row.title && row.title !== row.id) titleWrap.append(element('code', row.id));
    }
    top.append(titleWrap);
    const meta = element('div'); meta.className = 'catalog-item-meta';
    const extraText = en && row.extra ? row.extra.replace(/^初始状态\s*/, 'Init: ').replace(/，/g, ', ') : row.extra;
    const metaText = [
      row.group, row.category,
      row.number != null ? 'ID ' + row.number : '',
      row.level != null ? (en ? 'Level ' : '难度 ') + row.level : '', extraText
    ].filter(Boolean).join(' · ');
    if (metaText) meta.append(element('span', metaText));
    if (row.url) meta.append(link(key === 'twin' ? '实现 ↗' : '说明 ↗', row.url));
    top.append(meta);
    item.append(top);
    if (row.note) item.append(element('p', row.note));
    return item;
  }
  function render() {
    const terms = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const matches = rows.filter(r => {
      if (group.value && group.value !== r.group || facet.value && facet.value !== r.category) return false;
      if (!terms.length) return true;
      const text = [r.id,r.title,r.note,r.extra,r.group,r.category,r.number,
        r.number != null ? 'id '+r.number : '',r.level != null ? '难度 '+r.level : '']
        .filter(v => v != null).join(' ').toLowerCase().replaceAll('_',' ');
      return terms.every(t => text.includes(t.replaceAll('_',' ')));
    });
    const count = matches.length;
    const limit = size.value === 'all' ? Math.max(1,count) : Number(size.value);
    const start = page * limit;
    list.start = start+1;
    list.replaceChildren(...matches.slice(start,start+limit).map((r, i) => taskItem(r, start + i)));
    status.textContent = count ? '第 '+(start+1)+'–'+Math.min(start+limit,count)+' 项，共 '+count+' 项' : '没有符合条件的任务';
    previous.disabled = page === 0;
    next.disabled = start+limit >= count;
  }
  for (const select of [group,facet,size]) select.addEventListener('change',() => {page=0;render();});
  query.addEventListener('input',() => {page=0;render();});
  previous.addEventListener('click',() => {if(page){page--;render();}});
  next.addEventListener('click',() => {if(!next.disabled){page++;render();}});
  function followHash() {
    const id = location.hash.slice('#tasks-'.length);
    if (location.hash.startsWith('#tasks-') && Object.hasOwn(catalog,id)) activate(id);
  }
  root.querySelectorAll('[data-benchmark]').forEach(b => b.addEventListener('click',() => {
    activate(b.dataset.benchmark);
    if (location.hash.startsWith('#tasks-')) history.replaceState(null,'','#tasks-'+b.dataset.benchmark);
  }));
  // A repeated click on the same fragment fires no hashchange.
  document.querySelectorAll('.task-jump').forEach(a => a.addEventListener('click',() => activate(a.hash.slice(7))));
  activate('dojo');
  followHash();
  window.addEventListener('hashchange',followHash);
  new MutationObserver(() => render()).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
