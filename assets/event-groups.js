// The first ID owns the shared page. Every ID still resolves to its original evidence.
window.EVENT_GROUPS = [
  ['1603.02199 K12','Google 把多台机械臂的抓取经验用于同一套策略','论文记录机器人怎样通过反复抓取学习手眼协调，公司记录解释了谁组织这些设备。两条记录对应同一项实验，设备规模与成功率应在同一组试验条件下解读。'],
  ['1806.10293 K13','QT-Opt 从 58 万次抓取中学到了什么？','Google 团队把多台真机收集的经验用于离线强化学习。衡量这项进展要同时看训练数据包含哪些失败，以及测试阶段机器人遇到哪些新物体。'],
  ['2212.06817 K14','RT-1 把数百种语言指令接到同一套机器人策略','Google 的模型发布与论文报告的是同一次研究。可以先读熟悉指令和新指令各自的实验，再看支撑这些结果的机器人、示范和团队。'],
  ['2307.15818 K15','RT-2 把网页知识带进机器人','同一家实验室沿用真实机器人测试语义迁移。比较 RT-1 与 RT-2 时，最值得追问的是哪些物体或概念对机器人是新的，以及成功执行仍依赖哪些既有动作。'],
  ['2310.08864 K16','Open X-Embodiment 与 RT-X 把多家实验室的数据放到一起','10 月 3 日 Google DeepMind 先公布合作与结果，10 月 13 日论文首版提交。沿两份材料可以分别追查合作范围、各本体的数据差异和迁移实验。'],
  ['K69 K70','优必选在港上市，从发售价到首日交易','12 月 28 日的发售结果给出每股 90 港元和募集金额，29 日进入交易。发行人的募资规模与二级市场投资者面对的股价，分别对应本页的两个日期。'],
  ['2410.24164 K18','Physical Intelligence 发布 π₀，语言指令连到连续动作','这一次发布同时交代了模型结构和数据来源。读实验时可以把动作生成的改变与跨本体训练放在一起看，再沿后续融资和代码开放记录追踪公司投入。'],
  ['K72 K73','越疆在港上市，发售结果与挂牌首日','12 月 20 日披露的发售毛额与净额回答公司筹得多少钱，23 日挂牌是股票开始交易的节点。后续中报才提供具身业务规模的材料。'],
  ['2503.14734 K41','NVIDIA 在 GTC 发布 GR00T N1','技术报告可用来查人形机器人策略的训练和测试，GTC 公告还同时涉及合成数据与仿真合作。公告窗口的 NVIDIA 股价涵盖整场大会的信息。'],
  ['G00 K29','GEN-0 的规模实验，哪些收益已经在真机上出现？','Generalist 同时公开了采集规模、动作预测误差和任务后训练实验。图 3 的真机成功率与图 4 的预测误差衡量不同问题，27 万小时是理解两张图的训练背景。'],
  ['2511.14759 K99','Physical Intelligence 用执行经验和人工纠错更新 π*₀.₆','RECAP 将部署得到的数据带回训练，再让更新后的策略执行任务。评估它的经济价值，需要把困难任务的吞吐改善同干预、复位和重新训练的成本放在一起。'],
  ['G01 K30','GEN-1 在包装任务上检验可靠性与速度','Generalist 把比较具体到包装任务，与前一代同时对照成功率、速度及操作恢复。三项选定任务的平均值要连同任务选择和任务专用适配条件一起读。'],
  ['M-tash-fund M-tash-data','他山科技披露 B 轮融资与两处触觉数采中心','同一篇报道给出了资本投入和采集基础设施两条信息，地点分别是北京石景山和湖北潜江。可核对的是融资披露与中心落地；两地的可用示范小时数、采集成本和客户采购量仍待披露。'],
  ['2607.20033 K61','自变量 HOST 从一段人类视频获取操作技能','7 月 22 日是论文首版日期，公司新闻在 8 月 3 日公开。两份材料指向同一个模型，可以回到论文核对示范时长、机器人执行条件和测试对象。'],
  ['S01 K26','Skild S1 用示范上下文指定长任务','看完整段演示之前，先看图 4 的分母。累计步骤成功率能揭示长任务中哪些步骤可迁移，整项任务从头做到尾还需要单独计数。'],
  ['G15 K32','GEN-1.5 看一次示范后，机器人能学会什么？','图 2 并列冻结权重的一次示范和少量梯度更新。两种设定同时改变了数据量与更新方式，读这组结果时应保留两套实验条件。'],
  ['K89 K90 K91','RoboDojo 同季记录，三个团队怎样利用执行反馈？','9 月 29 日的报道列出硅基伙伴，也分别描述穹彻智能的技能程序修改与星尘智能的策略更新。参与榜单、修改代码和训练参数能支持的判断各不相同，三家材料按团队展开。'],
  ['2611.06768 K76','PyRUA-REAL 把真机交互经验保存为可执行技能','北京大学、新加坡国立大学与众擎的材料对应同一个研究项目。理解其自我改进机制，可以沿真机探索、技能保存和后续调用追踪经验的去向。'],
  ['2611.31535 2611.31126','两项独立工作怎样把语言目标落实到三维动作？','Hi3R-VLA 与 WeaveVLA 同日公开，分别探索三维语义与动作对齐、三维关系表征。本页逐篇列出本体、对照策略和指标；两组实验的数值只能在各自条件下解读。']
];
window.EVENT_SERIES = [
  ['从抓取实验到跨本体训练','1603.02199 1806.10293 2212.06817 2307.15818 2310.08864'],
  ['π 系列的发布、开放与部署反馈','2410.24164 K19 K20 2504.16054 2511.14759 2604.15483 K22'],
  ['从规模曲线到示范适配','G00 G01 K31 G15'],
  ['给机器人一次示范','2607.20033 S01 G15'],
  ['DHL 仓库中的 Stretch','D01 D03 D13'],
  ['傅利叶从展会首发到交付披露','M-four-gr1 M-four-gr1ship M-four-gr3'],
  ['Figure 与 BMW 工位','M-fig-bmwagreement K35 K78'],
  ['Digit 搬箱的产品、合同与累计工作量','M-agius-digit K37 K38'],
  ['优必选上市后的订单与收入披露','K69 D07 D11 K71'],
  ['越疆从上市到具身业务披露','K72 K74 K75'],
  ['他山科技的融资、数采与展台','WAIC2025 M-tash-fund'],
  ['戴盟的传感器、数据集和联合夹爪','M-dai-tactile M-dai-infinity M-dh-pgt M-dai-strategic'],
  ['千觉的触觉融资记录','M-qian-start M-qian-angel M-qian-prea M-qian-strategic'],
  ['真机 agent 的执行接口','K92 2609.12541 2609.24170'],
  ['RSI 团队、榜单与经验继承','D28 K89 D29 2611.06654'],
  ['跨轮更新如何验证','2511.14759 2609.38905 2610.35604 2611.06768 2611.34675 2611.36868'],
  ['触觉进入操作策略','2611.23961 2611.26744 M-huaw-tipdex'],
  ['三维 grounding 的实验条件','2611.31535 2611.32206 2611.37830'],
  ['灵初从开放数据到客户试运行','D19 D21 D25'],
  ['Dyna 从折餐巾到商业现场','K93 K45 K46 K98'],
  ['Apptronik 从 Apollo 到客户试验','M-app-apollo M-app-seriesa D26 M-app-extension'],
  ['智元从整机、数采到门店试验','K55 M-agi-818 K56 K57 K58']
];

