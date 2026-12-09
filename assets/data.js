window.ARCHIVE={
  "events": [
    {
      "id": "H01",
      "date": "1954-12-10",
      "precision": "日",
      "lane": "a",
      "type": "专利申请",
      "org": "Devol",
      "title": "让机器记住一段动作",
      "original": "Programmed Article Transfer",
      "theme": "示教回放",
      "tags": [
        "控制与规划",
        "实际部署"
      ],
      "summary": "把动作顺序储存后重复执行。",
      "source": "https://patents.google.com/patent/US2988237A/en",
      "feature": {
        "title": "让机器记住一段动作",
        "label": "第一张蓝图",
        "lead": "程序可以存储，也可以换掉。1954 年 12 月，George Devol 提交可编程物料搬运专利，把改变动作顺序变成了控制系统能做的事。",
        "sub": "从回放开始",
        "body": "把工件从 A 放到 B，首先要保存一系列运动目标。上游夹具若能让每个零件都落在同一个位置，下一件就能沿用上一件的路径。",
        "lim": "1954 是申请日。七年后，通用汽车的热铸件搬运作业才给了这个概念一个可观察的生产任务。",
        "rel": [
          "K02"
        ]
      },
      "media": null,
      "image": "patent",
      "exp": {
        "authors": "George Devol",
        "task": "物体搬运",
        "data": "专利设计",
        "base": "工序依靠示教位置与环境布置",
        "result": "此日为申请日；1961 授权，档案收录在产业采用前史。",
        "n": null,
        "loc": "US2988237A 封面、权利要求"
      }
    },
    {
      "id": "H02",
      "date": "1955-06",
      "precision": "月",
      "lane": "a",
      "type": "论文／综述",
      "org": "Denavit、Hartenberg",
      "title": "A Kinematic Notation for Lower-Pair Mechanisms Based on Matrices",
      "original": "A Kinematic Notation for Lower-Pair Mechanisms Based on Matrices",
      "theme": "运动学",
      "tags": [
        "控制与规划",
        "实际部署"
      ],
      "summary": "以少量参数连接各关节坐标系。",
      "source": "https://doi.org/10.1115/1.4011045",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Denavit、Hartenberg",
        "task": "关节角到末端位姿",
        "data": "解析模型",
        "base": "机械链坐标表达",
        "result": "建立几何描述；无机器人成功率。",
        "n": null,
        "loc": "原文矩阵推导"
      }
    },
    {
      "id": "K01",
      "date": "1959",
      "precision": "年",
      "lane": "i",
      "type": "样机",
      "org": "Unimation",
      "title": "磁鼓记录关节角、液压驱动的可编程机械臂",
      "original": "磁鼓记录关节角、液压驱动的可编程机械臂",
      "theme": "示教与回放",
      "tags": [
        "实际部署"
      ],
      "summary": "实体样机；时间据 IFR 工业史。",
      "source": "https://ifr.org/robot-history",
      "feature": null,
      "media": null,
      "image": "prototype",
      "company": {
        "place": "美国",
        "kind": "样机",
        "fact": "磁鼓记录关节角、液压驱动的可编程机械臂",
        "limit": "实体样机；时间据 IFR 工业史。"
      }
    },
    {
      "id": "K02",
      "date": "1961",
      "precision": "年",
      "lane": "i",
      "type": "客户投产",
      "org": "Unimation",
      "title": "Unimate 走进通用汽车工厂",
      "original": "通用汽车 Trenton 工厂用 Unimate 堆放热压铸件",
      "theme": "固定工位",
      "tags": [
        "实际部署"
      ],
      "summary": "IFR 记录造价 6.5 万美元、售价 1.8 万美元；首单经济性与技术可用性分别观察。",
      "source": "https://ifr.org/robot-history",
      "feature": {
        "title": "Unimate 走进通用汽车工厂",
        "label": "第一台上岗的机械臂",
        "lead": "1961 年，新泽西州的工厂把热压铸件交给 Unimate 搬运。危险而重复的工序，为这台机器划定了清楚的工作范围。",
        "sub": "一道工序的成本",
        "body": "IFR 记载，机器造价约 6.5 万美元，售价约 1.8 万美元。客户愿意买下第一台，与制造商能否从复制中盈利，需要两套证据。",
        "lim": "夹具、工件供应和后续堆放都是现场系统的一部分。评估一次交付，先问机器接手了哪几个动作。",
        "rel": [
          "H01",
          "K03"
        ]
      },
      "media": null,
      "image": "unimate",
      "company": {
        "place": "美国",
        "kind": "客户投产",
        "fact": "通用汽车 Trenton 工厂用 Unimate 堆放热压铸件",
        "limit": "IFR 记录造价 6.5 万美元、售价 1.8 万美元；首单经济性与技术可用性分别观察。"
      }
    },
    {
      "id": "K03",
      "date": "1969",
      "precision": "年",
      "lane": "i",
      "type": "产线部署",
      "org": "通用汽车",
      "title": "Lordstown 车身焊接线安装 Unimation 机器人",
      "original": "Lordstown 车身焊接线安装 Unimation 机器人",
      "theme": "规模复制",
      "tags": [
        "实际部署"
      ],
      "summary": "IFR 回顾称自动化焊接工序超过九成；对象为车身焊接。",
      "source": "https://ifr.org/robot-history",
      "feature": null,
      "media": null,
      "image": "welding",
      "company": {
        "place": "美国",
        "kind": "产线部署",
        "fact": "Lordstown 车身焊接线安装 Unimation 机器人",
        "limit": "IFR 回顾称自动化焊接工序超过九成；对象为车身焊接。"
      }
    },
    {
      "id": "K04",
      "date": "1972",
      "precision": "年",
      "lane": "i",
      "type": "公司设立",
      "org": "FANUC",
      "title": "数控部门由富士通独立",
      "original": "数控部门由富士通独立",
      "theme": "控制器与整机",
      "tags": [
        "控制与规划",
        "实际部署"
      ],
      "summary": "1956 年 NC 与伺服研发先行；公司沿革的独立节点。",
      "source": "https://www.fanuc.co.jp/en/profile/history/",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "日本",
        "kind": "公司设立",
        "fact": "数控部门由富士通独立",
        "limit": "1956 年 NC 与伺服研发先行；公司沿革的独立节点。"
      }
    },
    {
      "id": "K07",
      "date": "1973",
      "precision": "年",
      "lane": "i",
      "type": "产品",
      "org": "KUKA",
      "title": "FAMULUS 六轴电动机器人",
      "original": "FAMULUS 六轴电动机器人",
      "theme": "电驱与轨迹",
      "tags": [
        "实际部署"
      ],
      "summary": "与客户焊接自动化史并读。",
      "source": "https://ifr.org/robot-history",
      "feature": null,
      "media": null,
      "image": "famulus",
      "company": {
        "place": "德国",
        "kind": "产品",
        "fact": "FAMULUS 六轴电动机器人",
        "limit": "与客户焊接自动化史并读。"
      }
    },
    {
      "id": "K05",
      "date": "1974",
      "precision": "年",
      "lane": "i",
      "type": "产品",
      "org": "FANUC",
      "title": "FANUC 机器人开发并装入自家工厂",
      "original": "FANUC 机器人开发并装入自家工厂",
      "theme": "控制器与整机",
      "tags": [
        "控制与规划",
        "实际部署"
      ],
      "summary": "同厂开发与使用，提供调试场地。",
      "source": "https://www.fanuc.co.jp/en/profile/history/",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "日本",
        "kind": "产品",
        "fact": "FANUC 机器人开发并装入自家工厂",
        "limit": "同厂开发与使用，提供调试场地。"
      }
    },
    {
      "id": "K06",
      "date": "1974",
      "precision": "年",
      "lane": "i",
      "type": "产品交付",
      "org": "ASEA／ABB",
      "title": "电驱机械臂进入车间",
      "original": "电驱微处理器控制的 IRB 6 投入工业使用",
      "theme": "电驱与精度",
      "tags": [
        "实际部署"
      ],
      "summary": "按前身 ASEA 归档；IFR 工业史记录早期打磨应用。",
      "source": "https://ifr.org/robot-history",
      "feature": {
        "title": "电驱机械臂进入车间",
        "label": "从液压到电驱",
        "lead": "1974 年，瑞典 ASEA 的 IRB 6 将电驱与微处理器控制带到工业现场。可重复编程开始落在一种可以交付的整机上。",
        "sub": "控制器与工艺一起交付",
        "body": "打磨时，程序决定沿工件表面怎样移动；磨具、夹具和接触条件共同决定表面质量。制造商要把这些条件一起集成。",
        "lim": "一台机器人能到达目标位置，下一步还要解决接触时该施多大力。",
        "rel": [
          "H03",
          "H04"
        ]
      },
      "media": null,
      "image": "asea",
      "company": {
        "place": "瑞典",
        "kind": "产品交付",
        "fact": "电驱微处理器控制的 IRB 6 投入工业使用",
        "limit": "按前身 ASEA 归档；IFR 工业史记录早期打磨应用。"
      }
    },
    {
      "id": "K08",
      "date": "1977",
      "precision": "年",
      "lane": "i",
      "type": "产品",
      "org": "安川电机",
      "title": "MOTOMAN-L10 全电动工业机器人完成",
      "original": "MOTOMAN-L10 全电动工业机器人完成",
      "theme": "机电一体化",
      "tags": [
        "实际部署"
      ],
      "summary": "公司成立于 1915 年；1977 年为机器人节点。",
      "source": "https://www.yaskawa-global.com/company/profile/history",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "日本",
        "kind": "产品",
        "fact": "MOTOMAN-L10 全电动工业机器人完成",
        "limit": "公司成立于 1915 年；1977 年为机器人节点。"
      }
    },
    {
      "id": "H03",
      "date": "1981",
      "precision": "年",
      "lane": "a",
      "type": "论文／综述",
      "org": "Raibert、Craig",
      "title": "Hybrid Position/Force Control of Manipulators",
      "original": "Hybrid Position/Force Control of Manipulators",
      "theme": "接触控制",
      "tags": [
        "控制与规划",
        "实际部署"
      ],
      "summary": "将受约束的力方向与可自由运动的位置方向分开控制。",
      "source": "https://doi.org/10.1115/1.3139652",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Raibert、Craig",
        "task": "接触表面",
        "data": "机械臂接触控制",
        "base": "纯位置指令",
        "result": "为装配、打磨的法向力控制提供参照。",
        "n": null,
        "loc": "选择矩阵与控制框图"
      }
    },
    {
      "id": "H04",
      "date": "1982-03",
      "precision": "月",
      "lane": "a",
      "type": "论文／综述",
      "org": "Whitney",
      "title": "为什么对准了，轴还是插不进去？",
      "original": "Quasi-Static Assembly of Compliantly Supported Rigid Parts",
      "theme": "柔顺装配",
      "tags": [
        "控制与规划",
        "实际部署"
      ],
      "summary": "分析插装时的接触几何与柔顺性。",
      "source": "https://doi.org/10.1115/1.3149634",
      "feature": {
        "title": "为什么对准了，轴还是插不进去？",
        "label": "柔顺装配",
        "lead": "插轴入孔时，一点偏心就可能让轴顶住孔沿。Whitney 将偏差、摩擦与柔顺支撑放进同一个准静态装配分析。",
        "sub": "允许末端“让一步”",
        "body": "沿固定轨迹继续压入，可能增加侧向力。合理的倒角与柔顺中心能让接触力把两件物体引向对中，改变装配成功的条件。",
        "lim": "四十多年后，工厂机器人把钣金件放进定位夹具，仍然需要处理末端公差与接触。",
        "rel": [
          "H05",
          "K35"
        ]
      },
      "media": null,
      "image": "contact",
      "exp": {
        "authors": "Whitney",
        "task": "轴孔装配",
        "data": "准静态分析",
        "base": "相对偏差、摩擦与柔顺中心",
        "result": "定位精度相同也会出现卡滞；见插入条件。",
        "n": null,
        "loc": "准静态插装分析"
      }
    },
    {
      "id": "H05",
      "date": "1985-03",
      "precision": "月",
      "lane": "a",
      "type": "论文／综述",
      "org": "MIT",
      "title": "Impedance Control, Part I — Theory",
      "original": "Impedance Control, Part I — Theory",
      "theme": "阻抗控制",
      "tags": [
        "控制与规划",
        "实际部署"
      ],
      "summary": "控制外力与运动的动态关系。",
      "source": "https://doi.org/10.1115/1.3140702",
      "feature": null,
      "media": null,
      "image": "contact",
      "exp": {
        "authors": "Neville Hogan",
        "task": "机械接触",
        "data": "控制理论",
        "base": "力、位移与速度的动态响应",
        "result": "改变等效刚度或阻尼会改变接触行为。",
        "n": null,
        "loc": "Part I，理论模型"
      }
    },
    {
      "id": "H06",
      "date": "1987-02",
      "precision": "月",
      "lane": "a",
      "type": "论文／综述",
      "org": "Stanford",
      "title": "The Operational Space Formulation",
      "original": "The Operational Space Formulation",
      "theme": "动力学",
      "tags": [
        "控制与规划",
        "实际部署"
      ],
      "summary": "在操作空间统一处理运动与力。",
      "source": "https://doi.org/10.1109/JRA.1987.1087068",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Oussama Khatib",
        "task": "机械臂末端",
        "data": "解析动力学",
        "base": "任务空间与关节空间",
        "result": "为规划层输出末端目标、底层转成关节控制提供理论背景。",
        "n": null,
        "loc": "原文动力学方程"
      }
    },
    {
      "id": "H07",
      "date": "1996",
      "precision": "年",
      "lane": "a",
      "type": "论文／综述",
      "org": "多机构",
      "title": "让相机进入控制回路",
      "original": "A Tutorial on Visual Servo Control",
      "theme": "视觉伺服",
      "tags": [
        "控制与规划",
        "实际部署"
      ],
      "summary": "用图像误差闭环更新机器人的运动。",
      "source": "https://doi.org/10.1109/70.538972",
      "feature": {
        "title": "让相机进入控制回路",
        "label": "视觉伺服",
        "lead": "相机看到一个偏差，机器人就修正一点运动。视觉伺服把“观察—移动—再次观察”写成了控制回路。",
        "sub": "从轨迹回放到误差反馈",
        "body": "目标或相机轻微移动时，重新计算图像误差可以把末端带回目标附近。关键在于相机、机器人坐标系和执行周期是否匹配。",
        "lim": "后来的学习型策略同样依赖观测能否赶上执行；换了相机或时延，原有的成功率要重新测。",
        "rel": [
          "1603.02199",
          "2506.07339"
        ]
      },
      "media": null,
      "image": "visual-servo-fig4",
      "exp": {
        "authors": "Hutchinson、Hager、Corke",
        "task": "目标跟踪与对齐",
        "data": "视觉反馈综述",
        "base": "基于图像与基于位姿两种形式",
        "result": "连接现代基于视觉的闭环动作与相机标定问题。",
        "n": null,
        "loc": "视觉伺服分类"
      }
    },
    {
      "id": "H08",
      "date": "2000",
      "precision": "年",
      "lane": "a",
      "type": "论文／综述",
      "org": "Kuffner、LaValle",
      "title": "RRT-Connect",
      "original": "RRT-Connect",
      "theme": "运动规划",
      "tags": [
        "控制与规划",
        "实际部署"
      ],
      "summary": "双向扩展随机树求解带障碍路径。",
      "source": "https://doi.org/10.1109/ROBOT.2000.844730",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Kuffner、LaValle",
        "task": "关节空间路径",
        "data": "规划问题",
        "base": "单向与双向搜索",
        "result": "可将高层目标转成避障运动；执行接触另需反馈。",
        "n": null,
        "loc": "算法与规划实例"
      }
    },
    {
      "id": "K09",
      "date": "2008",
      "precision": "年",
      "lane": "i",
      "type": "首批销售",
      "org": "Universal Robots",
      "title": "协作臂来到使用者身边",
      "original": "UR5 协作臂进入市场",
      "theme": "降低集成门槛",
      "tags": [
        "实际部署"
      ],
      "summary": "IFR 工业史；手引导示教保留传统控制层。",
      "source": "https://ifr.org/robot-history",
      "feature": {
        "title": "协作臂来到使用者身边",
        "label": "协作机器人",
        "lead": "2008 年，Universal Robots 的 UR5 开始销售。手把手示教让使用者更容易示范一项操作。",
        "sub": "把部署时间写进指标",
        "body": "协作臂的价值也体现在重新布置一项工作所需的工时。使用者可以直接教轨迹，现场仍需验证工件约束、速度与接触条件。",
        "lim": "到了只给一段示范就能指定任务的时代，“谁来教、要教多久”仍是部署侧的问题。",
        "rel": [
          "H09",
          "G15"
        ]
      },
      "media": null,
      "image": null,
      "company": {
        "place": "丹麦",
        "kind": "首批销售",
        "fact": "UR5 协作臂进入市场",
        "limit": "IFR 工业史；手引导示教保留传统控制层。"
      }
    },
    {
      "id": "H09",
      "date": "2009-05",
      "precision": "月",
      "lane": "a",
      "type": "论文／综述",
      "org": "Argall 等",
      "title": "A Survey of Robot Learning from Demonstration",
      "original": "A Survey of Robot Learning from Demonstration",
      "theme": "示教学习",
      "tags": [
        "控制与规划",
        "实际部署"
      ],
      "summary": "整理示范、轨迹对应、策略表示与反馈。",
      "source": "https://doi.org/10.1016/j.robot.2008.10.024",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Argall 等",
        "task": "机器人技能迁移",
        "data": "既有示教研究",
        "base": "动觉引导、遥操与观察学习",
        "result": "为现代遥操作采集和人类视频学习提供早期对照。",
        "n": null,
        "loc": "示教与学习方法分类"
      }
    },
    {
      "id": "K96",
      "date": "2012-03-19",
      "precision": "日",
      "lane": "i",
      "type": "并购协议",
      "org": "Amazon",
      "title": "亚马逊押注货架到人",
      "original": "宣布约 7.75 亿美元现金收购 Kiva 的协议",
      "theme": "仓储自动化",
      "tags": [
        "实际部署",
        "融资与市场"
      ],
      "summary": "签署时预计二季度交割，协议金额不纳入创业公司融资；搬货架到人仍含人工拣选。",
      "source": "https://press.aboutamazon.com/2012/3/amazon-com-to-acquire-kiva-systems-inc",
      "feature": {
        "title": "亚马逊押注货架到人",
        "label": "仓储自动化",
        "lead": "2012 年 3 月，Amazon 宣布以约 7.75 亿美元现金收购 Kiva 的协议。移动货架减少人的行走，让拣选员留在工位。",
        "sub": "把任务重新分工",
        "body": "机器承担货架搬运，工人完成选取。要理解效率来自哪里，必须把仓库流程拆开，记录人和机器人各自处理的动作。",
        "lim": "后来 Robin 开始处理单个包裹。两个系统中的“拣选”包含了不同的自动化环节。",
        "rel": [
          "K97"
        ]
      },
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "并购协议",
        "fact": "宣布约 7.75 亿美元现金收购 Kiva 的协议",
        "limit": "签署时预计二季度交割，协议金额不纳入创业公司融资；搬货架到人仍含人工拣选。"
      }
    },
    {
      "id": "K79",
      "date": "2012-03-31",
      "precision": "日",
      "lane": "i",
      "type": "注册成立",
      "org": "优必选",
      "title": "在深圳注册为有限公司",
      "original": "在深圳注册为有限公司",
      "theme": "公司设立",
      "tags": [
        "实际部署"
      ],
      "summary": "招股书历史章节，PDF 第 157 页；初始注册资本与融资分列。",
      "source": "https://www1.hkexnews.hk/listedco/listconews/sehk/2023/1219/2023121900021.pdf",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "注册成立",
        "fact": "在深圳注册为有限公司",
        "limit": "招股书历史章节，PDF 第 157 页；初始注册资本与融资分列。"
      }
    },
    {
      "id": "H10",
      "date": "2012-10",
      "precision": "月",
      "lane": "a",
      "type": "论文／综述",
      "org": "Washington 等",
      "title": "把接触带进模拟器",
      "original": "MuJoCo",
      "theme": "仿真",
      "tags": [
        "数采与基础设施",
        "仿真与评测"
      ],
      "summary": "针对接触动力学与模型控制设计模拟器。",
      "source": "https://doi.org/10.1109/IROS.2012.6386109",
      "feature": {
        "title": "把接触带进模拟器",
        "label": "MuJoCo",
        "lead": "2012 年的 MuJoCo 让多关节系统和接触动力学成为可重复运行的计算实验。",
        "sub": "在真实机器人之前试错",
        "body": "物理模拟器可以多次重置、改变参数、比较策略。碰撞、摩擦或视觉条件一旦偏离真实环境，模拟里形成的排序也可能改变。",
        "lim": "十余年后，SIMPLER 和 X2Real 把“仿真能否预测真机表现”本身做成实验。",
        "rel": [
          "2405.05941",
          "K63"
        ]
      },
      "media": null,
      "image": null,
      "exp": {
        "authors": "Todorov、Erez、Tassa",
        "task": "多关节、接触系统",
        "data": "模拟器",
        "base": "接触模型和求解效率",
        "result": "物理仿真的工程问题早于现在的 VLA 榜单。",
        "n": null,
        "loc": "原文物理引擎"
      }
    },
    {
      "id": "K10",
      "date": "2015",
      "precision": "年",
      "lane": "i",
      "type": "并购",
      "org": "Teradyne",
      "title": "收购 Universal Robots",
      "original": "收购 Universal Robots",
      "theme": "协作机器人",
      "tags": [
        "实际部署",
        "融资与市场"
      ],
      "summary": "收购方扩大机器人业务；按交易分类，不计入创业公司融资。",
      "source": "https://techcrunch.com/2018/11/13/universal-robots-snags-20-rethink-refugees-after-bot-maker-goes-belly-up/",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "并购",
        "fact": "收购 Universal Robots",
        "limit": "收购方扩大机器人业务；按交易分类，不计入创业公司融资。"
      }
    },
    {
      "id": "1504.00702",
      "date": "2015-04-02",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "UC Berkeley",
      "title": "End-to-End Training of Deep Visuomotor Policies",
      "original": "End-to-End Training of Deep Visuomotor Policies",
      "theme": "端到端策略",
      "tags": [
        "VLA"
      ],
      "summary": "引导策略搜索将轨迹优化的局部控制器蒸馏成视觉运动策略。",
      "source": "https://arxiv.org/abs/1504.00702v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Levine, Sergey, Finn, Chelsea, Darrell, Trevor",
        "task": "装配、悬挂等接触操作",
        "data": "真实 PR2；视觉输入、轨迹优化样本",
        "base": "引导策略搜索与分拆式控制",
        "result": "视觉运动接触操作，读任务分项",
        "n": null,
        "loc": "v1 原文实验章节；表图或任务分项见结果列"
      }
    },
    {
      "id": "K80",
      "date": "2015-07-30",
      "precision": "日",
      "lane": "i",
      "type": "注册成立",
      "org": "越疆科技",
      "title": "在深圳设立有限公司",
      "original": "在深圳设立有限公司",
      "theme": "公司设立",
      "tags": [
        "实际部署"
      ],
      "summary": "招股书历史章节，PDF 第 137 页；早期以桌面协作臂进入市场。",
      "source": "https://www1.hkexnews.hk/listedco/listconews/sehk/2024/1213/2024121300029.pdf",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "注册成立",
        "fact": "在深圳设立有限公司",
        "limit": "招股书历史章节，PDF 第 137 页；早期以桌面协作臂进入市场。"
      }
    },
    {
      "id": "K65",
      "date": "2016",
      "precision": "年",
      "lane": "i",
      "type": "团队成立",
      "org": "宇树科技",
      "title": "团队创立公司，先开展足式机器人研发",
      "original": "团队创立公司，先开展足式机器人研发",
      "theme": "硬件平台",
      "tags": [
        "实际部署"
      ],
      "summary": "创办年据公司沿革；跨到操作时再纳入学术比较。",
      "source": "https://www.unitree.com/about",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "团队成立",
        "fact": "团队创立公司，先开展足式机器人研发",
        "limit": "创办年据公司沿革；跨到操作时再纳入学术比较。"
      }
    },
    {
      "id": "K12",
      "date": "2016-03-07",
      "precision": "日",
      "lane": "i",
      "type": "企业研究",
      "org": "Google／Alphabet",
      "title": "发布规模化真机抓取研究",
      "original": "发布规模化真机抓取研究",
      "theme": "真机数据",
      "tags": [
        "规模训练",
        "数采与基础设施"
      ],
      "summary": "论文记录 6–14 台机器、多月采集；评价指标为抓取。",
      "source": "https://arxiv.org/abs/1603.02199",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "企业研究",
        "fact": "发布规模化真机抓取研究",
        "limit": "论文记录 6–14 台机器、多月采集；评价指标为抓取。"
      }
    },
    {
      "id": "1603.02199",
      "date": "2016-03-07",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Google 等",
      "title": "Learning Hand-Eye Coordination for Robotic Grasping with Deep Learning and Large-Scale Data Collection",
      "original": "Learning Hand-Eye Coordination for Robotic Grasping with Deep Learning and Large-Scale Data Collection",
      "theme": "真机数据",
      "tags": [
        "规模训练",
        "数采与基础设施"
      ],
      "summary": "多台机械臂反复抓取，用成功标签学习图像与动作的关系。",
      "source": "https://arxiv.org/abs/1603.02199v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Levine, Sergey, Pastor, Peter, Krizhevsky, Alex",
        "task": "杂物抓取",
        "data": "6–14 台机械臂，80 万余次尝试",
        "base": "开环与视觉伺服",
        "result": "连续视觉反馈可纠正抓取误差；采集尝试数是训练量",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "1605.07157",
      "date": "2016-05-23",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "UC Berkeley／Google Brain",
      "title": "Unsupervised Learning for Physical Interaction through Video Prediction",
      "original": "Unsupervised Learning for Physical Interaction through Video Prediction",
      "theme": "世界模型",
      "tags": [
        "世界模型"
      ],
      "summary": "给定候选动作预测未来像素，在规划时选择接近视觉目标的动作。",
      "source": "https://arxiv.org/abs/1605.07157v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Finn, Chelsea, Goodfellow, Ian, Levine, Sergey",
        "task": "推物体",
        "data": "机械臂推物视频与动作",
        "base": "动作条件视频模型与替代网络",
        "result": "预测像素变化，支撑后续视觉规划研究",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "1703.06907",
      "date": "2017-03-20",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "OpenAI 等",
      "title": "Domain Randomization for Transferring Deep Neural Networks from Simulation to the Real World",
      "original": "Domain Randomization for Transferring Deep Neural Networks from Simulation to the Real World",
      "theme": "仿真迁移",
      "tags": [
        "数采与基础设施",
        "仿真与评测"
      ],
      "summary": "随机化纹理、照明与相机，使合成图像训练的视觉定位迁移到真机。",
      "source": "https://arxiv.org/abs/1703.06907v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Tobin, Josh, Fong, Rachel, Ray, Alex",
        "task": "物体定位",
        "data": "随机化仿真图像；真机相机",
        "base": "域随机化与视觉定位条件",
        "result": "模拟训练后真机定位，迁移对象是视觉表征",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "1703.07326",
      "date": "2017-03-21",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Duan 等",
      "title": "One-Shot Imitation Learning",
      "original": "One-Shot Imitation Learning",
      "theme": "上下文学习",
      "tags": [
        "ICL"
      ],
      "summary": "在跨任务训练时配对示范，测试时给一个新任务实例的单次示范。",
      "source": "https://arxiv.org/abs/1703.07326v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Duan 等",
        "task": "一次示范指定新任务",
        "data": "模拟积木堆叠任务族",
        "base": "注意力与示范条件",
        "result": "早期少样本模仿协议；任务分布与今天的通用真机预训练有差异。",
        "n": null,
        "loc": "首版摘要与任务定义"
      }
    },
    {
      "id": "1703.09312",
      "date": "2017-03-27",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "UC Berkeley",
      "title": "Dex-Net 2.0: Deep Learning to Plan Robust Grasps with Synthetic Point Clouds and Analytic Grasp Metrics",
      "original": "Dex-Net 2.0: Deep Learning to Plan Robust Grasps with Synthetic Point Clouds and Analytic Grasp Metrics",
      "theme": "抓取",
      "tags": [
        "实际部署"
      ],
      "summary": "用合成深度图和解析抓取指标训练候选抓取评分器。",
      "source": "https://arxiv.org/abs/1703.09312v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Mahler, Jeffrey, Liang, Jacky, Niyaz, Sherdil",
        "task": "平行夹爪抓取",
        "data": "合成点云与解析标签，实体夹爪",
        "base": "解析抓取与学习型评分",
        "result": "合成训练、实物抓取评估",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "1803.10122",
      "date": "2018-03-27",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Ha／Schmidhuber",
      "title": "World Models",
      "original": "World Models",
      "theme": "世界模型",
      "tags": [
        "世界模型"
      ],
      "summary": "在压缩的预测环境中学习控制器，是潜空间动力学的早期参照。",
      "source": "https://arxiv.org/abs/1803.10122v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Ha, David, Schmidhuber, Jürgen",
        "task": "模拟驾驶与游戏",
        "data": "CarRacing、VizDoom 模拟器",
        "base": "真实模拟环境与潜在梦境策略",
        "result": "作为机器人世界模型的算法先导",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "K13",
      "date": "2018-06-27",
      "precision": "日",
      "lane": "i",
      "type": "企业研究",
      "org": "Google／Alphabet",
      "title": "QT-Opt 报告跨物体抓取结果",
      "original": "QT-Opt 报告跨物体抓取结果",
      "theme": "真机数据",
      "tags": [
        "规模训练",
        "数采与基础设施"
      ],
      "summary": "580k+ 抓取尝试与 96% 未见物体成功率；单类技能。",
      "source": "https://arxiv.org/abs/1806.10293",
      "feature": null,
      "media": null,
      "image": "qt",
      "company": {
        "place": "美国",
        "kind": "企业研究",
        "fact": "QT-Opt 报告跨物体抓取结果",
        "limit": "580k+ 抓取尝试与 96% 未见物体成功率；单类技能。"
      }
    },
    {
      "id": "1806.10293",
      "date": "2018-06-27",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Google",
      "title": "58 万次抓取之后",
      "original": "QT-Opt: Scalable Deep Reinforcement Learning for Vision-Based Robotic Manipulation",
      "theme": "真机数据",
      "tags": [
        "数采与基础设施",
        "实际部署"
      ],
      "summary": "离策略 Q 学习复用多机器人成功与失败抓取。",
      "source": "https://arxiv.org/abs/1806.10293v1",
      "feature": {
        "title": "58 万次抓取之后",
        "label": "QT-Opt",
        "lead": "多台机械臂反复尝试抓取物体，成功和失败一起进入训练集。QT-Opt 用这些真机经验学习闭环抓取。",
        "sub": "把失败变成可用数据",
        "body": "团队报告在未见物体上取得 96% 抓取成功率。任务族保持为抓取，试验可以隔离对新物体的泛化，无法直接估出跨工序能力。",
        "lim": "仓库客户还需要机群每小时交付量、卡住后的人工复位和维护时间。",
        "rel": [
          "K13",
          "K97"
        ]
      },
      "media": null,
      "image": "qt",
      "exp": {
        "authors": "Kalashnikov, Dmitry, Irpan, Alex, Pastor, Peter",
        "task": "杂乱物体抓取",
        "data": "多臂真机，58 万余次抓取训练",
        "base": "监督抓取及不同训练设置",
        "result": "未见物体上 96% 抓取成功；单一任务族",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "1808.00177",
      "date": "2018-08-01",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "OpenAI",
      "title": "Learning Dexterous In-Hand Manipulation",
      "original": "Learning Dexterous In-Hand Manipulation",
      "theme": "仿真迁移",
      "tags": [
        "数采与基础设施",
        "仿真与评测"
      ],
      "summary": "随机化仿真条件训练策略，将灵巧手旋转物体迁移到现实。",
      "source": "https://arxiv.org/abs/1808.00177v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "OpenAI, Andrychowicz, Marcin, Baker, Bowen",
        "task": "多指手在手旋转",
        "data": "模拟训练、Shadow 灵巧手",
        "base": "随机化强度、对象位姿与传感设置",
        "result": "实物在手旋转，硬件与重置条件影响外推",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "K11",
      "date": "2018-10",
      "precision": "月",
      "lane": "i",
      "type": "停止运营",
      "org": "Rethink Robotics",
      "title": "Rethink 的原公司停止运营",
      "original": "原美国公司停止运营，部分人员转入 Universal Robots",
      "theme": "退出反例",
      "tags": [
        "实际部署"
      ],
      "summary": "新闻追访；后续品牌与知识产权另行经营。",
      "source": "https://techcrunch.com/2018/11/13/universal-robots-snags-20-rethink-refugees-after-bot-maker-goes-belly-up/",
      "feature": {
        "title": "Rethink 的原公司停止运营",
        "label": "公司退出",
        "lead": "协作机器人持续进入市场的同时，美国 Rethink Robotics 于 2018 年停止运营。随后部分员工加入 Universal Robots。",
        "sub": "技术沿用与企业存续",
        "body": "品牌、专利和团队成员可以在别处继续工作。追踪这条线要区分原法律主体、后续产品以及收购方。",
        "lim": "这起退出提醒我们，机器人能完成动作，和公司能负担现场集成与支持，是两个待验证的问题。",
        "rel": [
          "K09",
          "K10"
        ]
      },
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "停止运营",
        "fact": "原美国公司停止运营，部分人员转入 Universal Robots",
        "limit": "新闻追访；后续品牌与知识产权另行经营。"
      }
    },
    {
      "id": "1811.04551",
      "date": "2018-11-12",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "PlaNet 团队",
      "title": "Learning Latent Dynamics for Planning from Pixels",
      "original": "Learning Latent Dynamics for Planning from Pixels",
      "theme": "世界模型",
      "tags": [
        "世界模型"
      ],
      "summary": "从像素学习潜在动力学，再在潜空间规划动作。",
      "source": "https://arxiv.org/abs/1811.04551v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Hafner, Danijar, Lillicrap, Timothy, Fischer, Ian",
        "task": "模拟控制",
        "data": "DeepMind Control Suite 像素输入",
        "base": "潜在规划与无模型基线",
        "result": "模拟闭环回报；潜空间无需输出清晰图像",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "1910.07113",
      "date": "2019-10-16",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "OpenAI",
      "title": "Solving Rubik's Cube with a Robot Hand",
      "original": "Solving Rubik's Cube with a Robot Hand",
      "theme": "仿真迁移",
      "tags": [
        "数采与基础设施",
        "仿真与评测"
      ],
      "summary": "自动扩展域随机化的范围以训练灵巧手。",
      "source": "https://arxiv.org/abs/1910.07113v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "OpenAI, Akkaya, Ilge, Andrychowicz, Marcin",
        "task": "魔方操作",
        "data": "Shadow 手、魔方，仿真训练",
        "base": "自动域随机化与扰动",
        "result": "真机完成序列依赖起始状态和操作次数",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "1910.11215",
      "date": "2019-10-24",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "RoboNet 多实验室",
      "title": "RoboNet: Large-Scale Multi-Robot Learning",
      "original": "RoboNet: Large-Scale Multi-Robot Learning",
      "theme": "多任务数据",
      "tags": [
        "规模训练",
        "数采与基础设施"
      ],
      "summary": "跨实验室汇集推物交互数据，检验多样性与新环境迁移。",
      "source": "https://arxiv.org/abs/1910.11215v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Dasari, Sudeep, Ebert, Frederik, Tian, Stephen",
        "task": "桌面物体交互",
        "data": "7 种平台、1500 万视频帧",
        "base": "仅目标机器人训练 vs 跨本体预训练",
        "result": "特定保留机器人上省 4–20 倍数据；数据以帧计",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "1912.01603",
      "date": "2019-12-03",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Dreamer 团队",
      "title": "Dream to Control: Learning Behaviors by Latent Imagination",
      "original": "Dream to Control: Learning Behaviors by Latent Imagination",
      "theme": "世界模型",
      "tags": [
        "世界模型"
      ],
      "summary": "从模型想象的潜在轨迹训练策略和值函数。",
      "source": "https://arxiv.org/abs/1912.01603v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Hafner, Danijar, Lillicrap, Timothy, Ba, Jimmy",
        "task": "模拟控制",
        "data": "像素观测的模拟控制任务",
        "base": "PlaNet 等",
        "result": "模型内想象轨迹用于学习策略；考察环境回报",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "2005.14679",
      "date": "2020-05-29",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Facebook AI／合作团队",
      "title": "DIGIT: A Novel Design for a Low-Cost Compact High-Resolution Tactile Sensor with Application to In-Hand Manipulation",
      "original": "DIGIT: A Novel Design for a Low-Cost Compact High-Resolution Tactile Sensor with Application to In-Hand Manipulation",
      "theme": "触觉",
      "tags": [
        "触觉",
        "数采与基础设施"
      ],
      "summary": "紧凑光学触觉传感器读取接触面的形变。",
      "source": "https://arxiv.org/abs/2005.14679v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Lambeta, Mike, Chou, Po-Wei, Tian, Stephen",
        "task": "在手操作",
        "data": "小型光学触觉传感器，接触形变",
        "base": "传感器设计、成本、在手操作",
        "result": "传感信息与后续策略收益分开考察",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "2010.14406",
      "date": "2020-10-27",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Google／合作团队",
      "title": "Transporter Networks: Rearranging the Visual World for Robotic Manipulation",
      "original": "Transporter Networks: Rearranging the Visual World for Robotic Manipulation",
      "theme": "空间表示",
      "tags": [
        "Grounding"
      ],
      "summary": "从图像直接预测抓取点和相对放置位姿。",
      "source": "https://arxiv.org/abs/2010.14406v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Zeng, Andy, Florence, Pete, Tompson, Jonathan",
        "task": "桌面拾放、装配",
        "data": "RGB-D 桌面示范，Ravens 等",
        "base": "空间变换式拾放 vs 常规动作回归",
        "result": "比较任务完成与少量示范泛化",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "K67",
      "date": "2021",
      "precision": "年",
      "lane": "i",
      "type": "团队成立",
      "org": "跨维智能",
      "title": "成立，发展生成式世界模型与机器人视觉",
      "original": "成立，发展生成式世界模型与机器人视觉",
      "theme": "仿真与数据",
      "tags": [
        "数采与基础设施",
        "仿真与评测"
      ],
      "summary": "公司沿革，客户复购未披露。",
      "source": "https://www.dexforce.com/about",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "团队成立",
        "fact": "成立，发展生成式世界模型与机器人视觉",
        "limit": "公司沿革，客户复购未披露。"
      }
    },
    {
      "id": "2108.03298",
      "date": "2021-08-06",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Stanford 等",
      "title": "What Matters in Learning from Offline Human Demonstrations for Robot Manipulation",
      "original": "What Matters in Learning from Offline Human Demonstrations for Robot Manipulation",
      "theme": "模仿学习",
      "tags": [
        "VLA"
      ],
      "summary": "用多来源示范比较算法、数据质量和评估口径。",
      "source": "https://arxiv.org/abs/2108.03298v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Mandlekar, Ajay, Xu, Danfei, Wong, Josiah",
        "task": "多种机械臂操作",
        "data": "专家水平和来源不同的离线示范",
        "base": "BC、序列模仿、离线 RL",
        "result": "仿真与真机；示范质量改变算法排序",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "2109.12098",
      "date": "2021-09-24",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Shridhar 等",
      "title": "CLIPort: What and Where Pathways for Robotic Manipulation",
      "original": "CLIPort: What and Where Pathways for Robotic Manipulation",
      "theme": "语言操作",
      "tags": [
        "Grounding"
      ],
      "summary": "利用预训练视觉语言表征为拾放动作建立空间对应。",
      "source": "https://arxiv.org/abs/2109.12098v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Shridhar, Mohit, Manuelli, Lucas, Fox, Dieter",
        "task": "语言指定拾放",
        "data": "语言标注拾放示范，仿真与真机",
        "base": "空间流、语义流及其组合",
        "result": "目标识别与动作空间对齐可分开消融",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "2112.03227",
      "date": "2021-12-06",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Freiburg 等",
      "title": "CALVIN: A Benchmark for Language-Conditioned Policy Learning for Long-Horizon Robot Manipulation Tasks",
      "original": "CALVIN: A Benchmark for Language-Conditioned Policy Learning for Long-Horizon Robot Manipulation Tasks",
      "theme": "评测",
      "tags": [
        "数采与基础设施",
        "仿真与评测"
      ],
      "summary": "长时序语言条件任务链检验组合泛化。",
      "source": "https://arxiv.org/abs/2112.03227v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Mees, Oier, Hermann, Lukas, Rosete-Beas, Erick",
        "task": "桌面多步任务",
        "data": "CALVIN 模拟环境",
        "base": "不同语言条件策略",
        "result": "连续完成任务链，观察随链长累积的失败",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "2204.00598",
      "date": "2022-04-01",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Zeng 等",
      "title": "Socratic Models: Composing Zero-Shot Multimodal Reasoning with Language",
      "original": "Socratic Models: Composing Zero-Shot Multimodal Reasoning with Language",
      "theme": "语言操作",
      "tags": [
        "VLA"
      ],
      "summary": "把多个预训练模型通过语言提示组合，测试跨模态推理与机器人规划。",
      "source": "https://arxiv.org/abs/2204.00598v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Zeng, Andy, Attarian, Maria, Ichter, Brian",
        "task": "机器人感知、规划等",
        "data": "多模态预训练模型、现有 API",
        "base": "组合模型和单模型",
        "result": "零样本跨模态协作，机器人为多个应用之一",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "2204.01691",
      "date": "2022-04-04",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Google／Everyday Robots",
      "title": "Do As I Can, Not As I Say: Grounding Language in Robotic Affordances",
      "original": "Do As I Can, Not As I Say: Grounding Language in Robotic Affordances",
      "theme": "语言规划",
      "tags": [
        "Agent"
      ],
      "summary": "语言模型对技能相关性打分，技能价值函数估计可执行性。",
      "source": "https://arxiv.org/abs/2204.01691v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Ahn, Michael, Brohan, Anthony, Brown, Noah",
        "task": "移动机械臂厨房任务",
        "data": "语言与技能价值函数、移动操作平台",
        "base": "语言打分 vs 可执行性联合打分",
        "result": "技能选择和技能执行分别评价",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "K97",
      "date": "2022-04-18",
      "precision": "日",
      "lane": "i",
      "type": "现场使用",
      "org": "Amazon",
      "title": "Robin 用视觉、吸取、扫码和分拣链路处理变化中的包裹",
      "original": "Robin 用视觉、吸取、扫码和分拣链路处理变化中的包裹",
      "theme": "仓储拣选",
      "tags": [
        "实际部署"
      ],
      "summary": "Amazon Science 访谈称机群每日分拣超过百万件；全机群量与单臂自主成功率口径不同。",
      "source": "https://www.amazon.science/latest-news/robin-deals-with-a-world-where-things-are-changing-all-around-it",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "现场使用",
        "fact": "Robin 用视觉、吸取、扫码和分拣链路处理变化中的包裹",
        "limit": "Amazon Science 访谈称机群每日分拣超过百万件；全机群量与单臂自主成功率口径不同。"
      }
    },
    {
      "id": "2205.06175",
      "date": "2022-05-12",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "DeepMind",
      "title": "A Generalist Agent",
      "original": "A Generalist Agent",
      "theme": "跨任务",
      "tags": [
        "VLA"
      ],
      "summary": "用序列模型统一动作和其他模态，检验同一组权重跨任务。",
      "source": "https://arxiv.org/abs/2205.06175v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Reed, Scott, Zolna, Konrad, Parisotto, Emilio",
        "task": "控制、Atari 与语言",
        "data": "离散化多域序列，含机器人与游戏",
        "base": "共享模型在各任务的专用表现",
        "result": "跨任务范围广，机器人可靠性另测",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "2207.05608",
      "date": "2022-07-12",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Google 等",
      "title": "Inner Monologue: Embodied Reasoning through Planning with Language Models",
      "original": "Inner Monologue: Embodied Reasoning through Planning with Language Models",
      "theme": "分层规划",
      "tags": [
        "Agent"
      ],
      "summary": "将成功检测、场景描述等反馈加入语言规划循环。",
      "source": "https://arxiv.org/abs/2207.05608v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Huang, Wenlong, Xia, Fei, Xiao, Ted",
        "task": "长程任务",
        "data": "成功检测、场景描述与环境反馈",
        "base": "规划时有无反馈",
        "result": "闭环重规划；依赖底层技能库",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "2209.05451",
      "date": "2022-09-12",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Shridhar 等",
      "title": "Perceiver-Actor: A Multi-Task Transformer for Robotic Manipulation",
      "original": "Perceiver-Actor: A Multi-Task Transformer for Robotic Manipulation",
      "theme": "空间表示",
      "tags": [
        "Grounding"
      ],
      "summary": "用三维体素表征预测语言条件下的动作。",
      "source": "https://arxiv.org/abs/2209.05451v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Shridhar, Mohit, Manuelli, Lucas, Fox, Dieter",
        "task": "RLBench 模拟操作",
        "data": "RLBench 多任务，三维体素与语言",
        "base": "二维表征及其他行为克隆策略",
        "result": "仿真任务成功与真机展示分别读",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "2209.07753",
      "date": "2022-09-16",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Google 等",
      "title": "Code as Policies: Language Model Programs for Embodied Control",
      "original": "Code as Policies: Language Model Programs for Embodied Control",
      "theme": "程序控制",
      "tags": [
        "控制与规划",
        "Agent"
      ],
      "summary": "生成调用感知和控制 API 的程序。",
      "source": "https://arxiv.org/abs/2209.07753v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Liang, Jacky, Huang, Wenlong, Xia, Fei",
        "task": "桌面操作",
        "data": "自然语言、感知 API 与控制 API",
        "base": "生成程序与固定技能规划",
        "result": "检验组合任务和程序调用；执行由 API 支撑",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "2210.03094",
      "date": "2022-10-06",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "NVIDIA 等",
      "title": "VIMA: General Robot Manipulation with Multimodal Prompts",
      "original": "VIMA: General Robot Manipulation with Multimodal Prompts",
      "theme": "多模态提示",
      "tags": [
        "ICL"
      ],
      "summary": "将文字、图像目标和示范编码成统一任务提示。",
      "source": "https://arxiv.org/abs/2210.03094v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Jiang 等",
        "task": "程序生成的桌面操作",
        "data": "模拟环境，逾 60 万专家轨迹，四层划分",
        "base": "既有通用策略及不同数据量",
        "result": "首版报告最难泛化条件同数据预算下成功率最多达对照的 2.9 倍。",
        "n": null,
        "loc": "首版摘要及四级保留协议"
      }
    },
    {
      "id": "K14",
      "date": "2022-12-13",
      "precision": "日",
      "lane": "i",
      "type": "企业研究",
      "org": "Google／Alphabet",
      "title": "RT-1 多任务操作公开",
      "original": "RT-1 多任务操作公开",
      "theme": "规模训练",
      "tags": [
        "规模训练"
      ],
      "summary": "按预印本日期；示范来自受控的移动操作平台。",
      "source": "https://arxiv.org/abs/2212.06817",
      "feature": null,
      "media": null,
      "image": "rt1",
      "company": {
        "place": "美国",
        "kind": "企业研究",
        "fact": "RT-1 多任务操作公开",
        "limit": "按预印本日期；示范来自受控的移动操作平台。"
      }
    },
    {
      "id": "2212.06817",
      "date": "2022-12-13",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Google Robotics／Everyday Robots",
      "title": "一套策略，数百种指令",
      "original": "RT-1: Robotics Transformer for Real-World Control at Scale",
      "theme": "通用策略",
      "tags": [
        "规模训练"
      ],
      "summary": "多任务真机示范训练离散动作 Transformer。",
      "source": "https://arxiv.org/abs/2212.06817v1",
      "feature": {
        "title": "一套策略，数百种指令",
        "label": "RT-1",
        "lead": "Google 在同一类机器人上采集约 13 万次真机示范，把视觉、语言指令与动作预测放入同一模型。",
        "sub": "固定平台，扩充任务",
        "body": "研究者能在硬件相近时改变训练任务数与数据量，分别测试熟悉任务和未见指令。换了房间、抓手或动力学，又是另一种泛化。",
        "lim": "下一站 RT-2 将网页视觉语言知识带到这套机器人训练路线。",
        "rel": [
          "2307.15818",
          "K14"
        ]
      },
      "media": null,
      "image": "rt1",
      "exp": {
        "authors": "Brohan, Anthony, Brown, Noah, Carbajal, Justice",
        "task": "移动机械臂操作",
        "data": "13 台机器人、约 13 万示范、700 多任务",
        "base": "BC-Z、Gato、数据量与任务数消融",
        "result": "约 3,000 真机评测；已见 97%、未见指令 76%。见实验主表",
        "n": "约 3,000 次评测",
        "loc": "v1 原文实验章节；表图或任务分项见结果列"
      }
    },
    {
      "id": "K23",
      "date": "2023",
      "precision": "年",
      "lane": "i",
      "type": "团队成立",
      "org": "Skild AI",
      "title": "成立，目标是跨本体机器人模型",
      "original": "成立，目标是跨本体机器人模型",
      "theme": "通用策略",
      "tags": [
        "规模训练"
      ],
      "summary": "公司 C 轮公告回溯成立年。",
      "source": "https://www.skild.ai/blogs/series-c",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "团队成立",
        "fact": "成立，目标是跨本体机器人模型",
        "limit": "公司 C 轮公告回溯成立年。"
      }
    },
    {
      "id": "K55",
      "date": "2023-02",
      "precision": "月",
      "lane": "i",
      "type": "团队成立",
      "org": "智元机器人",
      "title": "智元成立，后续建设整机、数采与训练基地",
      "original": "智元成立，后续建设整机、数采与训练基地",
      "theme": "跨本体数据",
      "tags": [
        "规模训练",
        "数采与基础设施"
      ],
      "summary": "企业沿革。",
      "source": "https://www.agibot.com/about",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "团队成立",
        "fact": "智元成立，后续建设整机、数采与训练基地",
        "limit": "企业沿革。"
      }
    },
    {
      "id": "2303.03378",
      "date": "2023-03-06",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Google／TU Berlin 等",
      "title": "PaLM-E: An Embodied Multimodal Language Model",
      "original": "PaLM-E: An Embodied Multimodal Language Model",
      "theme": "多模态",
      "tags": [
        "VLA"
      ],
      "summary": "将连续感知编码输入语言模型，实现具身推理和规划。",
      "source": "https://arxiv.org/abs/2303.03378v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Driess, Danny, Xia, Fei, Sajjadi, Mehdi S. M.",
        "task": "移动操作与桌面任务",
        "data": "机器人感知与视觉语言混合输入",
        "base": "模型规模与跨任务训练",
        "result": "高层推理、规划和视觉问答；动作依赖下游执行",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "2303.04137",
      "date": "2023-03-07",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Columbia／MIT 等",
      "title": "用扩散生成下一段动作",
      "original": "Diffusion Policy: Visuomotor Policy Learning via Action Diffusion",
      "theme": "动作生成",
      "tags": [
        "VLA"
      ],
      "summary": "以条件去噪生成多模态动作序列，滚动执行。",
      "source": "https://arxiv.org/abs/2303.04137v1",
      "feature": {
        "title": "用扩散生成下一段动作",
        "label": "Diffusion Policy",
        "lead": "同一个杯子可以从左边也可以从右边伸手去拿。直接平均两种正确路径，有时反而会撞上障碍。",
        "sub": "一次生成一段动作，再观察",
        "body": "Diffusion Policy 以视觉观测为条件，从噪声中生成动作序列，执行其中一段后重新观察。它回答动作怎样生成；语言怎样进入策略是另一个设计维度。",
        "lim": "同年 9 月，丰田研究院在机器人教学项目中明确说明采用了扩散策略。",
        "rel": [
          "K77",
          "2410.24164"
        ]
      },
      "media": {
        "file": "dp.mp4",
        "name": "杯子操作 · 真机演示",
        "url": "https://diffusion-policy.cs.columbia.edu/videos/highlight_mug.mp4",
        "source": "Diffusion Policy 项目组",
        "note": "真机夹爪翻正杯子，画面标注 4× 加速。片段由团队选取，完整尝试数与接管情况未披露。"
      },
      "image": "dp",
      "exp": {
        "authors": "Chi, Cheng, Xu, Zhenjia, Feng, Siyuan",
        "task": "多种连续操作",
        "data": "单臂及多种连续操作数据",
        "base": "BC-RNN、IBC 等模仿学习基线",
        "result": "按相同任务比较动作分布；并非所有任务使用语言",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "2304.13705",
      "date": "2023-04-23",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Stanford 等",
      "title": "Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware",
      "original": "Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware",
      "theme": "遥操作",
      "tags": [
        "VLA"
      ],
      "summary": "低成本双臂示教配合动作分块学习精细操作。",
      "source": "https://arxiv.org/abs/2304.13705v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Zhao, Tony Z., Kumar, Vikash, Levine, Sergey",
        "task": "双臂穿线、插电池等",
        "data": "ALOHA 低成本双臂示教",
        "base": "ACT 与其他模仿学习方法",
        "result": "精细双臂真机任务；观测序列到动作块",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "K59",
      "date": "2023-05",
      "precision": "月",
      "lane": "i",
      "type": "团队成立",
      "org": "银河通用",
      "title": "在北京创立具身大模型与通用机器人业务",
      "original": "在北京创立具身大模型与通用机器人业务",
      "theme": "通用策略",
      "tags": [
        "规模训练"
      ],
      "summary": "公司自述与上证报报道交叉；具体注册日未取得登记原件。",
      "source": "https://finance.sina.com.cn/wm/2026-03-02/doc-inhppxww8400302.shtml",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "团队成立",
        "fact": "在北京创立具身大模型与通用机器人业务",
        "limit": "公司自述与上证报报道交叉；具体注册日未取得登记原件。"
      }
    },
    {
      "id": "2306.03310",
      "date": "2023-06-05",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "LIBERO 团队",
      "title": "LIBERO: Benchmarking Knowledge Transfer for Lifelong Robot Learning",
      "original": "LIBERO: Benchmarking Knowledge Transfer for Lifelong Robot Learning",
      "theme": "评测",
      "tags": [
        "数采与基础设施",
        "仿真与评测"
      ],
      "summary": "用任务套件检验知识迁移、顺序学习和遗忘。",
      "source": "https://arxiv.org/abs/2306.03310v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Liu, Bo, Zhu, Yifeng, Gao, Chongkai",
        "task": "模拟终身操作学习",
        "data": "模拟物体、空间、目标与长任务套件",
        "base": "独立训练／连续学习算法",
        "result": "跨任务迁移和遗忘以固定协议衡量",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "2307.05973",
      "date": "2023-07-12",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Stanford 等",
      "title": "VoxPoser: Composable 3D Value Maps for Robotic Manipulation with Language Models",
      "original": "VoxPoser: Composable 3D Value Maps for Robotic Manipulation with Language Models",
      "theme": "语言规划",
      "tags": [
        "Grounding"
      ],
      "summary": "从语言构造三维价值图，交给运动规划器求动作。",
      "source": "https://arxiv.org/abs/2307.05973v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Huang, Wenlong, Wang, Chen, Zhang, Ruohan",
        "task": "避障与空间操作",
        "data": "语言、三维感知与现成规划器",
        "base": "语言规划或技能调用基线",
        "result": "价值图约束几何路径，观察执行与重规划",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "K15",
      "date": "2023-07-28",
      "precision": "日",
      "lane": "i",
      "type": "企业研究",
      "org": "Google／Alphabet",
      "title": "公开 RT-2 研究",
      "original": "公开 RT-2 研究",
      "theme": "视觉语言迁移",
      "tags": [
        "VLA"
      ],
      "summary": "日期按 arXiv v1；同平台比较语义泛化。",
      "source": "https://arxiv.org/abs/2307.15818",
      "feature": null,
      "media": null,
      "image": "rt2",
      "company": {
        "place": "美国",
        "kind": "企业研究",
        "fact": "公开 RT-2 研究",
        "limit": "日期按 arXiv v1；同平台比较语义泛化。"
      }
    },
    {
      "id": "2307.15818",
      "date": "2023-07-28",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Google DeepMind",
      "title": "把网页知识带进机器人",
      "original": "RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control",
      "theme": "通用策略",
      "tags": [
        "VLA"
      ],
      "summary": "把动作写成 token，视觉语言预训练和机器人数据共同微调。",
      "source": "https://arxiv.org/abs/2307.15818v1",
      "feature": {
        "title": "把网页知识带进机器人",
        "label": "RT-2",
        "lead": "如果机器人已经能抓取，它能否听懂一个训练时没见过的语义要求？RT-2 把动作编码为 token，与视觉语言数据共同训练。",
        "sub": "语义迁移如何检验",
        "body": "约 6,000 次评测覆盖熟悉与泛化设置。网页知识帮助识别新概念，机器人动作仍需要机器人数据教会。",
        "lim": "它和 Diffusion Policy 在同一年出现，两者改变了系统的不同部分。",
        "rel": [
          "2303.04137",
          "2310.08864"
        ]
      },
      "media": {
        "file": "rt2.mp4",
        "name": "RT-2 · 模型原理动画",
        "url": "https://robotics-transformer2.github.io/videos/rt2simple.mp4",
        "source": "RT-2 项目组",
        "note": "项目组的模型原理动画，示意视觉语言知识与机器人动作的关系；动画时长没有真机节拍含义。"
      },
      "image": "rt2",
      "exp": {
        "authors": "Brohan, Anthony, Brown, Noah, Carbajal, Justice",
        "task": "语义泛化与控制",
        "data": "网页视觉语言数据与机器人轨迹共同微调",
        "base": "RT-1、不同 VLM 与数据配比",
        "result": "约 6,000 次评测；在新物体、场景与指令上对照",
        "n": "约 6,000 次评测",
        "loc": "v1 原文实验章节；表图或任务分项见结果列"
      }
    },
    {
      "id": "2308.12952",
      "date": "2023-08-24",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "UC Berkeley 等",
      "title": "BridgeData V2: A Dataset for Robot Learning at Scale",
      "original": "BridgeData V2: A Dataset for Robot Learning at Scale",
      "theme": "多任务数据",
      "tags": [
        "规模训练",
        "数采与基础设施"
      ],
      "summary": "公开多场景多任务机器人示范，测迁移。",
      "source": "https://arxiv.org/abs/2308.12952v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Walke, Homer, Black, Kevin, Lee, Abraham",
        "task": "桌面操作",
        "data": "WidowX 平台，多环境多任务",
        "base": "混合数据与目标任务训练",
        "result": "约 6 万条轨迹，按环境／目标泛化评测",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "K85",
      "date": "2023-09",
      "precision": "月",
      "lane": "i",
      "type": "团队成立",
      "org": "星海图",
      "title": "创办团队成立机器人公司",
      "original": "创办团队成立机器人公司",
      "theme": "本体与策略",
      "tags": [
        "规模训练"
      ],
      "summary": "公司创业史由融资报道回溯；非工商登记日。",
      "source": "https://www.sohu.com/a/986329298_120321309",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "团队成立",
        "fact": "创办团队成立机器人公司",
        "limit": "公司创业史由融资报道回溯；非工商登记日。"
      }
    },
    {
      "id": "K77",
      "date": "2023-09-19",
      "precision": "日",
      "lane": "i",
      "type": "企业研究",
      "org": "Toyota Research Institute",
      "title": "丰田用扩散策略教机器人",
      "original": "用 Diffusion Policy 教机器人新行为",
      "theme": "动作生成",
      "tags": [
        "VLA"
      ],
      "summary": "公司明确说采用扩散策略，属于可定位的研究采用。",
      "source": "https://www.tri.global/news/toyota-research-institute-unveils-breakthrough-teaching-robots-new-behaviors",
      "feature": {
        "title": "丰田用扩散策略教机器人",
        "label": "研究进入企业",
        "lead": "2023 年 9 月，Toyota Research Institute 在公开材料中明确写出用 Diffusion Policy 教机器人学习新行为。",
        "sub": "一条有署名的采用关系",
        "body": "实验室论文和企业公告在这里可以接上：我们知道哪家机构采用了什么方法，以及它用来开展哪类机器人研究。",
        "lim": "该公告记录的是研究教学。付费交付、客户持续使用和每班人工接管仍需另外寻找。",
        "rel": [
          "2303.04137"
        ]
      },
      "media": {
        "file": null,
        "name": "丰田研究院 · 机器人行为教学",
        "url": "https://www.youtube.com/watch?v=w-CGSQAO5-Q",
        "source": "Toyota Research Institute",
        "note": "研究院发布的剪辑演示，含多项技能；连续运行时间和接管次数未标注。"
      },
      "image": "toyota",
      "company": {
        "place": "日本／美国",
        "kind": "企业研究",
        "fact": "用 Diffusion Policy 教机器人新行为",
        "limit": "公司明确说采用扩散策略，属于可定位的研究采用。"
      }
    },
    {
      "id": "K16",
      "date": "2023-10-03",
      "precision": "日",
      "lane": "i",
      "type": "数据协作",
      "org": "Google／Alphabet",
      "title": "Google DeepMind 公布 Open X-Embodiment 与 RT-X",
      "original": "Google DeepMind 公布 Open X-Embodiment 与 RT-X",
      "theme": "跨本体",
      "tags": [
        "规模训练"
      ],
      "summary": "机构博客早于 10 月 13 日 arXiv 提交；区分两个时间戳。",
      "source": "https://deepmind.google/blog/scaling-up-learning-across-many-different-robot-types/",
      "feature": null,
      "media": null,
      "image": "oxe",
      "company": {
        "place": "美国",
        "kind": "数据协作",
        "fact": "Google DeepMind 公布 Open X-Embodiment 与 RT-X",
        "limit": "机构博客早于 10 月 13 日 arXiv 提交；区分两个时间戳。"
      }
    },
    {
      "id": "2310.08864",
      "date": "2023-10-13",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Open X-Embodiment 合作组",
      "title": "跨实验室共享机器人的经验",
      "original": "Open X-Embodiment: Robotic Learning Datasets and RT-X Models",
      "theme": "跨本体",
      "tags": [
        "规模训练"
      ],
      "summary": "对齐多机器人数据格式，比较共享训练和单本体训练。",
      "source": "https://arxiv.org/abs/2310.08864v1",
      "feature": {
        "title": "跨实验室共享机器人的经验",
        "label": "Open X-Embodiment",
        "lead": "不同实验室开始共享观测、指令和动作。Open X 将多种本体的数据汇合，RT-X 检验这些数据能否帮助具体站点。",
        "sub": "让不同机器能在一起训练",
        "body": "在五个小数据域，RT-1-X 的平均成功率相对提高约 50%。各站点自己的基线决定这个相对数的含义。",
        "lim": "训练数据的动作坐标、控制频率和相机布局，需要逐项对齐；跨本体数据汇集后，这些工程成本更加可见。",
        "rel": [
          "K16",
          "K18"
        ]
      },
      "media": {
        "file": "oxe.mp4",
        "name": "将红椒移到托盘",
        "url": "https://robotics-transformer-x.github.io/video/move_red_pepper_to_tray_cropped_removed.mp4",
        "source": "Open X-Embodiment 合作组",
        "note": "跨本体项目的真机演示；此片段的播放倍率、剪辑与接管记录未披露。"
      },
      "image": "oxe",
      "exp": {
        "authors": "Embodiment Collaboration, O'Neill, Abby, Rehman, Abdul",
        "task": "跨机器人操作",
        "data": "22 种机器人，逾百万条轨迹；多数据集",
        "base": "单数据集策略与 RT-1-X／RT-2-X",
        "result": "图 3 小数据域平均相对提升约 50%；多站点协议有差异",
        "n": null,
        "loc": "v1 原文实验章节；表图或任务分项见结果列"
      }
    },
    {
      "id": "2310.11604",
      "date": "2023-10-17",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Kwon／Di Palo／Johns",
      "title": "Language Models as Zero-Shot Trajectory Generators",
      "original": "Language Models as Zero-Shot Trajectory Generators",
      "theme": "直接动作",
      "tags": [
        "Agent"
      ],
      "summary": "由语言模型生成末端执行器轨迹，外接感知模块。",
      "source": "https://arxiv.org/abs/2310.11604v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Kwon, Teyun, Di Palo, Norman, Johns, Edward",
        "task": "零样本操作",
        "data": "GPT-4 与外部检测、分割；真机末端轨迹",
        "base": "有无轨迹分解、语言与感知接口",
        "result": "在 Astra 之前已验证直接生成轨迹；需额外感知",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "K83",
      "date": "2023-12",
      "precision": "月",
      "lane": "i",
      "type": "团队成立",
      "org": "自变量机器人",
      "title": "王潜在深圳创办团队",
      "original": "王潜在深圳创办团队",
      "theme": "通用策略",
      "tags": [
        "规模训练"
      ],
      "summary": "创业采访的月份；注册日未在此条得到法律文件支持。",
      "source": "https://www.sohu.com/a/950267717_122014422",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "团队成立",
        "fact": "王潜在深圳创办团队",
        "limit": "创业采访的月份；注册日未在此条得到法律文件支持。"
      }
    },
    {
      "id": "K69",
      "date": "2023-12-28",
      "precision": "日",
      "lane": "i",
      "type": "上市定价",
      "org": "优必选",
      "title": "港股全球发售结果，每股 90 港元",
      "original": "港股全球发售结果，每股 90 港元",
      "theme": "公开市场",
      "tags": [
        "实际部署",
        "融资与市场"
      ],
      "summary": "交易所披露毛额 10.1538 亿港元，净额 9.0587 亿港元。",
      "source": "https://www1.hkexnews.hk/listedco/listconews/sehk/2023/1228/2023122801642.pdf",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "上市定价",
        "fact": "港股全球发售结果，每股 90 港元",
        "limit": "交易所披露毛额 10.1538 亿港元，净额 9.0587 亿港元。"
      },
      "finance": {
        "currency": "HKD",
        "round": 1015.38,
        "sum": null,
        "post": null,
        "other": null,
        "note": "IPO 毛额；扣费用净额 905.87 百万"
      }
    },
    {
      "id": "K70",
      "date": "2023-12-29",
      "precision": "日",
      "lane": "i",
      "type": "挂牌交易",
      "org": "优必选",
      "title": "港股 09880 首日交易",
      "original": "港股 09880 首日交易",
      "theme": "公开市场",
      "tags": [
        "实际部署",
        "融资与市场"
      ],
      "summary": "IPO 定价公告的预期交易日与实际首日行情一致。",
      "source": "https://www1.hkexnews.hk/listedco/listconews/sehk/2023/1228/2023122801642.pdf",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "挂牌交易",
        "fact": "港股 09880 首日交易",
        "limit": "IPO 定价公告的预期交易日与实际首日行情一致。"
      }
    },
    {
      "id": "K17",
      "date": "2024",
      "precision": "年",
      "lane": "i",
      "type": "团队成立",
      "org": "Physical Intelligence",
      "title": "团队开始建设跨本体策略与自有数据",
      "original": "团队开始建设跨本体策略与自有数据",
      "theme": "通用策略",
      "tags": [
        "规模训练"
      ],
      "summary": "成立年据访谈；首模文章回溯约八个月研发，法律注册日待证。",
      "source": "https://techcrunch.com/2026/01/30/physical-intelligence-stripe-veteran-lachy-grooms-latest-bet-is-building-silicon-valleys-buzziest-robot-brains/",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "团队成立",
        "fact": "团队开始建设跨本体策略与自有数据",
        "limit": "成立年据访谈；首模文章回溯约八个月研发，法律注册日待证。"
      }
    },
    {
      "id": "K50",
      "date": "2024",
      "precision": "年",
      "lane": "i",
      "type": "团队成立",
      "org": "Mecka AI",
      "title": "设立具身数据采集业务",
      "original": "设立具身数据采集业务",
      "theme": "数据供应",
      "tags": [
        "数采与基础设施"
      ],
      "summary": "据融资报道回溯成立年。",
      "source": "https://techcrunch.com/2026/10/07/robot-data-startup-mecka-ai-nabs-60m-from-sequoia/",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "北美",
        "kind": "团队成立",
        "fact": "设立具身数据采集业务",
        "limit": "据融资报道回溯成立年。"
      }
    },
    {
      "id": "2401.02117",
      "date": "2024-01-04",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Stanford 等",
      "title": "Mobile ALOHA: Learning Bimanual Mobile Manipulation with Low-Cost Whole-Body Teleoperation",
      "original": "Mobile ALOHA: Learning Bimanual Mobile Manipulation with Low-Cost Whole-Body Teleoperation",
      "theme": "遥操作",
      "tags": [
        "数采与基础设施"
      ],
      "summary": "将双臂遥操和底盘结合，引入移动与双手协调。",
      "source": "https://arxiv.org/abs/2401.02117v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Fu, Zipeng, Zhao, Tony Z., Finn, Chelsea",
        "task": "家务与厨房操作",
        "data": "移动底盘与低成本双臂示范",
        "base": "有无桌面示范共同训练",
        "result": "新移动任务真机评测，运动与操作配合",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "2402.10329",
      "date": "2024-02-15",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Stanford／Columbia 等",
      "title": "Universal Manipulation Interface: In-The-Wild Robot Teaching Without In-The-Wild Robots",
      "original": "Universal Manipulation Interface: In-The-Wild Robot Teaching Without In-The-Wild Robots",
      "theme": "可穿戴数采",
      "tags": [
        "数采与基础设施"
      ],
      "summary": "手持夹爪采集人演示，用时空对齐迁移到机器人。",
      "source": "https://arxiv.org/abs/2402.10329v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Chi, Cheng, Xu, Zhenjia, Pan, Chuer",
        "task": "跨场景操作",
        "data": "手持夹爪、鱼眼相机；示范再迁移",
        "base": "延迟补偿、动作表示、硬件接口消融",
        "result": "真机策略验证；持具示范与裸手视频成本不同",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "2403.03954",
      "date": "2024-03-06",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "DP3 团队",
      "title": "3D Diffusion Policy: Generalizable Visuomotor Policy Learning via Simple 3D Representations",
      "original": "3D Diffusion Policy: Generalizable Visuomotor Policy Learning via Simple 3D Representations",
      "theme": "空间表示",
      "tags": [
        "Grounding"
      ],
      "summary": "点云提供三维结构，使用扩散策略生成动作。",
      "source": "https://arxiv.org/abs/2403.03954v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Ze, Yanjie, Zhang, Gu, Zhang, Kangning",
        "task": "灵巧操作",
        "data": "稀疏点云、示范动作；模拟与真机",
        "base": "二维扩散策略等",
        "result": "检查同任务的视觉表示与策略收益",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "2403.12945",
      "date": "2024-03-19",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "DROID 多机构",
      "title": "DROID: A Large-Scale In-The-Wild Robot Manipulation Dataset",
      "original": "DROID: A Large-Scale In-The-Wild Robot Manipulation Dataset",
      "theme": "多任务数据",
      "tags": [
        "数采与基础设施"
      ],
      "summary": "分布式多场地采集相对统一硬件上的示范。",
      "source": "https://arxiv.org/abs/2403.12945v1",
      "feature": null,
      "media": null,
      "image": "droid",
      "exp": {
        "authors": "Khazatsky, Alexander, Pertsch, Karl, Nair, Suraj",
        "task": "桌面泛化",
        "data": "76k 轨迹、564 场景、84 任务，Franka",
        "base": "任务数据训练 vs 多场景预训练",
        "result": "采集分布与测试泛化；数量为数据集规模",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "2403.19578",
      "date": "2024-03-28",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Imperial College London",
      "title": "Keypoint Action Tokens Enable In-Context Imitation Learning in Robotics",
      "original": "Keypoint Action Tokens Enable In-Context Imitation Learning in Robotics",
      "theme": "上下文学习",
      "tags": [
        "ICL"
      ],
      "summary": "把关键点观察与轨迹编码为文本模型可以读取的示范序列。",
      "source": "https://arxiv.org/abs/2403.19578v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Di Palo、Johns",
        "task": "日常真机操作",
        "data": "真机关键点轨迹、冻结 GPT-4 Turbo",
        "base": "少数据区间对照扩散策略",
        "result": "在所试任务，少量示范可支持冻结模型生成动作；依赖关键点表示。",
        "n": null,
        "loc": "首版摘要与真机任务；另见 RSS XX"
      }
    },
    {
      "id": "2405.05941",
      "date": "2024-05-09",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "SIMPLER 团队",
      "title": "Evaluating Real-World Robot Manipulation Policies in Simulation",
      "original": "Evaluating Real-World Robot Manipulation Policies in Simulation",
      "theme": "仿真评测",
      "tags": [
        "数采与基础设施",
        "仿真与评测"
      ],
      "summary": "对比仿真与真机策略排名，校准外观和动作接口。",
      "source": "https://arxiv.org/abs/2405.05941v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Li, Xuanlin, Hsu, Kyle, Gu, Jiayuan",
        "task": "Google Robot 与 WidowX",
        "data": "Google Robot、WidowX 对应仿真与真机",
        "base": "不同策略相对排序；视觉匹配和随机化",
        "result": "比较仿真与真机策略表现的一致性",
        "n": null,
        "loc": "v1 原文实验章节；表图或任务分项见结果列"
      }
    },
    {
      "id": "2405.12213",
      "date": "2024-05-20",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Octo Model Team",
      "title": "Octo: An Open-Source Generalist Robot Policy",
      "original": "Octo: An Open-Source Generalist Robot Policy",
      "theme": "跨本体",
      "tags": [
        "规模训练"
      ],
      "summary": "公开可微调的通用策略，适配新动作空间。",
      "source": "https://arxiv.org/abs/2405.12213v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Octo Model Team, Ghosh, Dibya, Walke, Homer",
        "task": "跨本体迁移",
        "data": "Open X 大规模数据、约 80 万条轨迹",
        "base": "从头训练、预训练再适配",
        "result": "冻结与微调、不同本体；权重可用",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "2406.09246",
      "date": "2024-06-13",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Stanford 等",
      "title": "OpenVLA: An Open-Source Vision-Language-Action Model",
      "original": "OpenVLA: An Open-Source Vision-Language-Action Model",
      "theme": "通用策略",
      "tags": [
        "规模训练"
      ],
      "summary": "开放 VLA 权重与微调流程，检验不同真机任务上的迁移。",
      "source": "https://arxiv.org/abs/2406.09246v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Kim, Moo Jin, Pertsch, Karl, Karamcheti, Siddharth",
        "task": "机械臂操作",
        "data": "约 97 万条机器人示范，7B VLA",
        "base": "RT-2-X 等；全参及高效微调",
        "result": "29 项任务；注意比较组模型、数据与推理成本",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "K37",
      "date": "2024-06-27",
      "precision": "日",
      "lane": "i",
      "type": "商业合同",
      "org": "Agility Robotics",
      "title": "与 GXO 签多年 RaaS 协议，在 SPANX 仓搬箱",
      "original": "与 GXO 签多年 RaaS 协议，在 SPANX 仓搬箱",
      "theme": "客户部署",
      "tags": [
        "实际部署"
      ],
      "summary": "客户与供应商共同公告；单价和最低采购量未列。",
      "source": "https://www.agilityrobotics.com/content/gxo-signs-industry-first-multi-year-agreement-with-agility-robotics",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "商业合同",
        "fact": "与 GXO 签多年 RaaS 协议，在 SPANX 仓搬箱",
        "limit": "客户与供应商共同公告；单价和最低采购量未列。"
      }
    },
    {
      "id": "K24",
      "date": "2024-07-09",
      "precision": "日",
      "lane": "i",
      "type": "融资",
      "org": "Skild AI",
      "title": "宣布 A 轮 3 亿美元",
      "original": "宣布 A 轮 3 亿美元",
      "theme": "通用策略",
      "tags": [
        "规模训练",
        "融资与市场"
      ],
      "summary": "投资事件早于 GEN-0 公开。",
      "source": "https://www.skild.ai/blogs/announcing-our-300m-series-a",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "融资",
        "fact": "宣布 A 轮 3 亿美元",
        "limit": "投资事件早于 GEN-0 公开。"
      },
      "finance": {
        "currency": "USD",
        "round": 300.0,
        "sum": null,
        "post": null,
        "other": null,
        "note": "A 轮宣布"
      }
    },
    {
      "id": "2408.15980",
      "date": "2024-08-28",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "ICRT 团队",
      "title": "In-Context Imitation Learning via Next-Token Prediction",
      "original": "In-Context Imitation Learning via Next-Token Prediction",
      "theme": "上下文学习",
      "tags": [
        "ICL"
      ],
      "summary": "在观测与动作前缀中给出任务示范，冻结参数预测余下动作。",
      "source": "https://arxiv.org/abs/2408.15980v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Fu, Letian, Huang, Huang, Datta, Gaurav",
        "task": "真机示范与新任务",
        "data": "Franka；示范为图像、动作、状态轨迹",
        "base": "多任务策略／不同上下文",
        "result": "无测试时梯度；测试布局可与示范不同",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "K44",
      "date": "2024-09",
      "precision": "月",
      "lane": "i",
      "type": "团队成立",
      "org": "Dyna Robotics",
      "title": "启动机器人模型与客户部署",
      "original": "启动机器人模型与客户部署",
      "theme": "商业现场数据",
      "tags": [
        "数采与基础设施",
        "实际部署"
      ],
      "summary": "据 2025 年 9 月公司一周年表述，精确注册日待证。",
      "source": "https://www.dyna.co/news/series-a",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "团队成立",
        "fact": "启动机器人模型与客户部署",
        "limit": "据 2025 年 9 月公司一周年表述，精确注册日待证。"
      }
    },
    {
      "id": "2410.07864",
      "date": "2024-10-10",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "清华等",
      "title": "RDT-1B: a Diffusion Foundation Model for Bimanual Manipulation",
      "original": "RDT-1B: a Diffusion Foundation Model for Bimanual Manipulation",
      "theme": "跨本体",
      "tags": [
        "规模训练"
      ],
      "summary": "双臂操作扩散基础模型结合多种本体数据。",
      "source": "https://arxiv.org/abs/2410.07864v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Liu, Songming, Wu, Lingxuan, Li, Bangguo",
        "task": "双臂机器人",
        "data": "多源双臂数据；RDT-1B",
        "base": "预训练与下游真机双臂适配",
        "result": "双臂扩散基础模型；按任务和本体看效果",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "2410.18647",
      "date": "2024-10-24",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Data Scaling Laws 团队",
      "title": "Data Scaling Laws in Imitation Learning for Robotic Manipulation",
      "original": "Data Scaling Laws in Imitation Learning for Robotic Manipulation",
      "theme": "数据规模",
      "tags": [
        "规模训练",
        "数采与基础设施"
      ],
      "summary": "改变物体、场景和示范数量，测试未见组合上的模仿学习。",
      "source": "https://arxiv.org/abs/2410.18647v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Lin, Fanqi, Hu, Yingdong, Sheng, Pingyue",
        "task": "真机视觉运动模仿",
        "data": "真实物体、场景与示范的组合采样",
        "base": "分别改变环境数、对象数、每条件示范数",
        "result": "未见物体与场景上两项任务约 90%；见实验与缩放曲线",
        "n": null,
        "loc": "v1 原文实验章节；表图或任务分项见结果列"
      }
    },
    {
      "id": "K18",
      "date": "2024-10-31",
      "precision": "日",
      "lane": "i",
      "type": "模型首发",
      "org": "Physical Intelligence",
      "title": "π₀ 将 VLM 与连续动作流匹配专家结合",
      "original": "π₀ 将 VLM 与连续动作流匹配专家结合",
      "theme": "动作生成",
      "tags": [
        "规模训练",
        "VLA"
      ],
      "summary": "公司首个模型，七种机器人配置；公开数据和自采数据混合。",
      "source": "https://www.pi.website/blog/pi0",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "模型首发",
        "fact": "π₀ 将 VLM 与连续动作流匹配专家结合",
        "limit": "公司首个模型，七种机器人配置；公开数据和自采数据混合。"
      }
    },
    {
      "id": "2410.24090",
      "date": "2024-10-31",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Meta FAIR 等",
      "title": "Sparsh: Self-supervised touch representations for vision-based tactile sensing",
      "original": "Sparsh: Self-supervised touch representations for vision-based tactile sensing",
      "theme": "触觉",
      "tags": [
        "触觉",
        "数采与基础设施"
      ],
      "summary": "汇集跨传感器接触数据，预训练统一触觉编码器。",
      "source": "https://arxiv.org/abs/2410.24090v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Higuera, Carolina, Sharma, Akash, Bodduluri, Chaithanya Krishna",
        "task": "触觉表征迁移",
        "data": "多种视触觉传感器图像与自监督预训练",
        "base": "预训练方法、触觉任务评测",
        "result": "编码器跨任务迁移与全机器人成功率分别解释",
        "n": null,
        "loc": "v1 原文实验章节；表图或任务分项见结果列"
      }
    },
    {
      "id": "2410.24164",
      "date": "2024-10-31",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Physical Intelligence",
      "title": "π₀ 把语言接到连续动作",
      "original": "π₀: A Vision-Language-Action Flow Model for General Robot Control",
      "theme": "动作生成",
      "tags": [
        "规模训练"
      ],
      "summary": "视觉语言骨干接连续动作流匹配专家，多本体预训练后适配。",
      "source": "https://arxiv.org/abs/2410.24164v1",
      "feature": {
        "title": "π₀ 把语言接到连续动作",
        "label": "Physical Intelligence",
        "lead": "一家机器人模型公司把视觉语言骨干与连续动作专家组合起来，用自采与开放数据训练跨本体策略。",
        "sub": "从共享预训练到任务适配",
        "body": "训练使用约一万小时自采数据、七种机器人配置，并混入 Open X。折衣和装箱等长任务常按步骤计分，分数应回到各自协议理解。",
        "lim": "首模发布后数日出现约四亿美元融资报道。公开次序清楚，融资谈判的起点仍未知。",
        "rel": [
          "K18",
          "K19"
        ]
      },
      "media": null,
      "image": null,
      "exp": {
        "authors": "Black, Kevin, Brown, Noah, Driess, Danny",
        "task": "叠衣、清桌与装箱",
        "data": "7 种配置，约万小时自采与开放机器人数据",
        "base": "π₀-small、OpenVLA、Octo，预训练／微调",
        "result": "多项真机任务按阶段得分；不要跨任务转成一次平均成功率",
        "n": null,
        "loc": "v1 原文实验章节；表图或任务分项见结果列"
      }
    },
    {
      "id": "K19",
      "date": "2024-11-04",
      "precision": "日",
      "lane": "i",
      "type": "融资",
      "org": "Physical Intelligence",
      "title": "披露约 4 亿美元一轮融资",
      "original": "披露约 4 亿美元一轮融资",
      "theme": "规模训练",
      "tags": [
        "规模训练",
        "融资与市场"
      ],
      "summary": "Reuters 当日报道，另有后续融资回顾；未取得交割文件。",
      "source": "https://www.reuters.com/technology/artificial-intelligence/robot-ai-startup-physical-intelligence-raises-400-mln-bezos-openai-2024-11-04/",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "融资",
        "fact": "披露约 4 亿美元一轮融资",
        "limit": "Reuters 当日报道，另有后续融资回顾；未取得交割文件。"
      },
      "finance": {
        "currency": "USD",
        "round": 400.0,
        "sum": null,
        "post": null,
        "other": null,
        "note": "单轮，报刊报道"
      }
    },
    {
      "id": "K42",
      "date": "2024-12",
      "precision": "月",
      "lane": "i",
      "type": "团队成立",
      "org": "Genesis AI",
      "title": "联合创办团队开始建设机器人模型",
      "original": "联合创办团队开始建设机器人模型",
      "theme": "仿真与数据",
      "tags": [
        "数采与基础设施",
        "仿真与评测"
      ],
      "summary": "据 2025 年 7 月创始人采访回溯，区别于公开亮相。",
      "source": "https://techcrunch.com/2025/07/01/genesis-ai-launches-with-105m-seed-funding-from-eclipse-khosla-to-build-ai-models-for-robots/",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国／法国",
        "kind": "团队成立",
        "fact": "联合创办团队开始建设机器人模型",
        "limit": "据 2025 年 7 月创始人采访回溯，区别于公开亮相。"
      }
    },
    {
      "id": "K56",
      "date": "2024-12",
      "precision": "月",
      "lane": "i",
      "type": "数据开放",
      "org": "智元机器人",
      "title": "智元开放真机操作数据",
      "original": "AgiBot World 发布百万级真机数据样本",
      "theme": "跨本体数据",
      "tags": [
        "数采与基础设施"
      ],
      "summary": "公司沿革；样本单位与轨迹小时不可直接换算。",
      "source": "https://www.agibot.com/about",
      "feature": {
        "title": "智元开放真机操作数据",
        "label": "AgiBot World",
        "lead": "2024 年 12 月，智元发布 AgiBot World 数据，百万级真机样本为研究者提供了新的预训练来源。",
        "sub": "数据数量与可用程度",
        "body": "比较两个数据集前，要知道一个“样本”代表一条轨迹、一段动作还是一个任务。只有单位及质检口径一致，才能进一步比较成本。",
        "lim": "企业公开数据是采用的起点；能否迁移到别家的本体，要用受控的跨域实验检验。",
        "rel": [
          "2310.08864",
          "K58"
        ]
      },
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "数据开放",
        "fact": "AgiBot World 发布百万级真机数据样本",
        "limit": "公司沿革；样本单位与轨迹小时不可直接换算。"
      }
    },
    {
      "id": "K72",
      "date": "2024-12-20",
      "precision": "日",
      "lane": "i",
      "type": "上市定价",
      "org": "越疆科技",
      "title": "港股全球发售结果，毛额 7.52 亿港元",
      "original": "港股全球发售结果，毛额 7.52 亿港元",
      "theme": "协作机器人",
      "tags": [
        "实际部署",
        "融资与市场"
      ],
      "summary": "净额 6.8142 亿港元；交易所公告。",
      "source": "https://www1.hkexnews.hk/listedco/listconews/sehk/2024/1220/2024122001962.pdf",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "上市定价",
        "fact": "港股全球发售结果，毛额 7.52 亿港元",
        "limit": "净额 6.8142 亿港元；交易所公告。"
      },
      "finance": {
        "currency": "HKD",
        "round": 752.0,
        "sum": null,
        "post": null,
        "other": null,
        "note": "IPO 毛额；扣费用净额 681.42 百万"
      }
    },
    {
      "id": "K73",
      "date": "2024-12-23",
      "precision": "日",
      "lane": "i",
      "type": "挂牌交易",
      "org": "越疆科技",
      "title": "港股 02432 首日交易",
      "original": "港股 02432 首日交易",
      "theme": "公开市场",
      "tags": [
        "实际部署",
        "融资与市场"
      ],
      "summary": "首日买卖与认购价的差异单列于公告。",
      "source": "https://www1.hkexnews.hk/listedco/listconews/sehk/2024/1220/2024122001962.pdf",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "挂牌交易",
        "fact": "港股 02432 首日交易",
        "limit": "首日买卖与认购价的差异单列于公告。"
      }
    },
    {
      "id": "K47",
      "date": "2025-01",
      "precision": "月",
      "lane": "i",
      "type": "团队成立",
      "org": "Config",
      "title": "以遥操作与采集平台服务模型开发者",
      "original": "以遥操作与采集平台服务模型开发者",
      "theme": "数据供应",
      "tags": [
        "数采与基础设施"
      ],
      "summary": "创办月据采访。",
      "source": "https://techcrunch.com/2026/05/11/koreas-biggest-manufacturers-back-config-the-tsmc-of-robot-data/",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "韩国／美国",
        "kind": "团队成立",
        "fact": "以遥操作与采集平台服务模型开发者",
        "limit": "创办月据采访。"
      }
    },
    {
      "id": "2501.09747",
      "date": "2025-01-16",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Physical Intelligence 等",
      "title": "FAST: Efficient Action Tokenization for Vision-Language-Action Models",
      "original": "FAST: Efficient Action Tokenization for Vision-Language-Action Models",
      "theme": "动作表示",
      "tags": [
        "VLA"
      ],
      "summary": "对连续动作块压缩、量化，再供自回归模型预测。",
      "source": "https://arxiv.org/abs/2501.09747v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Pertsch, Karl, Stachowicz, Kyle, Ichter, Brian",
        "task": "高频机器人动作",
        "data": "动作块频域压缩、离散 token",
        "base": "逐维离散化与连续动作模型",
        "result": "训练效率与高频控制分别检验",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "K20",
      "date": "2025-02-04",
      "precision": "日",
      "lane": "i",
      "type": "开放权重",
      "org": "Physical Intelligence",
      "title": "开放 π₀、π₀-FAST 与训练代码",
      "original": "开放 π₀、π₀-FAST 与训练代码",
      "theme": "独立采用",
      "tags": [
        "VLA"
      ],
      "summary": "公司公告，外部部署需另外核对。",
      "source": "https://www.pi.website/blog/openpi",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "开放权重",
        "fact": "开放 π₀、π₀-FAST 与训练代码",
        "limit": "公司公告，外部部署需另外核对。"
      }
    },
    {
      "id": "K33",
      "date": "2025-02-20",
      "precision": "日",
      "lane": "i",
      "type": "模型首发",
      "org": "Figure",
      "title": "Helix 用慢速语义模型调节高速动作策略",
      "original": "Helix 用慢速语义模型调节高速动作策略",
      "theme": "分层控制",
      "tags": [
        "控制与规划",
        "VLA"
      ],
      "summary": "GEN-0 原报告引为已有方案。",
      "source": "https://www.figure.ai/news/helix",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "模型首发",
        "fact": "Helix 用慢速语义模型调节高速动作策略",
        "limit": "GEN-0 原报告引为已有方案。"
      }
    },
    {
      "id": "K40",
      "date": "2025-03-12",
      "precision": "日",
      "lane": "i",
      "type": "模型首发",
      "org": "Google／Alphabet",
      "title": "Gemini Robotics 与 Robotics-ER 发布",
      "original": "Gemini Robotics 与 Robotics-ER 发布",
      "theme": "多模态推理",
      "tags": [
        "规模训练"
      ],
      "summary": "公司公开路线早于 GEN-0。",
      "source": "https://deepmind.google/blog/gemini-robotics-brings-ai-into-the-physical-world/",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "模型首发",
        "fact": "Gemini Robotics 与 Robotics-ER 发布",
        "limit": "公司公开路线早于 GEN-0。"
      }
    },
    {
      "id": "K41",
      "date": "2025-03-18",
      "precision": "日",
      "lane": "i",
      "type": "模型首发",
      "org": "NVIDIA",
      "title": "GTC 发布 GR00T N1、合成数据流程与仿真合作",
      "original": "GTC 发布 GR00T N1、合成数据流程与仿真合作",
      "theme": "通用策略",
      "tags": [
        "规模训练",
        "仿真与评测"
      ],
      "summary": "公告同时涉及 Newton、数据和多家合作机构；集团股价受整场 GTC 影响。",
      "source": "https://nvidianews.nvidia.com/news/nvidia-isaac-gr00t-n1-open-humanoid-robot-foundation-model-simulation-frameworks",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "模型首发",
        "fact": "GTC 发布 GR00T N1、合成数据流程与仿真合作",
        "limit": "公告同时涉及 Newton、数据和多家合作机构；集团股价受整场 GTC 影响。"
      }
    },
    {
      "id": "2503.14734",
      "date": "2025-03-18",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "NVIDIA",
      "title": "GR00T N1: An Open Foundation Model for Generalist Humanoid Robots",
      "original": "GR00T N1: An Open Foundation Model for Generalist Humanoid Robots",
      "theme": "人形基础模型",
      "tags": [
        "VLA"
      ],
      "summary": "上层多模态推理与低层连续动作并行，适配人形本体。",
      "source": "https://arxiv.org/abs/2503.14734v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "NVIDIA, :, Bjorck, Johan",
        "task": "人形操作",
        "data": "混合真机、视频与合成数据；人形本体",
        "base": "不同数据配比、策略模型",
        "result": "面向人形推理与执行，含仿真与真机证据",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "K93",
      "date": "2025-04",
      "precision": "月",
      "lane": "i",
      "type": "模型首发",
      "org": "Dyna Robotics",
      "title": "Dyna-1 在餐巾折叠等限定任务连续运行",
      "original": "Dyna-1 在餐巾折叠等限定任务连续运行",
      "theme": "连续作业的可靠性",
      "tags": [
        "实际部署"
      ],
      "summary": "据公司次年回顾；报告 24 小时以上及 99% 以上，部署到下家客户仍要数周到数月。",
      "source": "https://www.dyna.co/news/robotics-bubble",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "模型首发",
        "fact": "Dyna-1 在餐巾折叠等限定任务连续运行",
        "limit": "据公司次年回顾；报告 24 小时以上及 99% 以上，部署到下家客户仍要数周到数月。"
      }
    },
    {
      "id": "2504.16054",
      "date": "2025-04-22",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Physical Intelligence",
      "title": "π₀.₅: a Vision-Language-Action Model with Open-World Generalization",
      "original": "π₀.₅: a Vision-Language-Action Model with Open-World Generalization",
      "theme": "开放世界",
      "tags": [
        "VLA"
      ],
      "summary": "组合多机器人、网络数据与层次语义监督，在未见家庭测试。",
      "source": "https://arxiv.org/abs/2504.16054v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Intelligence, Physical, Black, Kevin, Brown, Noah",
        "task": "移动整理",
        "data": "多源数据、移动机械臂、未见家庭",
        "base": "不同训练混合与语义层次",
        "result": "跨环境家务；新房间与全新技能须区分",
        "n": null,
        "loc": "v1 原文实验章节；表图或任务分项见结果列"
      }
    },
    {
      "id": "2506.07339",
      "date": "2025-06-09",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Physical Intelligence",
      "title": "Real-Time Execution of Action Chunking Flow Policies",
      "original": "Real-Time Execution of Action Chunking Flow Policies",
      "theme": "低延迟",
      "tags": [
        "VLA"
      ],
      "summary": "推理与前一动作块的执行重叠，约束新旧动作连接。",
      "source": "https://arxiv.org/abs/2506.07339v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Black, Kevin, Galliker, Manuel Y., Levine, Sergey",
        "task": "高延迟闭环控制",
        "data": "动作块策略、注入推理延迟",
        "base": "同步推理／异步动作块",
        "result": "重叠计算与平滑接续；测速度也测任务成功",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "K43",
      "date": "2025-07-01",
      "precision": "日",
      "lane": "i",
      "type": "公开与融资",
      "org": "Genesis AI",
      "title": "出隐身并披露 1.05 亿美元种子轮",
      "original": "出隐身并披露 1.05 亿美元种子轮",
      "theme": "仿真与数据",
      "tags": [
        "数采与基础设施",
        "仿真与评测",
        "融资与市场"
      ],
      "summary": "Eclipse 与 Khosla Ventures 联合领投。",
      "source": "https://techcrunch.com/2025/07/01/genesis-ai-launches-with-105m-seed-funding-from-eclipse-khosla-to-build-ai-models-for-robots/",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国／法国",
        "kind": "公开与融资",
        "fact": "出隐身并披露 1.05 亿美元种子轮",
        "limit": "Eclipse 与 Khosla Ventures 联合领投。"
      },
      "finance": {
        "currency": "USD",
        "round": 105.0,
        "sum": null,
        "post": null,
        "other": null,
        "note": "种子轮披露"
      }
    },
    {
      "id": "2508.07917",
      "date": "2025-08-11",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Ai2 等",
      "title": "MolmoAct: Action Reasoning Models that can Reason in Space",
      "original": "MolmoAct: Action Reasoning Models that can Reason in Space",
      "theme": "空间 grounding",
      "tags": [
        "Grounding"
      ],
      "summary": "以深度感知 token、中间空间轨迹和动作连接感知与执行。",
      "source": "https://arxiv.org/abs/2508.07917v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Lee 等",
        "task": "多场景操作与轨迹生成",
        "data": "逾一万条中间训练机器人轨迹、真机与模拟任务",
        "base": "基础模型与加入中间训练数据",
        "result": "首版报通用表现平均改善 5.5%，仍须按具体任务与评测环境读。",
        "n": null,
        "loc": "首版摘要、空间推理及开源训练集"
      }
    },
    {
      "id": "K45",
      "date": "2025-09-15",
      "precision": "日",
      "lane": "i",
      "type": "融资",
      "org": "Dyna Robotics",
      "title": "A 轮 1.2 亿美元",
      "original": "A 轮 1.2 亿美元",
      "theme": "商业现场数据",
      "tags": [
        "数采与基础设施",
        "实际部署",
        "融资与市场"
      ],
      "summary": "公司原文列 CRV、First Round、Robostrategy 等。",
      "source": "https://www.dyna.co/news/series-a",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "融资",
        "fact": "A 轮 1.2 亿美元",
        "limit": "公司原文列 CRV、First Round、Robostrategy 等。"
      },
      "finance": {
        "currency": "USD",
        "round": 120.0,
        "sum": null,
        "post": null,
        "other": null,
        "note": "A 轮公司披露"
      }
    },
    {
      "id": "K34",
      "date": "2025-09-16",
      "precision": "日",
      "lane": "i",
      "type": "融资承诺",
      "org": "Figure",
      "title": "Figure 的 C 轮与估值",
      "original": "C 轮承诺资本超过 10 亿美元，投后估值 390 亿美元",
      "theme": "整机与模型",
      "tags": [
        "实际部署",
        "融资与市场"
      ],
      "summary": "官方口径 committed capital，不能据此计算实际到账。",
      "source": "https://www.figure.ai/news/series-c",
      "feature": {
        "title": "Figure 的 C 轮与估值",
        "label": "融资披露",
        "lead": "2025 年 9 月，Figure 公布超过十亿美元的 C 轮承诺资本，并给出 390 亿美元投后估值。",
        "sub": "资本先给出一个日期",
        "body": "公告写的是承诺资本。读这笔交易时，应当把本轮金额、是否已经到款、估值与未来用途分列。",
        "lim": "同年 11 月出现工厂运行数据；时间相近，仍不能把整轮融资归给一个客户项目。",
        "rel": [
          "K35",
          "K78"
        ]
      },
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "融资承诺",
        "fact": "C 轮承诺资本超过 10 亿美元，投后估值 390 亿美元",
        "limit": "官方口径 committed capital，不能据此计算实际到账。"
      },
      "finance": {
        "currency": "USD",
        "round": 1000.0,
        "sum": null,
        "post": 39000.0,
        "other": null,
        "note": "单轮为承诺金额下限；投后估值明确"
      }
    },
    {
      "id": "K29",
      "date": "2025-11-04",
      "precision": "日",
      "lane": "i",
      "type": "模型首发",
      "org": "Generalist",
      "title": "GEN-0 公布规模实验与 27 万小时物理交互数据",
      "original": "GEN-0 公布规模实验与 27 万小时物理交互数据",
      "theme": "规模训练",
      "tags": [
        "规模训练",
        "数采与基础设施"
      ],
      "summary": "自采设备与机器人共同采集，成本和供应商名单待证。",
      "source": "https://generalistai.com/blog/gen-0",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "模型首发",
        "fact": "GEN-0 公布规模实验与 27 万小时物理交互数据",
        "limit": "自采设备与机器人共同采集，成本和供应商名单待证。"
      }
    },
    {
      "id": "G00",
      "date": "2025-11-04",
      "precision": "日",
      "lane": "a",
      "type": "团队技术报告",
      "org": "Generalist",
      "title": "机器人基础模型的规模曲线",
      "original": "GEN-0",
      "theme": "规模训练",
      "tags": [
        "规模训练"
      ],
      "summary": "并列预测误差与后训练闭环成功率实验。",
      "source": "https://generalistai.com/blog/gen-0",
      "feature": {
        "title": "机器人基础模型的规模曲线",
        "label": "GEN-0",
        "lead": "Generalist 报告已收集 27 万小时物理交互数据，并将预训练规模、下游动作误差和真机闭环实验放在同一份报告里。",
        "sub": "先看纵轴",
        "body": "图 1 对比预训练算力与动作预测误差；图 3 才是不同任务数据量下的真机成功率。图 4 的幂律拟合对象仍是动作误差。",
        "lim": "大规模数据对一组任务有收益。它在陌生硬件与工序中能否保持同样的关系，需要独立复测。",
        "rel": [
          "2410.18647",
          "K29"
        ]
      },
      "media": null,
      "image": null,
      "exp": {
        "authors": "Generalist Team",
        "task": "工业与灵巧任务",
        "data": "27 万小时；1B、6B、7B 等",
        "base": "预训练量、参数量和任务数据量",
        "result": "图 3 为真机，图 4 幂律拟合动作预测误差；条件见样章。",
        "n": null,
        "loc": "图 1–5、表 1"
      }
    },
    {
      "id": "K52",
      "date": "2025-11-12",
      "precision": "日",
      "lane": "i",
      "type": "模型首发",
      "org": "World Labs",
      "title": "Marble 生成可浏览的空间场景",
      "original": "Marble 生成可浏览的空间场景",
      "theme": "空间世界模型",
      "tags": [
        "世界模型"
      ],
      "summary": "后续有真实场景重建和机器人训练案例。",
      "source": "https://www.worldlabs.ai/blog/marble-world-model",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "模型首发",
        "fact": "Marble 生成可浏览的空间场景",
        "limit": "后续有真实场景重建和机器人训练案例。"
      }
    },
    {
      "id": "K99",
      "date": "2025-11-18",
      "precision": "日",
      "lane": "i",
      "type": "企业研究",
      "org": "Physical Intelligence",
      "title": "π*₀.₆ 通过 RECAP 使用在轨数据与人工遥操作纠错",
      "original": "π*₀.₆ 通过 RECAP 使用在轨数据与人工遥操作纠错",
      "theme": "从部署学习",
      "tags": [
        "RSI"
      ],
      "summary": "以论文首版提交日登记；部分困难任务吞吐超两倍，干预与人工复位仍需计费。",
      "source": "https://arxiv.org/abs/2511.14759v1",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "企业研究",
        "fact": "π*₀.₆ 通过 RECAP 使用在轨数据与人工遥操作纠错",
        "limit": "以论文首版提交日登记；部分困难任务吞吐超两倍，干预与人工复位仍需计费。"
      }
    },
    {
      "id": "2511.14759",
      "date": "2025-11-18",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Physical Intelligence",
      "title": "π*₀.₆: a VLA That Learns From Experience",
      "original": "π*₀.₆: a VLA That Learns From Experience",
      "theme": "从部署学习",
      "tags": [
        "RSI"
      ],
      "summary": "以优势条件化统一示范、自主交互与人类纠错。",
      "source": "https://arxiv.org/abs/2511.14759v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Amin 等",
        "task": "叠衣、装盒、咖啡",
        "data": "真机在轨数据与专家遥操作干预",
        "base": "完整 RECAP 与初始策略及训练配方",
        "result": "部分困难任务吞吐超过两倍，失败率约减半；人工干预参与数据生成。",
        "n": null,
        "loc": "v1 摘要、RECAP 与吞吐测量"
      }
    },
    {
      "id": "K35",
      "date": "2025-11-19",
      "precision": "日",
      "lane": "i",
      "type": "产线回顾",
      "org": "Figure",
      "title": "把钣金件放进夹具，离独立顶班还有多远？",
      "original": "披露 BMW 工厂 F.02 装载钣金部件",
      "theme": "固定工位",
      "tags": [
        "实际部署"
      ],
      "summary": "11 个月项目，超 9 万件、1,250 小时；37 秒装载和每班零接管为目标值。",
      "source": "https://www.figure.ai/news/production-at-bmw",
      "feature": {
        "title": "把钣金件放进夹具，离独立顶班还有多远？",
        "label": "Figure × BMW",
        "lead": "Figure 在美国 BMW 工厂的任务很具体：从容器中取出钣金件，装到定位夹具中，为后续工序做准备。",
        "sub": "分清工作量与目标节拍",
        "body": "供应商披露约 1,250 个运行小时、超过 9 万个部件。37 秒装载与每班零接管是项目目标；运行时是否包含停机、实际接管分钟和周期分布还要分别查。",
        "lim": "2026 年 2 月，BMW 从客户侧确认试点工作量。复购和单元经济性仍需要新材料。",
        "rel": [
          "H04",
          "K78"
        ]
      },
      "media": {
        "file": "bmw.mp4",
        "name": "Figure 02 · 钣金件装载",
        "url": "https://videos.ctfassets.net/qx5k8y1u9drj/2fhO8Txwv7qK3hSxtyANqe/e6b814d2e72dcb12d4d9219b4d672247/BMW_Clip_Wide.mp4",
        "source": "Figure",
        "note": "BMW 工厂，Figure 02 装载钣金件；供应商节选，播放倍率及完整接管日志未披露。"
      },
      "image": "bmw",
      "company": {
        "place": "美国",
        "kind": "产线回顾",
        "fact": "披露 BMW 工厂 F.02 装载钣金部件",
        "limit": "11 个月项目，超 9 万件、1,250 小时；37 秒装载和每班零接管为目标值。"
      }
    },
    {
      "id": "K38",
      "date": "2025-11-20",
      "precision": "日",
      "lane": "i",
      "type": "后续使用",
      "org": "Agility Robotics",
      "title": "报告商业部署累计搬运超过 10 万个周转箱",
      "original": "报告商业部署累计搬运超过 10 万个周转箱",
      "theme": "客户部署",
      "tags": [
        "实际部署"
      ],
      "summary": "供应商后续披露，提供原合同之后的使用信号。",
      "source": "https://www.agilityrobotics.com/content/digit-moves-over-100k-totes",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "后续使用",
        "fact": "报告商业部署累计搬运超过 10 万个周转箱",
        "limit": "供应商后续披露，提供原合同之后的使用信号。"
      }
    },
    {
      "id": "K88",
      "date": "2025-12",
      "precision": "月",
      "lane": "i",
      "type": "融资",
      "org": "银河通用",
      "title": "回顾披露一轮超 3 亿美元融资",
      "original": "回顾披露一轮超 3 亿美元融资",
      "theme": "本体与策略",
      "tags": [
        "规模训练",
        "融资与市场"
      ],
      "summary": "同一篇 2026 年 3 月报道回溯，不把人民币换算值再记一轮。",
      "source": "https://finance.sina.com.cn/wm/2026-03-02/doc-inhppxww8400302.shtml",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "融资",
        "fact": "回顾披露一轮超 3 亿美元融资",
        "limit": "同一篇 2026 年 3 月报道回溯，不把人民币换算值再记一轮。"
      },
      "finance": {
        "currency": "USD",
        "round": 300.0,
        "sum": null,
        "post": null,
        "other": null,
        "note": "单轮超过；本轮报道回溯"
      }
    },
    {
      "id": "K82",
      "date": "2026-01-12",
      "precision": "日",
      "lane": "i",
      "type": "融资",
      "org": "自变量机器人",
      "title": "公布近期完成 10 亿元人民币 A++ 轮",
      "original": "公布近期完成 10 亿元人民币 A++ 轮",
      "theme": "通用策略",
      "tags": [
        "规模训练",
        "融资与市场"
      ],
      "summary": "字节跳动等联合投资；以报道日登记。",
      "source": "https://finance.sina.com.cn/jjxw/2026-01-12/doc-inhfzcpa0123326.shtml",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "融资",
        "fact": "公布近期完成 10 亿元人民币 A++ 轮",
        "limit": "字节跳动等联合投资；以报道日登记。"
      },
      "finance": {
        "currency": "CNY",
        "round": 1000.0,
        "sum": null,
        "post": null,
        "other": null,
        "note": "A++ 轮"
      }
    },
    {
      "id": "K25",
      "date": "2026-01-14",
      "precision": "日",
      "lane": "i",
      "type": "融资",
      "org": "Skild AI",
      "title": "宣布 C 轮 14 亿美元；公告称估值逾 140 亿美元",
      "original": "宣布 C 轮 14 亿美元；公告称估值逾 140 亿美元",
      "theme": "通用策略",
      "tags": [
        "规模训练",
        "融资与市场"
      ],
      "summary": "软银领投；估值原文未注明投前投后。",
      "source": "https://www.skild.ai/blogs/series-c",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "融资",
        "fact": "宣布 C 轮 14 亿美元；公告称估值逾 140 亿美元",
        "limit": "软银领投；估值原文未注明投前投后。"
      },
      "finance": {
        "currency": "USD",
        "round": 1400.0,
        "sum": null,
        "post": null,
        "other": 14000.0,
        "note": "估值超过，投前／投后口径未明确"
      }
    },
    {
      "id": "2601.16163",
      "date": "2026-01-22",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "NVIDIA 等",
      "title": "Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning",
      "original": "Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning",
      "theme": "世界动作模型",
      "tags": [
        "世界模型"
      ],
      "summary": "从视频生成基础模型适配动作、状态与价值预测。",
      "source": "https://arxiv.org/abs/2601.16163v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Kim, Moo Jin, Gao, Yihuai, Lin, Tsung-Yi",
        "task": "操作与规划",
        "data": "视频基础模型、机器人示范和 rollout",
        "base": "从头训练策略、VLA、规划消融",
        "result": "LIBERO 98.5%、RoboCasa 67.1%；另有真机双臂实验",
        "n": null,
        "loc": "v1 原文实验章节；表图或任务分项见结果列"
      }
    },
    {
      "id": "K21",
      "date": "2026-01-30",
      "precision": "日",
      "lane": "i",
      "type": "融资回顾",
      "org": "Physical Intelligence",
      "title": "采访报道累计融资逾 10 亿美元、估值 56 亿美元",
      "original": "采访报道累计融资逾 10 亿美元、估值 56 亿美元",
      "theme": "规模训练",
      "tags": [
        "规模训练",
        "融资与市场"
      ],
      "summary": "报道时点；3 月新一轮谈判单列线索，不纳入到款。",
      "source": "https://techcrunch.com/2026/01/30/physical-intelligence-stripe-veteran-lachy-grooms-latest-bet-is-building-silicon-valleys-buzziest-robot-brains/",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "融资回顾",
        "fact": "采访报道累计融资逾 10 亿美元、估值 56 亿美元",
        "limit": "报道时点；3 月新一轮谈判单列线索，不纳入到款。"
      },
      "finance": {
        "currency": "USD",
        "round": null,
        "sum": 1000.0,
        "post": null,
        "other": 5600.0,
        "note": "累计超过；估值截至报道时，非当日新融资"
      }
    },
    {
      "id": "K86",
      "date": "2026-02-11",
      "precision": "日",
      "lane": "i",
      "type": "融资",
      "org": "星海图",
      "title": "B 轮约 10 亿元人民币，累计近 30 亿元",
      "original": "B 轮约 10 亿元人民币，累计近 30 亿元",
      "theme": "本体与策略",
      "tags": [
        "规模训练",
        "融资与市场"
      ],
      "summary": "甲子光年报道估值为百亿元级。",
      "source": "https://finance.sina.com.cn/roll/2026-02-11/doc-inhmmmmp4792530.shtml",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "融资",
        "fact": "B 轮约 10 亿元人民币，累计近 30 亿元",
        "limit": "甲子光年报道估值为百亿元级。"
      },
      "finance": {
        "currency": "CNY",
        "round": 1000.0,
        "sum": 3000.0,
        "post": 10000.0,
        "other": null,
        "note": "本轮约；累计接近；投后百亿元级，数量级"
      }
    },
    {
      "id": "K66",
      "date": "2026-02-13",
      "precision": "日",
      "lane": "i",
      "type": "模型发布",
      "org": "宇树科技",
      "title": "公开 UnifoLM-X1-0 具身模型",
      "original": "公开 UnifoLM-X1-0 具身模型",
      "theme": "硬件与模型",
      "tags": [
        "实际部署"
      ],
      "summary": "公司沿革；可验证项目发布，商业收入须另证。",
      "source": "https://www.unitree.com/about",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "模型发布",
        "fact": "公开 UnifoLM-X1-0 具身模型",
        "limit": "公司沿革；可验证项目发布，商业收入须另证。"
      }
    },
    {
      "id": "2602.15922",
      "date": "2026-02-17",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "DreamZero 团队",
      "title": "World Action Models are Zero-shot Policies",
      "original": "World Action Models are Zero-shot Policies",
      "theme": "世界动作模型",
      "tags": [
        "世界模型"
      ],
      "summary": "利用视频先验联合生成动作与未来视觉观测。",
      "source": "https://arxiv.org/abs/2602.15922v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Ye, Seonghyeon, Ge, Yunhao, Zheng, Kaiyuan",
        "task": "跨本体操作",
        "data": "机器人动作与视频，14B 视频扩散模型",
        "base": "多种 VLA、不同预训练与适配",
        "result": "作者报在测试任务上真机泛化超 2 倍、闭环 7 Hz；指标和对照见原文",
        "n": null,
        "loc": "v1 原文实验章节；表图或任务分项见结果列"
      }
    },
    {
      "id": "K53",
      "date": "2026-02-18",
      "precision": "日",
      "lane": "i",
      "type": "融资",
      "org": "World Labs",
      "title": "新融资 10 亿美元",
      "original": "新融资 10 亿美元",
      "theme": "空间世界模型",
      "tags": [
        "世界模型",
        "融资与市场"
      ],
      "summary": "公司公告；用途包含空间智能，机器人业务金额未拆分。",
      "source": "https://www.worldlabs.ai/blog/funding-2026",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "融资",
        "fact": "新融资 10 亿美元",
        "limit": "公司公告；用途包含空间智能，机器人业务金额未拆分。"
      },
      "finance": {
        "currency": "USD",
        "round": 1000.0,
        "sum": null,
        "post": null,
        "other": null,
        "note": "新融资"
      }
    },
    {
      "id": "K78",
      "date": "2026-02-27",
      "precision": "日",
      "lane": "i",
      "type": "客户复核",
      "org": "BMW",
      "title": "客户回看工厂里的九万件钣金",
      "original": "回顾美国工厂 Figure 试点，宣布德国试点计划",
      "theme": "客户部署",
      "tags": [
        "实际部署"
      ],
      "summary": "客户确认搬运超 9 万件；不同国家和机器人供应商的合作分别记录。",
      "source": "https://www.press.bmwgroup.com/global/article/detail/T0455864EN/bmw-group-to-deploy-humanoid-robots-in-production-in-germany-for-the-first-time",
      "feature": {
        "title": "客户回看工厂里的九万件钣金",
        "label": "BMW 客户复核",
        "lead": "2026 年 2 月，BMW 回顾美国试点，确认机器人搬运逾 9 万个部件、运行约 1,250 小时，并参与约 3 万辆车的生产。",
        "sub": "一封来自客户的回信",
        "body": "把这份客户材料与三个月前的供应商复盘并读，可以检查作业地点、时间和计量单位是否一致。三万辆指参与相关生产的车辆，分母并不是每台机器人制造的整车数。",
        "lim": "公开结果验证了真实使用。项目毛利、人工替代工时和不同工厂的复制速度仍待披露。",
        "rel": [
          "K35",
          "H04"
        ]
      },
      "media": null,
      "image": "bmw",
      "company": {
        "place": "德国／美国",
        "kind": "客户复核",
        "fact": "回顾美国工厂 Figure 试点，宣布德国试点计划",
        "limit": "客户确认搬运超 9 万件；不同国家和机器人供应商的合作分别记录。"
      }
    },
    {
      "id": "K81",
      "date": "2026-03-02",
      "precision": "日",
      "lane": "i",
      "type": "融资",
      "org": "银河通用",
      "title": "宣布新一轮 25 亿元人民币融资",
      "original": "宣布新一轮 25 亿元人民币融资",
      "theme": "具身模型与整机",
      "tags": [
        "规模训练",
        "融资与市场"
      ],
      "summary": "上证报记者列出国家大基金、中石化等；来源未确认轮名，保留原口径。",
      "source": "https://finance.sina.com.cn/wm/2026-03-02/doc-inhppxww8400302.shtml",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "融资",
        "fact": "宣布新一轮 25 亿元人民币融资",
        "limit": "上证报记者列出国家大基金、中石化等；来源未确认轮名，保留原口径。"
      },
      "finance": {
        "currency": "CNY",
        "round": 2500.0,
        "sum": null,
        "post": null,
        "other": null,
        "note": "本轮，具体轮名留空"
      }
    },
    {
      "id": "K30",
      "date": "2026-04-02",
      "precision": "日",
      "lane": "i",
      "type": "模型首发",
      "org": "Generalist",
      "title": "GEN-1 在选定包装等任务研究可靠性和速度",
      "original": "GEN-1 在选定包装等任务研究可靠性和速度",
      "theme": "专用适配",
      "tags": [
        "规模训练",
        "ICL"
      ],
      "summary": "对比 GEN-0；多任务预训练后仍需任务数据。",
      "source": "https://generalistai.com/blog/gen-1",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "模型首发",
        "fact": "GEN-1 在选定包装等任务研究可靠性和速度",
        "limit": "对比 GEN-0；多任务预训练后仍需任务数据。"
      }
    },
    {
      "id": "K87",
      "date": "2026-04-02",
      "precision": "日",
      "lane": "i",
      "type": "融资",
      "org": "星海图",
      "title": "披露 B+ 轮约 20 亿元人民币，最新估值超 200 亿元",
      "original": "披露 B+ 轮约 20 亿元人民币，最新估值超 200 亿元",
      "theme": "本体与策略",
      "tags": [
        "规模训练",
        "融资与市场"
      ],
      "summary": "媒体转述公司公告，投前投后未明。",
      "source": "https://finance.sina.com.cn/roll/2026-04-02/doc-inhtavkc4453641.shtml",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "融资",
        "fact": "披露 B+ 轮约 20 亿元人民币，最新估值超 200 亿元",
        "limit": "媒体转述公司公告，投前投后未明。"
      },
      "finance": {
        "currency": "CNY",
        "round": 2000.0,
        "sum": null,
        "post": null,
        "other": 20000.0,
        "note": "本轮约；最新估值超过，性质未明"
      }
    },
    {
      "id": "G01",
      "date": "2026-04-02",
      "precision": "日",
      "lane": "a",
      "type": "团队技术报告",
      "org": "Generalist",
      "title": "GEN-1",
      "original": "GEN-1",
      "theme": "可靠性",
      "tags": [
        "规模训练",
        "ICL",
        "实际部署"
      ],
      "summary": "在选定任务把成功率、速度和操作恢复一起评估。",
      "source": "https://generalistai.com/blog/gen-1",
      "feature": null,
      "media": {
        "file": null,
        "name": "GEN-1 · 手机包装",
        "url": "https://generalistai.com/assets/pages/blog/gen-1/assets/generalist-gen1-speed-phone-pack-1x.mp4",
        "source": "Generalist",
        "note": "任务为手机包装；项目文件标记 1×。单条演示的试验总数与接管情况未披露。"
      },
      "image": null,
      "exp": {
        "authors": "Generalist Team",
        "task": "三类包装工作",
        "data": "约 50 万小时预训练，按任务适配",
        "base": "同公司 GEN-0 与任务专用对照",
        "result": "三项选定任务平均约 99%；存在未达到该水平的任务。",
        "n": null,
        "loc": "Reliability、Speed、Limitations"
      }
    },
    {
      "id": "2604.15483",
      "date": "2026-04-16",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Physical Intelligence",
      "title": "未来图像如何改变现在的动作？",
      "original": "π₀.₇: a Steerable Generalist Robotic Foundation Model with Emergent Capabilities",
      "theme": "世界模型",
      "tags": [
        "世界模型"
      ],
      "summary": "轻量世界模型提供视觉子目标，策略根据目标输出动作。",
      "source": "https://arxiv.org/abs/2604.15483v1",
      "feature": {
        "title": "未来图像如何改变现在的动作？",
        "label": "π₀.₇",
        "lead": "给机器人一张任务完成前的视觉子目标，动作策略会怎样改变？π₀.₇ 在同一策略上比较带与不带子目标的表现。",
        "sub": "预测进入控制路径",
        "body": "可生成的视觉子目标帮助表达复杂指代，动作策略以这张图为条件。图 10 的对照让读者看到未来图像究竟在哪一步带来增益。",
        "lim": "视频生成、候选动作规划和视觉子目标提供不同功能；要逐项记录它们如何影响闭环行动。",
        "rel": [
          "1605.07157",
          "2602.15922"
        ]
      },
      "media": null,
      "image": null,
      "exp": {
        "authors": "Intelligence, Physical, Ai, Bo, Amin, Ali",
        "task": "复杂指令与跨本体操作",
        "data": "多本体、人类数据和自主回合，外接视觉子目标模型",
        "base": "图 10 相同策略有无子目标图；另有元数据消融",
        "result": "复杂指代表达上生成子目标带来收益，范围见图 10",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "K48",
      "date": "2026-05-11",
      "precision": "日",
      "lane": "i",
      "type": "融资",
      "org": "Config",
      "title": "种子轮 2,700 万美元，累计 3,500 万美元",
      "original": "种子轮 2,700 万美元，累计 3,500 万美元",
      "theme": "数据供应",
      "tags": [
        "数采与基础设施",
        "融资与市场"
      ],
      "summary": "企业 CVC 参与；报道估值超过 2 亿美元，未标明投后。",
      "source": "https://techcrunch.com/2026/05/11/koreas-biggest-manufacturers-back-config-the-tsmc-of-robot-data/",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "韩国／美国",
        "kind": "融资",
        "fact": "种子轮 2,700 万美元，累计 3,500 万美元",
        "limit": "企业 CVC 参与；报道估值超过 2 亿美元，未标明投后。"
      },
      "finance": {
        "currency": "USD",
        "round": 27.0,
        "sum": 35.0,
        "post": null,
        "other": 200.0,
        "note": "估值超过；未明示投后"
      }
    },
    {
      "id": "K46",
      "date": "2026-05-20",
      "precision": "日",
      "lane": "i",
      "type": "运营复盘",
      "org": "Dyna Robotics",
      "title": "披露商业现场十个月的部署经验",
      "original": "披露商业现场十个月的部署经验",
      "theme": "生产可靠性",
      "tags": [
        "实际部署"
      ],
      "summary": "供应商复盘；独立审计的毛利与续约待证。",
      "source": "https://www.dyna.co/news/robotics-bubble",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "运营复盘",
        "fact": "披露商业现场十个月的部署经验",
        "limit": "供应商复盘；独立审计的毛利与续约待证。"
      }
    },
    {
      "id": "K31",
      "date": "2026-06-04",
      "precision": "日",
      "lane": "i",
      "type": "融资",
      "org": "Generalist",
      "title": "新融资 4 亿美元，累计超过 5 亿美元",
      "original": "新融资 4 亿美元，累计超过 5 亿美元",
      "theme": "数据与算力",
      "tags": [
        "规模训练",
        "数采与基础设施",
        "融资与市场"
      ],
      "summary": "Radical Ventures 领投；多笔投入和研究积累先于本轮。",
      "source": "https://generalistai.com/blog/accelerating-the-next-phase-of-physical-ai",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "融资",
        "fact": "新融资 4 亿美元，累计超过 5 亿美元",
        "limit": "Radical Ventures 领投；多笔投入和研究积累先于本轮。"
      },
      "finance": {
        "currency": "USD",
        "round": 400.0,
        "sum": 500.0,
        "post": null,
        "other": null,
        "note": "累计超过；投资方公告未给估值"
      }
    },
    {
      "id": "K49",
      "date": "2026-06-17",
      "precision": "日",
      "lane": "i",
      "type": "融资回顾",
      "org": "XDOF",
      "title": "披露已筹 7,000 万美元，为模型公司采集数据",
      "original": "披露已筹 7,000 万美元，为模型公司采集数据",
      "theme": "数据供应",
      "tags": [
        "数采与基础设施",
        "融资与市场"
      ],
      "summary": "来源为采访；累计金额单列，客户订单单价待证。",
      "source": "https://techcrunch.com/2026/06/17/collecting-robot-training-data-is-dirty-unglamorous-work-some-ai-labs-are-already-paying-xdof-to-do-it/",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "融资回顾",
        "fact": "披露已筹 7,000 万美元，为模型公司采集数据",
        "limit": "来源为采访；累计金额单列，客户订单单价待证。"
      },
      "finance": {
        "currency": "USD",
        "round": null,
        "sum": 70.0,
        "post": null,
        "other": null,
        "note": "报道累计，轮次不明"
      }
    },
    {
      "id": "K74",
      "date": "2026-07-08",
      "precision": "日",
      "lane": "i",
      "type": "经营公告",
      "org": "越疆科技",
      "title": "披露半年度具身智能业务进展",
      "original": "披露半年度具身智能业务进展",
      "theme": "商业收入",
      "tags": [
        "实际部署",
        "融资与市场"
      ],
      "summary": "交易所 06:19 公告；同月 14 日再披露集团经营数据。",
      "source": "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0708/2026070800061.pdf",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "经营公告",
        "fact": "披露半年度具身智能业务进展",
        "limit": "交易所 06:19 公告；同月 14 日再披露集团经营数据。"
      }
    },
    {
      "id": "K64",
      "date": "2026-07-14",
      "precision": "日",
      "lane": "i",
      "type": "融资",
      "org": "逐际动力",
      "title": "完成近 2 亿美元 Pre-IPO 轮，过去半年累计 4 亿美元",
      "original": "完成近 2 亿美元 Pre-IPO 轮，过去半年累计 4 亿美元",
      "theme": "人形整机",
      "tags": [
        "实际部署",
        "融资与市场"
      ],
      "summary": "半年累计不同于历史累计；保留原币种美元。",
      "source": "https://www.limxdynamics.com/zh/news/BK000063",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "融资",
        "fact": "完成近 2 亿美元 Pre-IPO 轮，过去半年累计 4 亿美元",
        "limit": "半年累计不同于历史累计；保留原币种美元。"
      },
      "finance": {
        "currency": "USD",
        "round": 200.0,
        "sum": null,
        "post": null,
        "other": null,
        "note": "近 2 亿；公司另报过去半年共 4 亿，不能当作历史累计"
      }
    },
    {
      "id": "K61",
      "date": "2026-07-22",
      "precision": "日",
      "lane": "i",
      "type": "企业研究",
      "org": "自变量机器人",
      "title": "HOST 论文 v1，单个人类视频用于机器人技能获取",
      "original": "HOST 论文 v1，单个人类视频用于机器人技能获取",
      "theme": "上下文学习",
      "tags": [
        "ICL"
      ],
      "summary": "公司官网发布日 8 月 3 日，初稿先于公司新闻。",
      "source": "https://arxiv.org/abs/2607.20033",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "企业研究",
        "fact": "HOST 论文 v1，单个人类视频用于机器人技能获取",
        "limit": "公司官网发布日 8 月 3 日，初稿先于公司新闻。"
      }
    },
    {
      "id": "2607.20033",
      "date": "2026-07-22",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "HOST 团队／自变量",
      "title": "HOST:Robots Acquire Manipulation Skills in Seconds from a Single Human Video",
      "original": "HOST:Robots Acquire Manipulation Skills in Seconds from a Single Human Video",
      "theme": "上下文学习",
      "tags": [
        "ICL"
      ],
      "summary": "考察示范或经验如何改变后续动作。",
      "source": "https://arxiv.org/abs/2607.20033v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Chen, Guangyan, Wang, Meiling, Cui, Te",
        "task": "具身学习",
        "data": "单个人类视频与机器人自身观测",
        "base": "零样本策略及每任务 50 个机器人示范微调",
        "result": "v1 报平均 29 秒获得技能，平均成功 62%；含对人视频进度的专门训练",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "K94",
      "date": "2026-07-28",
      "precision": "日",
      "lane": "i",
      "type": "企业研究",
      "org": "World Labs",
      "title": "用真实场景重建仿真环境，再将训练结果带回机器人",
      "original": "用真实场景重建仿真环境，再将训练结果带回机器人",
      "theme": "仿真与世界模型",
      "tags": [
        "世界模型",
        "仿真与评测"
      ],
      "summary": "公司研究项目；推理接口与生成未来动作的模型不同。",
      "source": "https://www.worldlabs.ai/blog/real-to-sim-to-real",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "企业研究",
        "fact": "用真实场景重建仿真环境，再将训练结果带回机器人",
        "limit": "公司研究项目；推理接口与生成未来动作的模型不同。"
      }
    },
    {
      "id": "K84",
      "date": "2026-08-03",
      "precision": "日",
      "lane": "i",
      "type": "融资",
      "org": "帕西尼",
      "title": "报道新获约 10 亿元人民币战略融资、累计 35 亿元",
      "original": "报道新获约 10 亿元人民币战略融资、累计 35 亿元",
      "theme": "触觉与数采",
      "tags": [
        "触觉",
        "数采与基础设施",
        "融资与市场"
      ],
      "summary": "投资媒体披露，金额按该来源；轮次与累计不可相加。",
      "source": "https://finance.sina.com.cn/wm/2026-08-03/doc-inikzkkm6222569.shtml",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "融资",
        "fact": "报道新获约 10 亿元人民币战略融资、累计 35 亿元",
        "limit": "投资媒体披露，金额按该来源；轮次与累计不可相加。"
      },
      "finance": {
        "currency": "CNY",
        "round": 1000.0,
        "sum": 3500.0,
        "post": null,
        "other": null,
        "note": "报道约数；累计截至当期"
      }
    },
    {
      "id": "K26",
      "date": "2026-08-18",
      "precision": "日",
      "lane": "i",
      "type": "模型首发",
      "org": "Skild AI",
      "title": "S1 用示范上下文引导机器人",
      "original": "S1 用示范上下文引导机器人",
      "theme": "上下文学习",
      "tags": [
        "ICL"
      ],
      "summary": "Fig. 4 报累计步骤成功率，和原子任务全程成功率分列。",
      "source": "https://www.skild.ai/blogs/s1",
      "feature": null,
      "media": null,
      "image": "s1",
      "company": {
        "place": "美国",
        "kind": "模型首发",
        "fact": "S1 用示范上下文引导机器人",
        "limit": "Fig. 4 报累计步骤成功率，和原子任务全程成功率分列。"
      }
    },
    {
      "id": "S01",
      "date": "2026-08-18",
      "precision": "日",
      "lane": "a",
      "type": "团队技术报告",
      "org": "Skild AI",
      "title": "S1",
      "original": "S1",
      "theme": "上下文学习",
      "tags": [
        "ICL"
      ],
      "summary": "以示范上下文指定任务并测试数据量效应。",
      "source": "https://www.skild.ai/blogs/s1",
      "feature": null,
      "media": null,
      "image": "s1",
      "exp": {
        "authors": "Skild AI Team",
        "task": "4–8 分钟长任务",
        "data": "示范前缀与语言指令",
        "base": "10 万小时训练下比较任务条件",
        "result": "未见任务 66% 与 9%；累计步骤成功率，见图 4。",
        "n": "累计步骤，非独立整任务尝试",
        "loc": "图 4 及指标定义"
      }
    },
    {
      "id": "K32",
      "date": "2026-08-19",
      "precision": "日",
      "lane": "i",
      "type": "模型首发",
      "org": "Generalist",
      "title": "GEN-1.5 研究单次示范和少步梯度适配",
      "original": "GEN-1.5 研究单次示范和少步梯度适配",
      "theme": "上下文学习",
      "tags": [
        "ICL"
      ],
      "summary": "Fig. 2 对两种适配各报结果；与 GEN-1 的开发有重叠。",
      "source": "https://generalistai.com/blog/gen-1.5",
      "feature": null,
      "media": null,
      "image": "icl",
      "company": {
        "place": "美国",
        "kind": "模型首发",
        "fact": "GEN-1.5 研究单次示范和少步梯度适配",
        "limit": "Fig. 2 对两种适配各报结果；与 GEN-1 的开发有重叠。"
      }
    },
    {
      "id": "G15",
      "date": "2026-08-19",
      "precision": "日",
      "lane": "a",
      "type": "团队技术报告",
      "org": "Generalist",
      "title": "看一次示范，能教会什么？",
      "original": "GEN-1.5",
      "theme": "上下文学习",
      "tags": [
        "ICL"
      ],
      "summary": "在下游给一次示范或进行少量梯度更新。",
      "source": "https://generalistai.com/blog/gen-1.5",
      "feature": {
        "title": "看一次示范，能教会什么？",
        "label": "GEN-1.5",
        "lead": "给冻结的机器人策略一段 3–12 秒的示范，它能在新布局里执行这个任务吗？Generalist 用十项短任务测量现场适配。",
        "sub": "固定权重与少步更新",
        "body": "一次示范、零梯度平均成功率 59%。约 50 次示范、十步更新时为 83%。两组同时改变示范量和更新方式。",
        "lim": "同期的 HOST 与 Skild S1 也比较示范接口。人类视频、机器人轨迹、累计步骤成功率需要分开读。",
        "rel": [
          "2607.20033",
          "S01"
        ]
      },
      "media": null,
      "image": "icl",
      "exp": {
        "authors": "Generalist Team",
        "task": "10 项短程任务",
        "data": "3–12 秒示范；另设每任务 5 分钟数据",
        "base": "冻结权重一次示范 vs 10 步梯度适配",
        "result": "59% 与 83%，两条件同时改变示范量和更新方式。",
        "n": "10 项任务；每项 rollout 分母待核",
        "loc": "图 2，One-Shot Learning"
      }
    },
    {
      "id": "K75",
      "date": "2026-08-24",
      "precision": "日",
      "lane": "i",
      "type": "中期业绩",
      "org": "越疆科技",
      "title": "中报里的具身业务占多少？",
      "original": "披露上半年协作机器人与具身智能业务增长",
      "theme": "商业收入",
      "tags": [
        "实际部署",
        "融资与市场"
      ],
      "summary": "约 4,500 万元人民币的具身智能收入，约占集团收入 15%；按原文近似。",
      "source": "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0824/2026082400904.pdf",
      "feature": {
        "title": "中报里的具身业务占多少？",
        "label": "越疆中期业绩",
        "lead": "越疆披露 2026 年上半年具身智能收入约 4,500 万元人民币，约占集团收入 15%。这一分项让模型热度有了一个财务对照。",
        "sub": "用可交易的首日对齐市场",
        "body": "8 月 24 日收市后发布中报，首个可交易日是 25 日。事件日和第五个交易日的收益方向不同，两组价格都在本页列出。",
        "lim": "集团业绩还包含协作机器人、成本和其他业务。用宽基对照可以检查同期市场变化。",
        "rel": [
          "K74",
          "K71"
        ]
      },
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "中期业绩",
        "fact": "披露上半年协作机器人与具身智能业务增长",
        "limit": "约 4,500 万元人民币的具身智能收入，约占集团收入 15%；按原文近似。"
      }
    },
    {
      "id": "K71",
      "date": "2026-08-28",
      "precision": "日",
      "lane": "i",
      "type": "中期业绩",
      "org": "优必选",
      "title": "全尺寸具身智能人形机器人产品及服务收入 5.903 亿元人民币",
      "original": "全尺寸具身智能人形机器人产品及服务收入 5.903 亿元人民币",
      "theme": "商业收入",
      "tags": [
        "实际部署",
        "融资与市场"
      ],
      "summary": "该细分口径同比增长 1,445.0%；集团录得期内亏损 3.388 亿元。",
      "source": "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0828/2026082801691.pdf",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "中期业绩",
        "fact": "全尺寸具身智能人形机器人产品及服务收入 5.903 亿元人民币",
        "limit": "该细分口径同比增长 1,445.0%；集团录得期内亏损 3.388 亿元。"
      }
    },
    {
      "id": "K62",
      "date": "2026-09-02",
      "precision": "日",
      "lane": "i",
      "type": "产品研究",
      "org": "自变量机器人",
      "title": "TwinDEX 将可穿戴采集端与机器执行端配对",
      "original": "TwinDEX 将可穿戴采集端与机器执行端配对",
      "theme": "数采与触觉",
      "tags": [
        "触觉",
        "数采与基础设施"
      ],
      "summary": "硬件接口对应有助于减少动作重定向误差；成本需另取。",
      "source": "https://www.x2robot.com/about",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "产品研究",
        "fact": "TwinDEX 将可穿戴采集端与机器执行端配对",
        "limit": "硬件接口对应有助于减少动作重定向误差；成本需另取。"
      }
    },
    {
      "id": "K36",
      "date": "2026-09-03",
      "precision": "日",
      "lane": "i",
      "type": "算力协议",
      "org": "Figure",
      "title": "与 Nscale 签署最多 10 万 GPU 的合作",
      "original": "与 Nscale 签署最多 10 万 GPU 的合作",
      "theme": "训练基础设施",
      "tags": [
        "数采与基础设施"
      ],
      "summary": "上限与实际可用规模不同；披露未给完整使用量。",
      "source": "https://www.figure.ai/news/figure-and-nscale-sign-strategic-partnership",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "算力协议",
        "fact": "与 Nscale 签署最多 10 万 GPU 的合作",
        "limit": "上限与实际可用规模不同；披露未给完整使用量。"
      }
    },
    {
      "id": "K92",
      "date": "2026-09-04",
      "precision": "日",
      "lane": "i",
      "type": "真机研究报告",
      "org": "Robocurve",
      "title": "用 GPT-6 Astra 在 YAM 臂上做两项真机任务",
      "original": "用 GPT-6 Astra 在 YAM 臂上做两项真机任务",
      "theme": "直接动作",
      "tags": [
        "Agent"
      ],
      "summary": "继承先前 Claude 的接口；样本量与 RoboDojo 全套不同。",
      "source": "https://openai.robocurve.org/gpt-6-astra/",
      "feature": null,
      "media": null,
      "image": "astra",
      "company": {
        "place": "美国团队／注册地待核",
        "kind": "真机研究报告",
        "fact": "用 GPT-6 Astra 在 YAM 臂上做两项真机任务",
        "limit": "继承先前 Claude 的接口；样本量与 RoboDojo 全套不同。"
      }
    },
    {
      "id": "2609.12541",
      "date": "2026-09-11",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Notre Dame／UCSD 等",
      "title": "Agent as Policy for Robotic Manipulation",
      "original": "Agent as Policy for Robotic Manipulation",
      "theme": "直接动作",
      "tags": [
        "Agent"
      ],
      "summary": "检验前沿模型参与机器人执行的接口与限制。",
      "source": "https://arxiv.org/abs/2609.12541v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Jia, Mengzhao, Lin, Yang, Zhang, Xixin",
        "task": "多种操作",
        "data": "八种真机任务配置；运动、感知与程序 API",
        "base": "既有 agent 系统",
        "result": "其中七种配置成功率至少 80%，复用程序降低重复任务时间",
        "n": null,
        "loc": "v1 原文实验章节；表图或任务分项见结果列"
      }
    },
    {
      "id": "2609.24170",
      "date": "2026-09-21",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "RoboDojo／RoboProbe 等",
      "title": "当通用 agent 直接给出运动目标",
      "original": "An Unexpected Robot Policy: Early Evaluations of GPT-6 Astra on RoboDojo and Beyond",
      "theme": "直接动作",
      "tags": [
        "Agent",
        "ICL"
      ],
      "summary": "冻结语言模型逐步选择运动目标，用统一仿真协议比较。",
      "source": "https://arxiv.org/abs/2609.24170v1",
      "feature": {
        "title": "当通用 agent 直接给出运动目标",
        "label": "Astra 与 RoboDojo",
        "lead": "在 42 个仿真操作任务上，每个任务运行 50 次。研究者还将模型接到真机，观察通用 agent 在运动接口上的表现。",
        "sub": "提前停止如何改变结论",
        "body": "仿真平均成功率 22.48%。真机因硬件安全提前停止；保留的 33 次诊断试验只有 1 次完整成功。任务和取样规则不同，无法用两者相减估计迁移损失。",
        "lim": "2023 年已有语言模型生成轨迹的实验。要读懂变化，先对照各系统给模型的感知与执行工具。",
        "rel": [
          "2310.11604",
          "K92"
        ]
      },
      "media": null,
      "image": "robodojo",
      "exp": {
        "authors": "Zhang, Wenbo, Wang, Kaixuan, Ouyang, Yutao",
        "task": "RoboDojo 操作",
        "data": "42 项模拟任务，3 模型；真机另作诊断",
        "base": "40 个历史榜单策略、其他 LLM",
        "result": "Astra 仿真 2,100 次；附表 11 真机保留 33 次、完整成功 1 次",
        "n": "仿真 2,100 次；真机保留 33 次",
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "K27",
      "date": "2026-09-23",
      "precision": "日",
      "lane": "i",
      "type": "企业研究",
      "org": "Skild AI",
      "title": "在仿真中自我对弈训练足球等动态行为",
      "original": "在仿真中自我对弈训练足球等动态行为",
      "theme": "自改进",
      "tags": [
        "RSI",
        "仿真与评测"
      ],
      "summary": "基础模型上继续 RL；这里的训练场地是仿真。",
      "source": "https://www.skild.ai/blogs/physical-self-play",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "企业研究",
        "fact": "在仿真中自我对弈训练足球等动态行为",
        "limit": "基础模型上继续 RL；这里的训练场地是仿真。"
      }
    },
    {
      "id": "K54",
      "date": "2026-09-28",
      "precision": "日",
      "lane": "i",
      "type": "并购公告",
      "org": "World Labs",
      "title": "宣布加入 AMD",
      "original": "宣布加入 AMD",
      "theme": "空间世界模型",
      "tags": [
        "世界模型",
        "融资与市场"
      ],
      "summary": "公告涉及人才和技术归属；使用公告口径。",
      "source": "https://www.worldlabs.ai/blog/amd-announcement",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "并购公告",
        "fact": "宣布加入 AMD",
        "limit": "公告涉及人才和技术归属；使用公告口径。"
      }
    },
    {
      "id": "K60",
      "date": "2026-09-28",
      "precision": "日",
      "lane": "i",
      "type": "客户场景",
      "org": "银河通用",
      "title": "披露上海老百姓大药房门店的人机协作拣货",
      "original": "披露上海老百姓大药房门店的人机协作拣货",
      "theme": "固定工位",
      "tags": [
        "实际部署"
      ],
      "summary": "公司披露常态化运行；订单、毛利与独立复购待证。",
      "source": "https://mp.weixin.qq.com/s/jFPDTeeajsbifXMe_T8j_A",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "客户场景",
        "fact": "披露上海老百姓大药房门店的人机协作拣货",
        "limit": "公司披露常态化运行；订单、毛利与独立复购待证。"
      }
    },
    {
      "id": "K89",
      "date": "2026-09-29",
      "precision": "日",
      "lane": "i",
      "type": "团队公开记录",
      "org": "Simate",
      "title": "报道列为当季 RoboDojo 榜单参与团队",
      "original": "报道列为当季 RoboDojo 榜单参与团队",
      "theme": "递归自我改进",
      "tags": [
        "RSI"
      ],
      "summary": "媒体称成立约三个月，约落在二季度末；登记日、人数和客户收入未取得原件。",
      "source": "https://news.qq.com/rain/a/20260929A096MD00",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国团队／注册地待核",
        "kind": "团队公开记录",
        "fact": "报道列为当季 RoboDojo 榜单参与团队",
        "limit": "媒体称成立约三个月，约落在二季度末；登记日、人数和客户收入未取得原件。"
      }
    },
    {
      "id": "K90",
      "date": "2026-09-29",
      "precision": "日",
      "lane": "i",
      "type": "项目公开记录",
      "org": "穹彻智能",
      "title": "报道 RoboRSI 用多角色 agent 细化技能与执行程序",
      "original": "报道 RoboRSI 用多角色 agent 细化技能与执行程序",
      "theme": "递归自我改进",
      "tags": [
        "RSI"
      ],
      "summary": "日期为报道日；不计作公司设立。",
      "source": "https://news.qq.com/rain/a/20260929A096MD00",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "项目公开记录",
        "fact": "报道 RoboRSI 用多角色 agent 细化技能与执行程序",
        "limit": "日期为报道日；不计作公司设立。"
      }
    },
    {
      "id": "K91",
      "date": "2026-09-29",
      "precision": "日",
      "lane": "i",
      "type": "项目公开记录",
      "org": "星尘智能",
      "title": "SmoothRL 在异步执行中只用实际执行的动作更新策略",
      "original": "SmoothRL 在异步执行中只用实际执行的动作更新策略",
      "theme": "递归自我改进",
      "tags": [
        "RSI"
      ],
      "summary": "报道区分策略参数更新与生成技能代码。",
      "source": "https://news.qq.com/rain/a/20260929A096MD00",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "项目公开记录",
        "fact": "SmoothRL 在异步执行中只用实际执行的动作更新策略",
        "limit": "报道区分策略参数更新与生成技能代码。"
      }
    },
    {
      "id": "K98",
      "date": "2026-09-29",
      "precision": "日",
      "lane": "i",
      "type": "模型与运营披露",
      "org": "Dyna Robotics",
      "title": "Dyna-2.1 与 Taku 将供料、跨步骤执行等纳入工作流",
      "original": "Dyna-2.1 与 Taku 将供料、跨步骤执行等纳入工作流",
      "theme": "全流程部署",
      "tags": [
        "实际部署"
      ],
      "summary": "公司回溯 Dyna-1 可连续折餐巾 24 小时，但人仍须补货清堆；后续结合人类视频与机群数据训练。",
      "source": "https://www.dyna.co/dyna-2.1",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "模型与运营披露",
        "fact": "Dyna-2.1 与 Taku 将供料、跨步骤执行等纳入工作流",
        "limit": "公司回溯 Dyna-1 可连续折餐巾 24 小时，但人仍须补货清堆；后续结合人类视频与机群数据训练。"
      }
    },
    {
      "id": "2609.38905",
      "date": "2026-09-30",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "EmbodiRSI 团队",
      "title": "失败经验能否留到下一轮？",
      "original": "EmbodiRSI: Recursive Self-Improvement for Data-Efficient Robot Adaptation",
      "theme": "递归自我改进",
      "tags": [
        "RSI"
      ],
      "summary": "追查当代 RSI 实验的反馈来源和更新单元。",
      "source": "https://arxiv.org/abs/2609.38905v1",
      "feature": {
        "title": "失败经验能否留到下一轮？",
        "label": "EmbodiRSI",
        "lead": "一次抓空后立即重试，和把错误收进下一版策略，是两种不同的学习机制。EmbodiRSI 将多轮模拟纠错与真机细化放在一起测试。",
        "sub": "核对每轮继承了什么",
        "body": "三场景、十四个子任务中，两轮模拟更新的成功率从 50.4% 到 83.5%。真机适配还有专门的机器人轨迹和模拟数据预算。",
        "lim": "同期小团队公开项目与公司集中成立是两件要分头核查的事。登记日期与公开日期都要保留。",
        "rel": [
          "2611.06768",
          "K89"
        ]
      },
      "media": null,
      "image": null,
      "exp": {
        "authors": "Lang, Haoran, Lu, Haotao, Sang, Shiyu",
        "task": "具身操作",
        "data": "3 场景、14 子任务，仿真纠错与少量真机轨迹",
        "base": "每子任务 200 真人示范的适配对照",
        "result": "两轮仿真更新 50.4%→83.5%；真机两方案 75.0% 与 83.1%",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "K51",
      "date": "2026-10-07",
      "precision": "日",
      "lane": "i",
      "type": "融资",
      "org": "Mecka AI",
      "title": "宣布 6,000 万美元 B 轮",
      "original": "宣布 6,000 万美元 B 轮",
      "theme": "数据供应",
      "tags": [
        "数采与基础设施",
        "融资与市场"
      ],
      "summary": "Sequoia 领投；未将此前洽谈估值写为交割估值。",
      "source": "https://techcrunch.com/2026/10/07/robot-data-startup-mecka-ai-nabs-60m-from-sequoia/",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "北美",
        "kind": "融资",
        "fact": "宣布 6,000 万美元 B 轮",
        "limit": "Sequoia 领投；未将此前洽谈估值写为交割估值。"
      },
      "finance": {
        "currency": "USD",
        "round": 60.0,
        "sum": null,
        "post": null,
        "other": null,
        "note": "B 轮；不纳入先前洽谈估值"
      }
    },
    {
      "id": "K22",
      "date": "2026-10-13",
      "precision": "日",
      "lane": "i",
      "type": "产品测试",
      "org": "Physical Intelligence",
      "title": "Pi API beta 支持上传数据、微调与托管推理",
      "original": "Pi API beta 支持上传数据、微调与托管推理",
      "theme": "部署与适配",
      "tags": [
        "世界模型"
      ],
      "summary": "可用接口；客户数、留存率与毛利待证。",
      "source": "https://www.pi.website/blog/api-beta",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "产品测试",
        "fact": "Pi API beta 支持上传数据、微调与托管推理",
        "limit": "可用接口；客户数、留存率与毛利待证。"
      }
    },
    {
      "id": "K63",
      "date": "2026-10-13",
      "precision": "日",
      "lane": "i",
      "type": "评测",
      "org": "自变量机器人",
      "title": "X2Real 检验真机与模拟评测对齐",
      "original": "X2Real 检验真机与模拟评测对齐",
      "theme": "仿真评测",
      "tags": [
        "Grounding",
        "数采与基础设施",
        "仿真与评测"
      ],
      "summary": "团队报告相关系数 0.84、44 个分层任务；只在所评策略集内解释。",
      "source": "https://www.x2robot.com/about",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "评测",
        "fact": "X2Real 检验真机与模拟评测对齐",
        "limit": "团队报告相关系数 0.84、44 个分层任务；只在所评策略集内解释。"
      }
    },
    {
      "id": "2610.35604",
      "date": "2026-10-26",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "RoboDoctor 团队",
      "title": "RoboDoctor: Training-Free Recursive Self-Improvement for Robot Policies",
      "original": "RoboDoctor: Training-Free Recursive Self-Improvement for Robot Policies",
      "theme": "递归自我改进",
      "tags": [
        "RSI"
      ],
      "summary": "更新策略外的执行和诊断流程，比较改进前后结果。",
      "source": "https://arxiv.org/abs/2610.35604v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Yu, Heyang, Li, Haomin, Li, Sihang",
        "task": "机器人操作",
        "data": "RoboDojo-Sim 中 54 条任务档案",
        "base": "原策略与训练外辅助",
        "result": "成功率 49.44%；档案样本与统一全量重测口径不同",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "K57",
      "date": "2026-10-29",
      "precision": "日",
      "lane": "i",
      "type": "模型发布",
      "org": "智元机器人",
      "title": "发布 GO-3 Preview 与基准评测结果",
      "original": "发布 GO-3 Preview 与基准评测结果",
      "theme": "评测",
      "tags": [
        "Grounding",
        "仿真与评测"
      ],
      "summary": "公司公布的榜单结果，单独追踪真实部署。",
      "source": "https://www.agibot.com/news/newsroom/post-133",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "模型发布",
        "fact": "发布 GO-3 Preview 与基准评测结果",
        "limit": "公司公布的榜单结果，单独追踪真实部署。"
      }
    },
    {
      "id": "K28",
      "date": "2026-11",
      "precision": "月",
      "lane": "i",
      "type": "基础设施",
      "org": "Skild AI",
      "title": "与 NVIDIA 发布 Steel 仿真求解器",
      "original": "与 NVIDIA 发布 Steel 仿真求解器",
      "theme": "仿真基础设施",
      "tags": [
        "数采与基础设施",
        "仿真与评测"
      ],
      "summary": "20 项任务，各取最佳批大小；相对 PhysX 几何平均吞吐 3.8 倍。",
      "source": "https://www.skild.ai/blogs/steel",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "基础设施",
        "fact": "与 NVIDIA 发布 Steel 仿真求解器",
        "limit": "20 项任务，各取最佳批大小；相对 PhysX 几何平均吞吐 3.8 倍。"
      }
    },
    {
      "id": "K76",
      "date": "2026-11-04",
      "precision": "日",
      "lane": "i",
      "type": "联合研究",
      "org": "众擎机器人／EngineAI",
      "title": "参与 PyRUA-REAL，将交互经验存为可执行技能",
      "original": "参与 PyRUA-REAL，将交互经验存为可执行技能",
      "theme": "递归自我改进",
      "tags": [
        "Agent",
        "RSI"
      ],
      "summary": "论文列 EngineAI 与北京大学、新加坡国立大学；发布日期以论文条目为准。",
      "source": "https://arxiv.org/abs/2611.06768",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "联合研究",
        "fact": "参与 PyRUA-REAL，将交互经验存为可执行技能",
        "limit": "论文列 EngineAI 与北京大学、新加坡国立大学；发布日期以论文条目为准。"
      }
    },
    {
      "id": "2611.06768",
      "date": "2026-11-04",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "北京大学／众擎／NUS",
      "title": "PyRUA-REAL: Robot Exploration and Adaptive Learning through RSI in the Real World",
      "original": "PyRUA-REAL: Robot Exploration and Adaptive Learning through RSI in the Real World",
      "theme": "递归自我改进",
      "tags": [
        "RSI"
      ],
      "summary": "记录真实任务试错后的可复用更新。",
      "source": "https://arxiv.org/abs/2611.06768v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Wang, Qiang, Bi, Jianxin, Jiang, Shulong",
        "task": "真机操作",
        "data": "八个真机任务，保留的经验与程序",
        "base": "在线 agent 与生成的可复用技能",
        "result": "真机平均 91.1%；另测 42 个模拟任务 84.4%",
        "n": null,
        "loc": "v1 原文实验章节；表图或任务分项见结果列"
      }
    },
    {
      "id": "2611.06654",
      "date": "2026-11-04",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "CSU MinosLab 等",
      "title": "Compounding Physical RSI: Turning Execution Failure into Inherited Capability",
      "original": "Compounding Physical RSI: Turning Execution Failure into Inherited Capability",
      "theme": "递归自我改进",
      "tags": [
        "RSI"
      ],
      "summary": "检查执行失败能否产生可供后续任务复用的能力。",
      "source": "https://arxiv.org/abs/2611.06654v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Yang, Yixuan, Chen, Qiang, Shao, Run",
        "task": "操作失败恢复",
        "data": "RoboDojo-Sim 全 42 任务，三随机种子",
        "base": "选择改进候选、继承执行流程",
        "result": "成功率 20.70%；后继版本复用经验，数据来自模拟",
        "n": null,
        "loc": "v1 原文实验章节；表图或任务分项见结果列"
      }
    },
    {
      "id": "K39",
      "date": "2026-11-05",
      "precision": "日",
      "lane": "i",
      "type": "挂牌交易",
      "org": "Agility Robotics",
      "title": "业务合并后以 AGLT 交易",
      "original": "业务合并后以 AGLT 交易",
      "theme": "公开市场",
      "tags": [
        "实际部署",
        "融资与市场"
      ],
      "summary": "公告写毛筹资约 4.65 亿美元；含业务合并相关融资。首日前收属于前身证券。",
      "source": "https://www.agilityrobotics.com/content/agility-becomes-first-u-s-publicly-listed-pure-play-humanoid-robotics-company-begins-trading-today-on-nasdaq-as-aglt",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "挂牌交易",
        "fact": "业务合并后以 AGLT 交易",
        "limit": "公告写毛筹资约 4.65 亿美元；含业务合并相关融资。首日前收属于前身证券。"
      },
      "finance": {
        "currency": "USD",
        "round": 465.0,
        "sum": null,
        "post": null,
        "other": null,
        "note": "近似，业务合并及相关融资毛额"
      }
    },
    {
      "id": "K58",
      "date": "2026-11-06",
      "precision": "日",
      "lane": "i",
      "type": "现场试验披露",
      "org": "智元机器人",
      "title": "六台机器人到便利店上班",
      "original": "上海营业中便利店，六台 G2 运行 24 小时",
      "theme": "客户现场",
      "tags": [
        "实际部署"
      ],
      "summary": "11 月 2–3 日完成合计 1,730 项任务，四台通过考核；公告无净工时替代率。",
      "source": "https://www.agibot.com/news/newsroom/post-134",
      "feature": {
        "title": "六台机器人到便利店上班",
        "label": "智元现场试验",
        "lead": "2026 年 11 月，智元披露六台 G2 在上海营业中的便利店试验 24 小时，合计完成 1,730 项任务。",
        "sub": "把未过考核的机器也算上",
        "body": "四台通过考核。六台是试验分母，1,730 是合计任务数；两者都不能直接换算成替代了多少店员工时。",
        "lim": "从现场演示走向采购，还需给出额外值守、异常恢复、跨门店复制和客户续约数据。",
        "rel": [
          "K56",
          "K60"
        ]
      },
      "media": null,
      "image": "shop",
      "company": {
        "place": "中国",
        "kind": "现场试验披露",
        "fact": "上海营业中便利店，六台 G2 运行 24 小时",
        "limit": "11 月 2–3 日完成合计 1,730 项任务，四台通过考核；公告无净工时替代率。"
      }
    },
    {
      "id": "2611.23961",
      "date": "2026-11-18",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "3DTouch 团队",
      "title": "接触之后，触觉带来多少收益？",
      "original": "3DTouch: A Tactile-aware VLA Model with 3D Geometric Relations for Dexterous Manipulation",
      "theme": "触觉",
      "tags": [
        "触觉",
        "数采与基础设施"
      ],
      "summary": "把触觉与三维几何关系用于灵巧操作。",
      "source": "https://arxiv.org/abs/2611.23961v1",
      "feature": {
        "title": "接触之后，触觉带来多少收益？",
        "label": "3DTouch",
        "lead": "UR7e 与 XHand 在五项真机接触任务中接受评估。研究同时改变触觉输入和几何表示，检验完整系统能否更稳地完成动作。",
        "sub": "拆开传感器与策略的贡献",
        "body": "完整系统比对应 VLA 高 42 个百分点、比最强替代高 20 个百分点。把收益归给单一传感器，需要看同任务的独立消融。",
        "lim": "触觉设备的维护、换皮与停机成本，也是技术进入工厂时需要补上的读数。",
        "rel": [
          "2005.14679",
          "K84"
        ]
      },
      "media": null,
      "image": null,
      "exp": {
        "authors": "Zhang, Xin, Zhang, Shiqi, Cao, Siyuan",
        "task": "灵巧操作",
        "data": "UR7e＋XHand，五项真机接触任务",
        "base": "对应 VLA、最强替代、触觉与几何消融",
        "result": "完整系统分别高 42、20 个百分点；不可全归因于单传感器",
        "n": null,
        "loc": "v1 原文实验章节；表图或任务分项见结果列"
      }
    },
    {
      "id": "2611.26744",
      "date": "2026-11-19",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "FORTH 团队",
      "title": "FORTH: Grounding Tactile VLA Execution via Forward-Only Proxy-Control Pairing",
      "original": "FORTH: Grounding Tactile VLA Execution via Forward-Only Proxy-Control Pairing",
      "theme": "触觉",
      "tags": [
        "触觉",
        "数采与基础设施"
      ],
      "summary": "研究用触觉观测将策略动作落实到接触执行。",
      "source": "https://arxiv.org/abs/2611.26744v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Li, Junde, Yu, Wei-Han, Chu, Xiangyi",
        "task": "接触操作",
        "data": "物理接触外壳测试、另有 LIBERO",
        "base": "力反射控制／不同适配方式",
        "result": "峰值力下降与模拟套件成功率来自不同实验",
        "n": null,
        "loc": "v1 原文实验章节；表图或任务分项见结果列"
      }
    },
    {
      "id": "2611.31535",
      "date": "2026-11-23",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Hi3R-VLA 团队",
      "title": "Hi3R-VLA: Grounding Semantics and Actions in 3D",
      "original": "Hi3R-VLA: Grounding Semantics and Actions in 3D",
      "theme": "空间定位",
      "tags": [
        "Grounding"
      ],
      "summary": "将语义目标和动作显式对齐到三维空间。",
      "source": "https://arxiv.org/abs/2611.31535v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Chen, Shizhe, Pacaud, Paul, Schmid, Cordelia",
        "task": "空间泛化",
        "data": "多种三维操作基准与真机",
        "base": "既有三维与二维策略",
        "result": "报告跨本体和真实操作；检查相机与位姿需求",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "2611.31126",
      "date": "2026-11-23",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "香港科大等",
      "title": "WeaveVLA: 3D Relational Grounding for Vision-Language-Action Models",
      "original": "WeaveVLA: 3D Relational Grounding for Vision-Language-Action Models",
      "theme": "空间定位",
      "tags": [
        "Grounding"
      ],
      "summary": "构建三维关系表征用于语言条件操作。",
      "source": "https://arxiv.org/abs/2611.31126v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Wang, Zien, Pan, Yuhao, Fan, Yunfeng",
        "task": "空间关系与动作",
        "data": "三项真机任务，常规与 OOD 扰动",
        "base": "StarVLA-GR00T、π₀.₅ 两种骨干",
        "result": "真机 OOD 下前者的 33.3%→53.3%；测试任务有限",
        "n": null,
        "loc": "v1 原文实验章节；表图或任务分项见结果列"
      }
    },
    {
      "id": "2611.32206",
      "date": "2026-11-24",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Seeing Is Not Reaching 团队",
      "title": "看对目标，手为何仍伸错地方？",
      "original": "Seeing Is Not Reaching: Instruction Shortcuts Override Visual Grounding in Vision-Language-Action Models",
      "theme": "空间定位",
      "tags": [
        "Grounding"
      ],
      "summary": "改变指令与视觉线索之间的相关性，检验模型是否依赖捷径。",
      "source": "https://arxiv.org/abs/2611.32206v1",
      "feature": {
        "title": "看对目标，手为何仍伸错地方？",
        "label": "空间 grounding",
        "lead": "移动桌面上的目标物体，观察策略眼睛看向哪里、手伸向哪里。位置扰动把“识别正确”和“动作正确”拆开。",
        "sub": "到达率与任务完成率",
        "body": "模拟实验中，到达率从 22.0% 到 52.6%，任务成功从 16.6% 到 40.8%。两个指标的差距说明，到达后还可能在接触与放置阶段失败。",
        "lim": "用真机布局扰动和相机变换重测，才能判断这种改善能否带到客户现场。",
        "rel": [
          "2611.31126",
          "2611.37830"
        ]
      },
      "media": null,
      "image": "reach",
      "exp": {
        "authors": "Zhang, Qing, Li, Xuesong, Yang, Zhaoyuan",
        "task": "有歧义的操作目标",
        "data": "六个 VLA；物体移位扰动",
        "base": "屏蔽视觉或语言通路、PSG",
        "result": "模拟到达率 22.0→52.6%，任务成功 16.6→40.8%",
        "n": null,
        "loc": "v1 原文实验章节；表图或任务分项见结果列"
      }
    },
    {
      "id": "2611.34675",
      "date": "2026-11-25",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "RoboEvo² 团队",
      "title": "RoboEvo²: Recursive Robot Self-Improvement via Harness-Policy Co-Evolution",
      "original": "RoboEvo²: Recursive Robot Self-Improvement via Harness-Policy Co-Evolution",
      "theme": "递归自我改进",
      "tags": [
        "RSI"
      ],
      "summary": "比较单独更新控制策略与联合更新其执行框架。",
      "source": "https://arxiv.org/abs/2611.34675v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Liu, Chenzhi, Lin, Jiehong, Huang, Wei",
        "task": "机器人操作",
        "data": "LIBERO-PRO、RoboTwin C2R、Unitree G1-D",
        "base": "单独策略与混合框架、代际策略",
        "result": "LIBERO-PRO 独立策略从 11.0% 至 84.1%；另有真机测试",
        "n": null,
        "loc": "v1 原文实验章节；表图或任务分项见结果列"
      }
    },
    {
      "id": "2611.37830",
      "date": "2026-11-27",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Metric-VLA 团队",
      "title": "Metric-VLA: Closing the Loop Between 3D Object Pose and Action",
      "original": "Metric-VLA: Closing the Loop Between 3D Object Pose and Action",
      "theme": "空间定位",
      "tags": [
        "Grounding"
      ],
      "summary": "闭环连接三维目标姿态与可执行动作。",
      "source": "https://arxiv.org/abs/2611.37830v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Li, Weihang, Huang, Junwen, Chalabi, Muayad",
        "task": "操作位姿",
        "data": "LIBERO-Pose 和现实 ROP",
        "base": "七个学习基线、π₀.₅",
        "result": "ROP 24.0%→72.7%；比较限定于位姿度量协议",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "2611.36868",
      "date": "2026-11-27",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Gated RSI 团队",
      "title": "Gated Recursive Self-Improvement for Robot Policies: From Self-Practice to Program Adaptation",
      "original": "Gated Recursive Self-Improvement for Robot Policies: From Self-Practice to Program Adaptation",
      "theme": "递归自我改进",
      "tags": [
        "RSI"
      ],
      "summary": "评估从练习到程序适配的更新条件。",
      "source": "https://arxiv.org/abs/2611.36868v1",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Wang, Zeyu, Wang, Xian, Li, Yuxuan",
        "task": "机器人自练习",
        "data": "部署反馈与程序适配",
        "base": "门控更新与仅练习",
        "result": "按论文分项；训练流程与评测环境分别追踪",
        "n": null,
        "loc": "作者摘要和实验结果；日期为 arXiv v1"
      }
    },
    {
      "id": "2611.39251",
      "date": "2026-11-29",
      "precision": "日",
      "lane": "a",
      "type": "论文／综述",
      "org": "Stanford Vision and Learning Lab (SVL)",
      "title": "STRING: A Schema-Thinking Robot Agent That Learns from Embodied Experience in a Multiphysics World",
      "original": "STRING: A Schema-Thinking Robot Agent That Learns from Embodied Experience in a Multiphysics World",
      "theme": "多物理场仿真与物理图式迁移 Agent",
      "tags": [
        "Agent",
        "仿真与评测",
        "控制与规划"
      ],
      "summary": "从单段人类视频出发，在暴露接触力的多物理场仿真（STRING World）中排练并提炼可跨任务迁移的物理图式（Schema），零遥操作完成 10 项可变形与灵巧操作任务。",
      "source": "https://arxiv.org/abs/2611.39251",
      "feature": null,
      "media": null,
      "image": null,
      "exp": {
        "authors": "Huang Huang, Jiajun Wu, Fei-Fei Li",
        "task": "10 项可变形体与灵巧操作（洗牌、打绳结、切面包、捏雪球、叠 T 恤、折纸盒、移液器、折纸飞机、吹风机吹飞纸飞机、系鞋带）",
        "data": "单段人类操作视频（零机器人遥操作）",
        "base": "GPT-6 Astra / Claude Opus 5.5 / Claude Fable 5.1（无图式框架）及 100 条示范微调策略（FACT、T-Rex、π₀.₅）",
        "result": "双臂 YAM + 五指 Sharpa 灵巧手 10 项任务各测 20 次平均成功率 50.0%（裸基线 1.0%–2.5%）；最难四项平均 43.8% 高于 100 条示范微调 FACT（27.5%）与 π₀.₅（0%）",
        "n": 200,
        "loc": "arXiv:2611.39251（2026 年 11 月 29 日）；单回合平均耗时 7.5 分钟"
      }
    },
    {
      "id": "K68",
      "date": "2026-11-30",
      "precision": "日",
      "lane": "i",
      "type": "产品快照",
      "org": "帕西尼",
      "title": "多维触觉传感、DexH 手与配套数据业务",
      "original": "多维触觉传感、DexH 手与配套数据业务",
      "theme": "触觉",
      "tags": [
        "触觉",
        "数采与基础设施"
      ],
      "summary": "公司官网截至检索日的产品组合；此日期用于快照，并非首发。",
      "source": "https://paxini.com/cn/about",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "中国",
        "kind": "产品快照",
        "fact": "多维触觉传感、DexH 手与配套数据业务",
        "limit": "公司官网截至检索日的产品组合；此日期用于快照，并非首发。"
      }
    },
    {
      "id": "K95",
      "date": "2026-11-30",
      "precision": "日",
      "lane": "i",
      "type": "产品快照",
      "org": "GelSight",
      "title": "光学触觉传感与表面计量产品已在公司目录公开",
      "original": "光学触觉传感与表面计量产品已在公司目录公开",
      "theme": "触觉",
      "tags": [
        "触觉",
        "数采与基础设施"
      ],
      "summary": "目录快照；未据此推断触觉机器人客户的采购量。",
      "source": "https://gelsight.com/",
      "feature": null,
      "media": null,
      "image": null,
      "company": {
        "place": "美国",
        "kind": "产品快照",
        "fact": "光学触觉传感与表面计量产品已在公司目录公开",
        "limit": "目录快照；未据此推断触觉机器人客户的采购量。"
      }
    }
  ],
  "links": [
    {
      "p": "H01",
      "c": "K02",
      "kind": "发明与产业应用",
      "why": "Devol 专利思想与 Unimation 产线的可编程回放",
      "limit": "首单的成本及价格只见 IFR 回顾"
    },
    {
      "p": "H03",
      "c": "K35",
      "kind": "同类工程问题",
      "why": "钣金件入夹具说明末端精度与接触约束仍决定周期",
      "limit": "没有 Figure 声明采用此控制器的证据"
    },
    {
      "p": "H05",
      "c": "K35",
      "kind": "同类工程问题",
      "why": "装配对柔顺性、放置容差和节拍敏感",
      "limit": "理论参照"
    },
    {
      "p": "1603.02199",
      "c": "K12",
      "kind": "同团队研究",
      "why": "Google 的多台真机产生反复抓取数据",
      "limit": "不可外推通用家务"
    },
    {
      "p": "1806.10293",
      "c": "K13",
      "kind": "同团队研究",
      "why": "闭环抓取用离策略更新复用失败",
      "limit": "公司收入未披露"
    },
    {
      "p": "2212.06817",
      "c": "K14",
      "kind": "同团队研究",
      "why": "Everyday Robots 本体提供采集与测试平台",
      "limit": "实验站点不等于客户现场"
    },
    {
      "p": "2307.15818",
      "c": "K16",
      "kind": "同团队后续",
      "why": "RT-2-X 在 RT-2 架构上加入跨本体数据",
      "limit": "下载数据的第三方还须适配接口"
    },
    {
      "p": "2310.08864",
      "c": "K18",
      "kind": "明确使用数据",
      "why": "π₀ 原文列开放 OXE 与自采混合数据",
      "limit": "无法单独识别 OXE 对每项任务的贡献"
    },
    {
      "p": "2303.04137",
      "c": "K77",
      "kind": "企业明确采用",
      "why": "TRI 公告直接指明使用 Diffusion Policy 来教新行为",
      "limit": "内部研究采用；非产线验证"
    },
    {
      "p": "2410.24164",
      "c": "K19",
      "kind": "同期融资",
      "why": "首模与融资报道相隔数日",
      "limit": "交易谈判起点和因果未知"
    },
    {
      "p": "G00",
      "c": "K41",
      "kind": "时间次序反证",
      "why": "GR00T N1 在 GEN-0 前公开",
      "limit": "内部立项日未披露"
    },
    {
      "p": "G00",
      "c": "K40",
      "kind": "时间次序反证",
      "why": "Gemini Robotics 早于 GEN-0",
      "limit": "时间可排除由后者触发启动的解释"
    },
    {
      "p": "G00",
      "c": "K29",
      "kind": "同团队并披露消融",
      "why": "不同数采供应方和配方进入表 1",
      "limit": "供应商名称、单位成本未公开"
    },
    {
      "p": "G01",
      "c": "K31",
      "kind": "同公司时间线",
      "why": "后续融资已公布",
      "limit": "不能按单一模型分配资金"
    },
    {
      "p": "G15",
      "c": "K32",
      "kind": "同团队模型",
      "why": "一次示范与少量梯度分别测",
      "limit": "短程真机任务"
    },
    {
      "p": "2607.20033",
      "c": "K61",
      "kind": "同团队与公司发布",
      "why": "HOST 预印本与官网公布时间不同",
      "limit": "人类视频条件和 GEN-1.5 不同"
    },
    {
      "p": "S01",
      "c": "K26",
      "kind": "同团队模型",
      "why": "语言与上下文在同一报告中对照",
      "limit": "分母为累计步骤"
    },
    {
      "p": "2609.24170",
      "c": "K92",
      "kind": "引用与同期对照",
      "why": "论文引用 Robocurve 早期报告；分别测仿真或硬件",
      "limit": "两套真机任务不可合并"
    },
    {
      "p": "2604.15483",
      "c": "K22",
      "kind": "同公司产品线",
      "why": "研究路线与 API 产品先后出现",
      "limit": "API 版本与全部实验配方并非一一对应"
    },
    {
      "p": "2405.05941",
      "c": "K63",
      "kind": "独立解决相同问题",
      "why": "SIMPLER 与 X2Real 都检验排名的 sim-real 一致性",
      "limit": "基准、硬件及统计量不同"
    },
    {
      "p": "2611.23961",
      "c": "K84",
      "kind": "同期赛道",
      "why": "触觉增益来自真机消融；资本投入来自独立公司",
      "limit": "未发现传感器采购或合作关系"
    },
    {
      "p": "2611.06768",
      "c": "K76",
      "kind": "作者机构",
      "why": "论文署名列出众擎、北大、NUS",
      "limit": "并非新公司注册"
    },
    {
      "p": "2611.31126",
      "c": "K63",
      "kind": "同期独立",
      "why": "空间对齐在公司评测与学术策略中都受重视",
      "limit": "不能推出商业采用 WeaveVLA"
    },
    {
      "p": "G01",
      "c": "K58",
      "kind": "落地对照",
      "why": "受控包装成功率与营业门店持续试验各回答不同的问题",
      "limit": "不可跨场景比较成功率"
    },
    {
      "p": "2408.15980",
      "c": "K32",
      "kind": "技术前史",
      "why": "早期真机上下文模仿先于大模型规模展示",
      "limit": "未确认模型权重或代码继承"
    },
    {
      "p": "2610.35604",
      "c": "K89",
      "kind": "同期线索",
      "why": "同期出现执行框架与榜单参与者",
      "limit": "论文数量和法人设立数量分别统计"
    },
    {
      "p": "2511.14759",
      "c": "K99",
      "kind": "同团队、同首版",
      "why": "真机部署经验与遥操作纠正进入后训练。",
      "limit": "公开实验与新客户部署的成本需分别审计。"
    },
    {
      "p": "1806.10293",
      "c": "K97",
      "kind": "同类问题，独立产业对照",
      "why": "仓库包裹分拣提供机群工作量，对照单一技能的学习型抓取。",
      "limit": "没有 Amazon 声明采用 QT-Opt 的材料。"
    },
    {
      "p": "G01",
      "c": "K98",
      "kind": "现场流程反例",
      "why": "折餐巾任务连续运行时，Dyna 仍需人工补货清堆。",
      "limit": "限定任务的成功率不足以估计整班人工替代。"
    }
  ],
  "strong": [
    "同团队与公司发布",
    "客户复核",
    "明确使用数据",
    "同团队并披露消融",
    "企业明确采用",
    "发明与产业应用",
    "同团队、同首版",
    "同团队模型",
    "作者机构"
  ],
  "tags": [
    "控制与规划",
    "规模训练",
    "VLA",
    "世界模型",
    "Agent",
    "ICL",
    "触觉",
    "RSI",
    "Grounding",
    "数采与基础设施",
    "仿真与评测",
    "实际部署",
    "融资与市场"
  ],
  "windows": {
    "K41": {
      "code": "NVDA",
      "benchmark": "标普 500",
      "note": "GTC 盘中主题演讲；同场 AI 芯片、推理与平台消息；未披露 GR00T 收入占比。",
      "prior": "2025-03-17",
      "start": "2025-03-18",
      "company": "https://api.stockanalysis.com/api/symbol/s/NVDA/history?range=5y&period=Daily",
      "index": "https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=us.INX,day,2021-12-01,2026-11-30,1300,qfq",
      "points": [
        {
          "label": "t0",
          "date": "2025-03-18",
          "stock": -3.430101407201891,
          "index": -1.0653519220738983
        },
        {
          "label": "t+4",
          "date": "2025-03-24",
          "stock": 1.5728264384804902,
          "index": 1.6290404431976713
        },
        {
          "label": "t+5",
          "date": "2025-03-25",
          "stock": 0.9704678052173232,
          "index": 1.789037060009302
        }
      ]
    },
    "K74": {
      "code": "2432",
      "benchmark": "恒生指数",
      "note": "06:19 港交所公告；7 月 14 日 22:07 另发经营数据；t+5 包含新消息，t+4 在发布前收盘。",
      "prior": "2026-07-07",
      "start": "2026-07-08",
      "company": "https://api.stockanalysis.com/api/symbol/a/HKG-2432/history?range=5y&period=Daily",
      "index": "https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=hkHSI,day,2021-12-01,2026-11-30,1300,qfq",
      "points": [
        {
          "label": "t0",
          "date": "2026-07-08",
          "stock": -0.990099009900991,
          "index": 2.9900552796561675
        },
        {
          "label": "t+4",
          "date": "2026-07-14",
          "stock": -9.824828636709826,
          "index": 3.591283782662291
        },
        {
          "label": "t+5",
          "date": "2026-07-15",
          "stock": -6.016755521706019,
          "index": 5.039858466375757
        }
      ]
    },
    "K75": {
      "code": "2432",
      "benchmark": "恒生指数",
      "note": "前日 18:00 发布；集团中报包含协作臂和集团成本，具身约占收入 15%。",
      "prior": "2026-08-24",
      "start": "2026-08-25",
      "company": "https://api.stockanalysis.com/api/symbol/a/HKG-2432/history?range=5y&period=Daily",
      "index": "https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=hkHSI,day,2021-12-01,2026-11-30,1300,qfq",
      "points": [
        {
          "label": "t0",
          "date": "2026-08-25",
          "stock": 1.4802631578947345,
          "index": -0.02441478007300102
        },
        {
          "label": "t+4",
          "date": "2026-08-31",
          "stock": -2.2203947368421018,
          "index": 0.19461283762838288
        },
        {
          "label": "t+5",
          "date": "2026-09-01",
          "stock": -5.345394736842113,
          "index": -0.7351866359058823
        }
      ]
    },
    "K71": {
      "code": "9880",
      "benchmark": "恒生指数",
      "note": "8 月 28 日周五 18:45 披露；集团业绩、亏损及多个产品线共同影响。",
      "prior": "2026-08-28",
      "start": "2026-08-31",
      "company": "https://api.stockanalysis.com/api/symbol/a/HKG-9880/history?range=5y&period=Daily",
      "index": "https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=hkHSI,day,2021-12-01,2026-11-30,1300,qfq",
      "points": [
        {
          "label": "t0",
          "date": "2026-08-31",
          "stock": 1.556886227544907,
          "index": -0.06957258589966875
        },
        {
          "label": "t+4",
          "date": "2026-09-04",
          "stock": 2.57485029940121,
          "index": 0.25827845372190517
        },
        {
          "label": "t+5",
          "date": "2026-09-07",
          "stock": 2.4550898203592686,
          "index": -0.6709845967076578
        }
      ]
    },
    "K39": {
      "code": "AGLT",
      "benchmark": "标普 500",
      "note": "合并后新代码首日；前收来自 SPAC，交易结构、赎回和流通量改变。",
      "prior": "2026-11-04",
      "start": "2026-11-05",
      "company": "https://api.stockanalysis.com/api/symbol/s/AGLT/history?range=5y&period=Daily",
      "index": "https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=us.INX,day,2021-12-01,2026-11-30,1300,qfq",
      "points": [
        {
          "label": "t0",
          "date": "2026-11-05",
          "stock": 2.2202486678507993,
          "index": -4.355658102494342
        },
        {
          "label": "t+4",
          "date": "2026-11-11",
          "stock": -18.916518650088797,
          "index": -0.9005517244967232
        },
        {
          "label": "t+5",
          "date": "2026-11-12",
          "stock": -32.682060390763766,
          "index": -1.25145994989998
        }
      ]
    }
  },
  "prices": {
    "NVDA": [
      [
        "2021-12-01",
        31.300979,
        4513.04
      ],
      [
        "2021-12-31",
        29.285608,
        4766.18
      ],
      [
        "2022-01-31",
        24.381605,
        4515.55
      ],
      [
        "2022-02-28",
        24.281036,
        4373.94
      ],
      [
        "2022-03-31",
        27.174298,
        4530.41
      ],
      [
        "2022-04-29",
        18.471073,
        4131.93
      ],
      [
        "2022-05-31",
        18.595561,
        4132.15
      ],
      [
        "2022-06-30",
        15.100134,
        3785.38
      ],
      [
        "2022-07-29",
        18.092469,
        4130.29
      ],
      [
        "2022-08-31",
        15.035386,
        3955.0
      ],
      [
        "2022-09-30",
        12.095455,
        3585.62
      ],
      [
        "2022-10-31",
        13.448583,
        3871.98
      ],
      [
        "2022-11-30",
        16.866607,
        4080.11
      ],
      [
        "2022-12-30",
        14.565302,
        3839.5
      ],
      [
        "2023-01-31",
        19.471897,
        4076.6
      ],
      [
        "2023-02-28",
        23.138637,
        3970.15
      ],
      [
        "2023-03-31",
        27.68914,
        4109.31
      ],
      [
        "2023-04-28",
        27.661229,
        4169.48
      ],
      [
        "2023-05-31",
        37.71433,
        4179.83
      ],
      [
        "2023-06-30",
        42.172562,
        4450.38
      ],
      [
        "2023-07-31",
        46.586016,
        4588.96
      ],
      [
        "2023-08-31",
        49.20398,
        4507.66
      ],
      [
        "2023-09-29",
        43.369472,
        4288.05
      ],
      [
        "2023-10-31",
        40.658569,
        4193.8
      ],
      [
        "2023-11-30",
        46.630732,
        4567.8
      ],
      [
        "2023-12-29",
        49.378877,
        4769.83
      ],
      [
        "2024-01-31",
        61.349182,
        4845.65
      ],
      [
        "2024-02-29",
        78.88336,
        5096.27
      ],
      [
        "2024-03-28",
        90.099092,
        5254.35
      ],
      [
        "2024-04-30",
        86.156334,
        5035.69
      ],
      [
        "2024-05-31",
        109.321282,
        5277.51
      ],
      [
        "2024-06-28",
        123.198856,
        5460.48
      ],
      [
        "2024-07-31",
        116.696861,
        5522.3
      ],
      [
        "2024-08-30",
        119.040371,
        5648.4
      ],
      [
        "2024-09-30",
        121.115015,
        5762.48
      ],
      [
        "2024-10-31",
        132.404721,
        5705.45
      ],
      [
        "2024-11-29",
        137.88003,
        6032.38
      ],
      [
        "2024-12-31",
        133.939855,
        5881.63
      ],
      [
        "2025-01-31",
        119.756932,
        6040.53
      ],
      [
        "2025-02-28",
        124.594286,
        5954.5
      ],
      [
        "2025-03-31",
        108.107352,
        5611.85
      ],
      [
        "2025-04-30",
        108.645994,
        5569.06
      ],
      [
        "2025-05-30",
        134.790059,
        5911.69
      ],
      [
        "2025-06-30",
        157.603498,
        6204.95
      ],
      [
        "2025-07-31",
        177.434864,
        6339.39
      ],
      [
        "2025-08-29",
        173.753891,
        6460.26
      ],
      [
        "2025-09-30",
        186.134053,
        6688.46
      ],
      [
        "2025-10-31",
        202.006026,
        6840.2
      ],
      [
        "2025-11-28",
        176.57695,
        6849.09
      ],
      [
        "2025-12-31",
        186.064605,
        6845.5
      ],
      [
        "2026-01-30",
        190.683796,
        6939.03
      ],
      [
        "2026-02-27",
        176.776339,
        6878.88
      ],
      [
        "2026-03-31",
        174.00227,
        6528.52
      ],
      [
        "2026-04-30",
        199.114868,
        7209.01
      ],
      [
        "2026-05-29",
        210.658482,
        7580.06
      ],
      [
        "2026-06-30",
        199.866356,
        7499.36
      ],
      [
        "2026-07-31",
        200.525618,
        7489.72
      ],
      [
        "2026-08-31",
        220.53323,
        7686.14
      ],
      [
        "2026-09-30",
        228.38,
        7651.54
      ],
      [
        "2026-10-30",
        204.64,
        7580.07
      ],
      [
        "2026-11-27",
        150.49,
        7297.49
      ]
    ],
    "GOOGL": [
      [
        "2021-12-01",
        139.721944,
        4513.04
      ],
      [
        "2021-12-31",
        143.48662,
        4766.18
      ],
      [
        "2022-01-31",
        134.028125,
        4515.55
      ],
      [
        "2022-02-28",
        133.783948,
        4373.94
      ],
      [
        "2022-03-31",
        137.756645,
        4530.41
      ],
      [
        "2022-04-29",
        113.0339,
        4131.93
      ],
      [
        "2022-05-31",
        112.689676,
        4132.15
      ],
      [
        "2022-06-30",
        107.935911,
        3785.38
      ],
      [
        "2022-07-29",
        115.223564,
        4130.29
      ],
      [
        "2022-08-31",
        107.199915,
        3955.0
      ],
      [
        "2022-09-30",
        94.7484,
        3585.62
      ],
      [
        "2022-10-31",
        93.619146,
        3871.98
      ],
      [
        "2022-11-30",
        100.038065,
        4080.11
      ],
      [
        "2022-12-30",
        87.398341,
        3839.5
      ],
      [
        "2023-01-31",
        97.908331,
        4076.6
      ],
      [
        "2023-02-28",
        89.211091,
        3970.15
      ],
      [
        "2023-03-31",
        102.752238,
        4109.31
      ],
      [
        "2023-04-28",
        106.32821,
        4169.48
      ],
      [
        "2023-05-31",
        121.711823,
        4179.83
      ],
      [
        "2023-06-30",
        118.571704,
        4450.38
      ],
      [
        "2023-07-31",
        131.468977,
        4588.96
      ],
      [
        "2023-08-31",
        134.886457,
        4507.66
      ],
      [
        "2023-09-29",
        129.626509,
        4288.05
      ],
      [
        "2023-10-31",
        122.910418,
        4193.8
      ],
      [
        "2023-11-30",
        131.280768,
        4567.8
      ],
      [
        "2023-12-29",
        138.373277,
        4769.83
      ],
      [
        "2024-01-31",
        138.779413,
        4845.65
      ],
      [
        "2024-02-29",
        137.154871,
        5096.27
      ],
      [
        "2024-03-28",
        149.507329,
        5254.35
      ],
      [
        "2024-04-30",
        161.24563,
        5035.69
      ],
      [
        "2024-05-31",
        170.874009,
        5277.51
      ],
      [
        "2024-06-28",
        180.640133,
        5460.48
      ],
      [
        "2024-07-31",
        170.118081,
        5522.3
      ],
      [
        "2024-08-30",
        162.02572,
        5648.4
      ],
      [
        "2024-09-30",
        164.693499,
        5762.48
      ],
      [
        "2024-10-31",
        169.91682,
        5705.45
      ],
      [
        "2024-11-29",
        167.771882,
        6032.38
      ],
      [
        "2024-12-31",
        188.195415,
        5881.63
      ],
      [
        "2025-01-31",
        202.829522,
        6040.53
      ],
      [
        "2025-02-28",
        169.286399,
        5954.5
      ],
      [
        "2025-03-31",
        153.914716,
        5611.85
      ],
      [
        "2025-04-30",
        158.055205,
        5569.06
      ],
      [
        "2025-05-30",
        170.934514,
        5911.69
      ],
      [
        "2025-06-30",
        175.615796,
        6204.95
      ],
      [
        "2025-07-31",
        191.231182,
        6339.39
      ],
      [
        "2025-08-29",
        212.167957,
        6460.26
      ],
      [
        "2025-09-30",
        242.469413,
        6688.46
      ],
      [
        "2025-10-31",
        280.46061,
        6840.2
      ],
      [
        "2025-11-28",
        319.349472,
        6849.09
      ],
      [
        "2025-12-31",
        312.392293,
        6845.5
      ],
      [
        "2026-01-30",
        337.343754,
        6939.03
      ],
      [
        "2026-02-27",
        311.154701,
        6878.88
      ],
      [
        "2026-03-31",
        287.203726,
        6528.52
      ],
      [
        "2026-04-30",
        384.32325,
        7209.01
      ],
      [
        "2026-05-29",
        379.868775,
        7580.06
      ],
      [
        "2026-06-30",
        357.140435,
        7499.36
      ],
      [
        "2026-07-31",
        355.901232,
        7489.72
      ],
      [
        "2026-08-31",
        339.132011,
        7686.14
      ],
      [
        "2026-09-30",
        344.08,
        7651.54
      ],
      [
        "2026-10-30",
        279.84,
        7580.07
      ],
      [
        "2026-11-27",
        274.96,
        7297.49
      ]
    ],
    "AMD": [
      [
        "2025-11-28",
        217.53,
        6849.09
      ],
      [
        "2025-12-31",
        214.16,
        6845.5
      ],
      [
        "2026-01-30",
        236.73,
        6939.03
      ],
      [
        "2026-02-27",
        200.21,
        6878.88
      ],
      [
        "2026-03-31",
        203.43,
        6528.52
      ],
      [
        "2026-04-30",
        354.49,
        7209.01
      ],
      [
        "2026-05-29",
        516.1,
        7580.06
      ],
      [
        "2026-06-30",
        580.91,
        7499.36
      ],
      [
        "2026-07-31",
        476.15,
        7489.72
      ],
      [
        "2026-08-31",
        470.72,
        7686.14
      ],
      [
        "2026-09-30",
        611.76,
        7651.54
      ],
      [
        "2026-10-30",
        504.8,
        7580.07
      ],
      [
        "2026-11-27",
        424.54,
        7297.49
      ]
    ],
    "AGLT": [
      [
        "2026-11-05",
        11.51,
        7353.73
      ],
      [
        "2026-11-27",
        6.65,
        7297.49
      ]
    ],
    "TER": [
      [
        "2025-11-28",
        181.560219,
        6849.09
      ],
      [
        "2025-12-31",
        193.209061,
        6845.5
      ],
      [
        "2026-01-30",
        240.612958,
        6939.03
      ],
      [
        "2026-02-27",
        319.583336,
        6878.88
      ],
      [
        "2026-03-31",
        296.046233,
        6528.52
      ],
      [
        "2026-04-30",
        342.990621,
        7209.01
      ],
      [
        "2026-05-29",
        373.928749,
        7580.06
      ],
      [
        "2026-06-30",
        483.347187,
        7499.36
      ],
      [
        "2026-07-31",
        367.315491,
        7489.72
      ],
      [
        "2026-08-31",
        349.473683,
        7686.14
      ],
      [
        "2026-09-30",
        400.655485,
        7651.54
      ],
      [
        "2026-10-30",
        274.195818,
        7580.07
      ],
      [
        "2026-11-27",
        222.96,
        7297.49
      ]
    ],
    "9880": [
      [
        "2023-12-29",
        90.85,
        17047.39
      ],
      [
        "2024-01-31",
        91.3,
        15485.07
      ],
      [
        "2024-02-29",
        97.7,
        16511.44
      ],
      [
        "2024-03-28",
        226.2,
        16541.42
      ],
      [
        "2024-04-30",
        184.5,
        17763.03
      ],
      [
        "2024-05-31",
        163.9,
        18079.61
      ],
      [
        "2024-06-28",
        153,
        17718.61
      ],
      [
        "2024-07-31",
        109.7,
        17344.6
      ],
      [
        "2024-08-30",
        92.25,
        17989.07
      ],
      [
        "2024-09-30",
        111.3,
        21133.68
      ],
      [
        "2024-10-31",
        93.4,
        20317.33
      ],
      [
        "2024-11-29",
        85.85,
        19423.61
      ],
      [
        "2024-12-31",
        54.95,
        20059.95
      ],
      [
        "2025-01-28",
        71.3,
        20225.11
      ],
      [
        "2025-02-28",
        90.35,
        22941.32
      ],
      [
        "2025-03-31",
        78.6,
        23119.58
      ],
      [
        "2025-04-30",
        87,
        22119.41
      ],
      [
        "2025-05-30",
        83.7,
        23289.77
      ],
      [
        "2025-06-30",
        82.9,
        24072.28
      ],
      [
        "2025-07-31",
        90,
        24773.33
      ],
      [
        "2025-08-29",
        95.7,
        25077.62
      ],
      [
        "2025-09-30",
        154.1,
        26855.56
      ],
      [
        "2025-10-31",
        137.7,
        25906.65
      ],
      [
        "2025-11-28",
        113,
        25858.89
      ],
      [
        "2025-12-31",
        126.3,
        25630.54
      ],
      [
        "2026-01-30",
        139.9,
        27387.11
      ],
      [
        "2026-02-27",
        121.5,
        26630.54
      ],
      [
        "2026-03-31",
        85.4,
        24788.14
      ],
      [
        "2026-04-30",
        106.0,
        25776.53
      ],
      [
        "2026-05-29",
        102.2,
        25182.39
      ],
      [
        "2026-06-30",
        102.8,
        22881.02
      ],
      [
        "2026-07-31",
        81.55,
        25884.43
      ],
      [
        "2026-08-31",
        84.8,
        25566.99
      ],
      [
        "2026-09-30",
        74.35,
        24613.27
      ],
      [
        "2026-10-30",
        63.45,
        23294.42
      ],
      [
        "2026-11-27",
        59.35,
        22694.77
      ]
    ],
    "2432": [
      [
        "2025-11-28",
        40.08,
        25858.89
      ],
      [
        "2025-12-31",
        37.88,
        25630.54
      ],
      [
        "2026-01-30",
        36.4,
        27387.11
      ],
      [
        "2026-02-27",
        38.74,
        26630.54
      ],
      [
        "2026-03-31",
        32.52,
        24788.14
      ],
      [
        "2026-04-30",
        31.8,
        25776.53
      ],
      [
        "2026-05-29",
        31.04,
        25182.39
      ],
      [
        "2026-06-30",
        26.14,
        22881.02
      ],
      [
        "2026-07-31",
        24.58,
        25884.43
      ],
      [
        "2026-08-31",
        23.78,
        25566.99
      ],
      [
        "2026-09-30",
        21.46,
        24613.27
      ],
      [
        "2026-10-30",
        16.99,
        23294.42
      ],
      [
        "2026-11-27",
        14.82,
        22694.77
      ]
    ]
  },
  "images": {
    "patent": [
      "Programmed Article Transfer，专利附图。",
      "美国专利 US2988237A",
      "https://patents.google.com/patent/US2988237A/en"
    ],
    "prototype": [
      "1959 年的 Unimate 原型机。",
      "IFR 工业机器人历史档案",
      "https://ifr.org/robot-history"
    ],
    "unimate": [
      "Unimate 在通用汽车 Trenton 工厂的早期安装。",
      "IFR 工业机器人历史档案",
      "https://ifr.org/robot-history"
    ],
    "welding": [
      "Lordstown 的汽车车身焊装线，1969 年。",
      "IFR 工业机器人历史档案",
      "https://ifr.org/robot-history"
    ],
    "asea": [
      "ASEA IRB 6 电动机械臂。",
      "IFR 工业机器人历史档案",
      "https://ifr.org/robot-history"
    ],
    "qt": [
      "QT-Opt 的数据采集设备；图取自论文后续版本。",
      "QT-Opt 研究团队",
      "https://arxiv.org/html/1806.10293"
    ],
    "rt1": [
      "RT-1 的多任务训练与评测。",
      "RT-1 项目组",
      "https://robotics-transformer1.github.io/"
    ],
    "rt2": [
      "RT-2 的视觉语言动作实验。",
      "RT-2 项目组",
      "https://robotics-transformer2.github.io/"
    ],
    "dp": [
      "扩散策略操作杯子的演示截帧。",
      "Diffusion Policy 项目组",
      "https://diffusion-policy.cs.columbia.edu/"
    ],
    "oxe": [
      "Open X 项目真机演示截帧：机械臂将红椒移到托盘。",
      "Open X-Embodiment 合作组",
      "https://robotics-transformer-x.github.io/"
    ],
    "droid": [
      "DROID 的机器人、相机与采集系统。",
      "DROID 合作组",
      "https://droid-dataset.github.io/"
    ],
    "toyota": [
      "TRI 机器人行为教学研究现场，2023 年 9 月。",
      "Toyota Research Institute",
      "https://www.tri.global/news/toyota-research-institute-unveils-breakthrough-teaching-robots-new-behaviors"
    ],
    "bmw": [
      "Figure 02 在 BMW 工厂试点。图源为供应商发布。",
      "Figure",
      "https://www.figure.ai/news/production-at-bmw"
    ],
    "astra": [
      "Robocurve 的双任务真机研究图。",
      "Robocurve",
      "https://openai.robocurve.org/gpt-6-astra/"
    ],
    "s1": [
      "Skild S1 示范条件研究。",
      "Skild AI",
      "https://www.skild.ai/blogs/s1"
    ],
    "contact": [
      "轴孔插装中的偏心与对中。概念示意，未按比例绘制。",
      "据 Whitney 装配分析绘制",
      "https://doi.org/10.1115/1.3149634"
    ],
    "icl": [
      "一次示范与少步适配，两种设置同时改变了示范量和更新方式。",
      "据 GEN-1.5 图 2 重绘",
      "https://generalistai.com/blog/gen-1.5"
    ],
    "robodojo": [
      "模拟任务的平均成功率与提前停止的真机诊断分别展示。",
      "据 Astra 首版实验整理",
      "https://arxiv.org/abs/2609.24170v1"
    ],
    "reach": [
      "在物体移位条件下分别测到达率与整任务成功率。",
      "据 Seeing Is Not Reaching 实验整理",
      "https://arxiv.org/abs/2611.32206v1"
    ],
    "shop": [
      "上海营业中便利店试验，图片为公司披露。",
      "智元机器人",
      "https://www.agibot.com/news/newsroom/post-134"
    ],
    "visual-servo-fig4": [
      "基于图像的视觉伺服。相机提取当前图像特征 f，控制器根据它与期望特征 fᵈ 的偏差更新运动指令。",
      "Hutchinson、Hager、Corke · 1996 · 图 4，第 656 页",
      "https://www.cs.jhu.edu/~hager/Public/Publications/TutorialTRA96.pdf#page=6"
    ],
    "bd-founder-spot": [
      "创始人 Marc Raibert 与 Spot。公司在回顾 1992 年创办经过时选用了这张后期合影。",
      "Boston Dynamics 公司史",
      "https://bostondynamics.com/about/"
    ],
    "nvidia-1993": [
      "NVIDIA 官网为 1993 年创办条目选用的公司标识。",
      "NVIDIA 公司时间轴",
      "https://www.nvidia.com/en-us/about-nvidia/corporate-timeline/"
    ],
    "famulus": [
      "KUKA FAMULUS，1973 年。图中叠在一起的是同一台机械臂的多个姿态。沿着每个夹爪往回看，可以辨认腕部朝向与手臂伸展角度的变化。",
      "KUKA 官方历史档案",
      "https://www.kuka.com/en-de/company/about-kuka/history"
    ]
  }
};