function assembleEventPages(records, groups, series) {
  const raw = new Map(records.map(record => [record.id, record]));
  const owners = new Map();
  const combined = new Map();
  const unique = values => [...new Set(values)];
  for (const [members, title, introduction] of groups) {
    const items = members.split(' ').map(id => raw.get(id));
    const primary = items[0];
    const date = items.map(item => item.date).sort()[0];
    const union = field => unique(items.flatMap(item => item[field] || []));
    const page = {
      ...primary, title, date, summary: introduction, records: items,
      tags: union('tags'), orgIds: union('orgIds'), lanes: union('lane'),
      org: unique(items.map(item => item.org)).join(' ／ '),
      spotlight: items.some(item => item.spotlight || item.feature),
      relatedEvents: union('relatedEvents'),
      films: [...new Map(union('films').map(pair => [pair.join('/'), pair])).values()]
    };
    for (const item of items) owners.set(item.id, primary.id);
    combined.set(primary.id, page);
  }
  const canonical = id => owners.get(id) || id;
  const pages = records.filter(item => canonical(item.id) === item.id)
    .map(item => combined.get(item.id) || item)
    .sort((a,b) => a.date.localeCompare(b.date));
  const byId = new Map(pages.map(page => [page.id, page]));
  for (const [id, owner] of owners) byId.set(id, byId.get(owner));
  const sequences = series.map(([title, members]) => ({
    title, ids: unique(members.split(' ').map(canonical))
  }));
  return {pages, byId, canonical, sequences};
}
