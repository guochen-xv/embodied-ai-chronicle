window.YEARBOOK = {
  "eras": [
    {
      "period": "1954–1996",
      "until": "1997",
      "name": "工业机械臂与运动控制",
      "note": "示教回放、六轴机构和柔顺装配相继用于工业生产，相机与力传感器逐步参与执行中的误差修正。"
    },
    {
      "period": "1997–2009",
      "until": "2010",
      "name": "柔性制造与协作机械臂",
      "note": "路径规划和示教技术的进步，缩短了机械臂切换任务时的调试时间。协作机械臂开始在机床旁与操作员分担上下料工作。"
    },
    {
      "period": "2010–2021",
      "until": "2022",
      "name": "仓储自动化与数据驱动控制",
      "note": "仓储系统重新分配人与机器的工序。模拟器与并行真机实验则使研究者能够重复观测接触、抓取和失败。"
    },
    {
      "period": "2022–2024",
      "until": "2025",
      "name": "具身 Agent 与机器人基础模型",
      "note": "2022 年，SayCan 用语言模型规划技能序列，RT-1 用多任务示范训练统一的动作策略。两条路线分别研究任务规划与动作学习。"
    },
    {
      "period": "2025 上半年",
      "until": "2025-07",
      "name": "仿真示范与视频生成",
      "note": "GR00T N1 和 RoboTwin 2.0 在仿真中扩充双臂示范。DreamGen 则从生成视频中估计动作，用于训练真机策略。"
    },
    {
      "period": "2025 下半年",
      "until": "2026",
      "name": "规模实验与工业试点",
      "note": "GEN-0 比较预训练规模与真机成功率的关系，RECAP 研究如何利用失败轨迹更新策略。BMW 的装载试点记录了作业时长和搬运件数。"
    },
    {
      "period": "2026 年 1–3 月",
      "until": "2026-04",
      "name": "手持示范与状态预测",
      "note": "RDT2 将手持设备采集的轨迹用于两款协作臂。GigaBrain-0.5M* 则让策略预测未来状态，估计当前动作对完成任务的价值。"
    },
    {
      "period": "2026 年 4–6 月",
      "until": "2026-07",
      "name": "连续作业与动作修正",
      "note": "GEN-1 统计连续包装作业的节拍。插接和抓取实验进一步考察动作执行中的偏差，RL Token 用强化学习修正动作，T-Rex 引入指尖反馈。"
    },
    {
      "period": "2026 年 7–9 月",
      "until": "2026-10",
      "name": "上下文学习与具身 Agent",
      "note": "GEN-1.5 用一次示范指定新任务。GPT-6 Astra 的实验则检验通用模型能否根据视觉观测直接给出可执行的运动目标。"
    },
    {
      "period": "2026 年 10–11 月",
      "until": "9999",
      "name": "虚实评测与现场作业",
      "note": "X2Real 逐项对照仿真和真机的任务结果。上海药房和便利店的试点记录了机器人在实际货架上取放商品的作业条件。"
    }
  ],
  "entries": [
    {
      "id": "early-control",
      "anchor": "H01",
      "period": "1954–1996",
      "title": "早期工业机械臂：回放、定位与装配",
      "lane": "a",
      "members": [
        "H01",
        "H02",
        "K01",
        "K02",
        "K03",
        "K04",
        "K05",
        "K06",
        "K07",
        "K08",
        "H03",
        "H04",
        "H05",
        "H06",
        "H07"
      ],
      "lead": "早期机械臂能反复执行同一段动作，靠的是机器、夹具与来料之间固定的相对位置。压铸件从固定位置取出，焊装夹具把车身送到预定焊点，被动柔顺机构吸收插装时的小幅偏差。随着力控与视觉伺服的发展，机器人也能在执行过程中测量误差并修正运动。",
      "links": [
        [
          "discussion-arms.html",
          "六轴构型与工作空间"
        ]
      ],
      "sections": [],
      "type": "阶段热点"
    },
    {
      "id": "annal-cobots",
      "anchor": "K09",
      "period": "",
      "title": "UR5 与机床上下料中的人机协作",
      "lane": "i",
      "members": [
        "H08",
        "K09",
        "H09",
        "K10",
        "K11"
      ],
      "lead": "2008 年，Universal Robots 的 UR5 进入市场。操作者可以手动引导机械臂经过若干工作位置，再让控制器重复执行。对频繁更换工件的小批量生产，这改变了现场编程的方式。",
      "links": [
        [
          "discussion-arms.html",
          "机械臂构型与末端工具"
        ]
      ],
      "sections": [
        [
          "换型时的示教与标定",
          "丹麦塑料加工企业 Linatex 把 UR5 装在机床旁。操作员引导腕部经过取件、避让和放件位置，再用示教器保存各个路点。机器重复执行时，控制器需要知道夹爪实际接触工件的位置，也就是工具中心点。",
          [
            {
              "src": "assets/yearbook-media/cobots-ur3-6.webp",
              "caption": "丹麦 Linatex 的示教现场。操作者手扶腕部，另一只手操作示教器。",
              "source": "https://www.universal-robots.com/case-stories/linatex/",
              "type": "img"
            }
          ]
        ],
        [
          "同一条示教轨迹为何需要重新验收",
          "若换上更长的夹爪，即使机械臂法兰沿原路径移动，指尖也可能扫过夹具。换型时要重新标定工具中心点，检查接近方向、转腕余量和工件位置。2000 年的 RRT-Connect 研究讨论了已知障碍物条件下的路径搜索。2009 年的示教学习综述进一步讨论，怎样把一次示范用于新的初始条件。",
          [
            {
              "src": "assets/yearbook-media/cobots-ur3-5.webp",
              "caption": "Linatex 的机床上下料工位。机械臂装在机床旁，操作员可以从同一侧接近设备。",
              "source": "https://www.universal-robots.com/case-stories/linatex/",
              "type": "img"
            }
          ]
        ],
        [
          "UR 与 Rethink 的企业沿革",
          "2015 年，Teradyne 收购 Universal Robots。另一家协作机器人厂商 Rethink Robotics 的美国公司于 2018 年停止运营，部分员工随后转入 UR，品牌和知识产权另有承接。",
          []
        ]
      ],
      "type": "阶段热点",
      "cover": {
        "src": "assets/yearbook-media/cobots-1-11.webp",
        "caption": "2008 年的 UR5。六个转动关节串联，工具安装在腕部法兰上。",
        "source": "https://ifr.org/robot-history",
        "type": "img"
      }
    },
    {
      "id": "annal-kiva",
      "anchor": "K96",
      "period": "",
      "title": "Amazon 与 Kiva 的货架到人拣选工序",
      "lane": "i",
      "members": [],
      "lead": "2012 年 3 月 19 日，Amazon 宣布签约收购 Kiva Systems。Kiva 把仓库里最耗时的往返交给移动机器人，让拣选员留在工作站处理陆续送来的货架。",
      "links": [
        [
          "#read/annal-robin",
          "2022 年 · Robin 的单件包裹分拣"
        ],
        [
          "discussion-companies.html#acquisition",
          "Kiva 的收购对价"
        ]
      ],
      "sections": [
        [
          "货架到人的拣选工序",
          "在传统仓库，拣选员往返于货位之间。Kiva 的移动机器人将货架送到固定工作站，拣选员在站内识别和取出商品。由此改变的是订单中用于行走、供料与等待的时间。整座仓库的吞吐还取决于货架调度以及工作站的处理速度。",
          [
            {
              "src": "assets/yearbook-media/kiva-2-5.webp",
              "caption": "Amazon 在 2022 年回顾这套系统时公布的后续机型。货架下方的净空留给移动底盘。",
              "source": "https://www.aboutamazon.com/news/operations/10-years-of-amazon-robotics-how-robots-help-sort-packages-move-product-and-improve-safety",
              "type": "img"
            }
          ]
        ],
        [
          "工作站会在哪里排队？",
          "同一张订单所需的商品可能分散在几个货架上。机器人能否及时送到下一座货架、拣选员能否快速找到货位，以及出站的货架会不会阻挡入站车辆，共同决定工作站的等待时间。要验证改造收益，需要同一订单结构下的拣选工时和峰值吞吐量。",
          [
            {
              "src": "assets/yearbook-media/kiva-2-4.webp",
              "caption": "货架区的通道与行驶路线。多个工作站同时请求货架时，车辆会共用路口。",
              "source": "https://www.aboutamazon.com/news/operations/10-years-of-amazon-robotics-how-robots-help-sort-packages-move-product-and-improve-safety",
              "type": "img"
            },
            {
              "type": "img",
              "src": "assets/yearbook-media/kiva-station.webp",
              "source": "https://www.aboutamazon.com/news/operations/10-years-of-amazon-robotics-how-robots-help-sort-packages-move-product-and-improve-safety",
              "caption": "Amazon 在 2022 年公布的工作站照片。拣选员在站内处理商品，移动底盘负责运送货架。"
            }
          ]
        ]
      ],
      "type": "重大事件",
      "cover": {
        "src": "assets/yearbook-media/kiva-1-19.webp",
        "caption": "Kiva 早期仓库照片。橙色移动底盘从货架下方进入。",
        "source": "https://ifr.org/robot-history",
        "type": "img"
      }
    },
    {
      "id": "annal-contact-sim",
      "anchor": "H10",
      "period": "",
      "title": "MuJoCo 的接触动力学模拟",
      "lane": "a",
      "members": [
        "H10"
      ],
      "lead": "2012 年发表的 MuJoCo 面向多关节系统与接触动力学。机器人推、抓或落足时，控制指令必须经过接触求解才能变成下一步状态。",
      "links": [
        [
          "discussion-simulation.html#transfer",
          "仿真训练与真机迁移"
        ],
        [
          "discussion-simulation.html#industreal",
          "IndustReal 如何在仿真中训练销钉装配"
        ],
        [
          "#read/annal-industreal",
          "2023 年 · 孔位有误差时，机器人怎样找到孔口？"
        ],
        [
          "#read/annal-synthetic-grasp",
          "2017 年 · 合成数据与实体抓取"
        ]
      ],
      "sections": [
        [
          "从关节输入到物体运动",
          "机械臂向前移动时，是否碰到物体由当前几何决定。接触后，夹爪的运动还受关节约束、摩擦和外力影响。模拟器将这些量一同推进到下一时刻，使控制算法可以反复试验同一组初始条件。",
          [
            {
              "src": "https://mujoco.readthedocs.io/en/stable/_static/example.mp4",
              "caption": "MuJoCo 官方示例。七自由度机械臂末端悬挂一根绳，绳端圆柱体会随手臂运动摆动。",
              "source": "https://mujoco.readthedocs.io/en/stable/overview.html",
              "type": "video",
              "poster": "assets/yearbook-media/contact-sim-mj-2.webp"
            }
          ]
        ],
        [
          "接触模型的验证对象",
          "一个模型即使能稳定算出轨迹，也可能让实体零件出现不同的滑移或卡滞。用于控制设计时，需要把位置、速度或接触结果与真实机构对照。后来的销孔装配提供了一个可复查的实例。",
          [
            {
              "src": "assets/yearbook-media/contact-sim-mj2-8.webp",
              "caption": "MuJoCo 计算文档中的软接触模型。摩擦锥的近似方式改变了接触区的等值线形状。",
              "source": "https://mujoco.readthedocs.io/en/stable/computation/index.html",
              "type": "img"
            }
          ]
        ]
      ],
      "type": "阶段热点",
      "sources": [],
      "cover": {
        "src": "assets/yearbook-media/contact-sim-mj-1.webp",
        "caption": "MuJoCo 文档中的自由落体模型。绿色方块落到红色平面后，接触力开始改变它的运动。",
        "source": "https://mujoco.readthedocs.io/en/stable/overview.html",
        "type": "img"
      }
    },
    {
      "id": "annal-real-grasp",
      "anchor": "1806.10293",
      "period": "",
      "title": "并行真机采样与视觉抓取策略",
      "lane": "a",
      "members": [
        "1504.00702",
        "1603.02199",
        "K12",
        "1806.10293",
        "K13",
        "1910.11215",
        "2108.03298"
      ],
      "lead": "2016 年的手眼协调研究让多台机械臂共享抓取经验。2018 年的 QT-Opt 沿用这套抓取装置，学习根据相机画面选择下一步末端运动。抓取结束后将物体放回料箱，机械臂就可以接着尝试，连续记录抓取成功和失败的样本。",
      "links": [
        [
          "discussion-rl.html#qt",
          "QT-Opt 与 MT-Opt 的真机协议"
        ]
      ],
      "sections": [
        [
          "QT-Opt 的放回与清箱试验",
          "七台机器人以松爪前后的料箱图像差判定抓取结果。仅使用约 58 万次历史抓取时，策略在未见物体的放回测试上成功率为 87%。用当前策略再采集约 2.8 万次后，成功率升至 96%。另一次测试移走已经抓起的物体，清箱前 30 次的累计成功率为 76%。后一协议会让较难抓取的物体逐渐集中在箱底。",
          [
            {
              "type": "img",
              "src": "assets/rl/grasp.webp",
              "caption": "QT-Opt 图 1。七台机械臂并行采集。抓起物体后再放回料箱，机械臂随即开始下一轮抓取。",
              "source": "https://arxiv.org/html/1806.10293v1"
            },
            {
              "src": "assets/yearbook-media/real-grasp-4-20.webp",
              "caption": "抓取结果的自动判定。机器人松爪后，系统比较料箱图像，检查是否有物体落回。",
              "source": "https://arxiv.org/html/1806.10293v1",
              "type": "img"
            }
          ]
        ],
        [
          "放回物体和清空料箱的区别",
          "每次抓起后放回，下一回合可以沿用同一批物体。清箱则会逐渐留下较难抓取的工件，物体之间的遮挡也随回合而变。判断一个平均成功率能否用于仓储拣选，先要查清物体如何补入及最后几件是否计入。",
          [
            {
              "src": "assets/yearbook-media/real-grasp-4-12.webp",
              "caption": "清箱试验的连续画面。容易抓起的物体先被移走，剩余物体逐渐集中在边角。",
              "source": "https://arxiv.org/html/1806.10293v1",
              "type": "img"
            }
          ]
        ]
      ],
      "sources": [
        [
          "2021-04",
          "MT-Opt · 跨任务重标注与共享参数",
          "https://arxiv.org/abs/2104.08212v1"
        ]
      ],
      "type": "阶段热点",
      "cover": {
        "src": "assets/yearbook-media/real-grasp-4-13.webp",
        "caption": "QT-Opt 的两组测试物品。物体的形状、材质和可夹持部位各异。",
        "source": "https://arxiv.org/html/1806.10293v1",
        "type": "img"
      }
    },
    {
      "id": "annal-saycan",
      "anchor": "2204.01691",
      "period": "2022 年 4 月",
      "title": "SayCan：语言模型如何选择下一项技能？",
      "lane": "a",
      "members": [
        "2204.01691",
        "2303.03378"
      ],
      "type": "具身 Agent",
      "lead": "“我把饮料洒了，能帮我清理一下吗？”机器人需要找到海绵、拿起它，再送到人手边。SayCan 把这些操作交给已有控制器，语言模型负责决定调用顺序。",
      "cover": {
        "src": "https://say-can.github.io/img/demo_sequence_compressed.mp4",
        "caption": "SayCan 按语言指令依次调用厨房操作技能。每次选择技能时，系统都重新估计当前状态下的可行性。",
        "source": "https://say-can.github.io/",
        "type": "video",
        "poster": "assets/agent-demo-say.webp"
      },
      "sections": [
        [
          "为什么先找海绵？",
          "语言模型给“拿起海绵”很高的分数，此时海绵却在机械臂的工作范围之外。SayCan 为每项候选技能计算两个分数。一个衡量这一步与指令和已完成步骤的相关性，另一个由技能价值函数估计当前状态下的成功概率。按两者的乘积排序，“找到海绵”排到前面。机器人移动到海绵旁边后，再次评分，才轮到抓取。",
          [
            {
              "src": "assets/yearbook-media/saycan-tabletop.webp",
              "type": "img",
              "caption": "SayCan 团队开放的桌面仿真环境。指令要求把积木分放到不同角落。规划器依次为绿、蓝、黄三块积木指定了左下、右下和右上角。",
              "source": "https://say-can.github.io/#open-source"
            }
          ]
        ],
        [
          "单臂机器人怎样从抽屉里取出零食？",
          "团队把走到抽屉前、开抽屉和关抽屉加入技能库。机器人只有一只手，拿出米饼后还得腾出手关抽屉。它先把米饼放到台面上，关好抽屉，再拿起米饼送出。台面在计划中充当了临时存放点。",
          [
            {
              "type": "video",
              "src": "https://say-can.github.io/img/saycan_drawer_compressed_2.mp4",
              "caption": "PaLM-SayCan 真机演示。取出米饼、暂放、关抽屉、再次抓取。",
              "source": "https://say-can.github.io/#new-capability"
            }
          ]
        ],
        [
          "规划正确率与执行成功率",
          "2022 年 8 月公布的 PaLM-SayCan 实验覆盖办公室厨房和模拟办公室布局的实体厨房。101 项指令中，84% 得到了合理的技能序列，74% 最终执行成功。前一项评价计划，后一项还要求机器人把每一步做完。仅凭这两个比例，无法判断具体哪项技能最容易失败。"
        ],
        [
          "2023 年 3 月 · PaLM-E 如何利用现场观测",
          "PaLM-E 将图像和连续状态编码后送入语言模型。在移动操作实验中，模型根据任务和当前画面生成下一条文本指令，底层策略执行后再提供新的观测。与 SayCan 给候选技能打分相比，变化发生在规划器如何读取现场、表达下一步。"
        ]
      ],
      "links": [
        [
          "discussion-agents.html#interfaces",
          "具身 Agent 专题 · 技能选择与任务规划"
        ]
      ],
      "sources": [
        [
          "2022-08",
          "PaLM-SayCan · 101 项指令的规划与执行结果",
          "https://say-can.github.io/"
        ]
      ]
    },
    {
      "id": "annal-language",
      "anchor": "2212.06817",
      "period": "2022 年 12 月",
      "title": "机器人基础模型：从 RT-1 到 RT-2",
      "lane": "a",
      "members": [
        "2212.06817",
        "K14",
        "2307.15818",
        "K15"
      ],
      "lead": "过去，抓取、移动物体、开关抽屉往往各有一套控制策略。RT-1 把多种操作的真机示范放在一起训练，让同一个 Transformer 根据相机画面和语言指令，连续预测机械臂、夹爪与移动底盘的动作。",
      "links": [
        [
          "discussion-scaling.html#diversity",
          "规模实验 · 任务多样性与示范数量"
        ]
      ],
      "sections": [
        [
          "RT-1 如何用一套策略执行数百项任务",
          "Google 团队用 13 台机器人在 17 个月里采集约 13 万条示范，覆盖 700 多项任务。给定最近几帧图像和指令，模型把各个动作维度离散成词元，预测末端应移动和转动多少、夹爪如何开合。机器人每秒更新约三次动作，上一轮抓取带来的物体位移会出现在下一轮输入中。",
          [
            {
              "type": "video",
              "src": "https://robotics-transformer1.github.io/img/rt1_mosaic_comp.mp4",
              "poster": "assets/rt1.webp",
              "caption": "RT-1 项目组的多任务真机录像。各画面展示同一策略在不同指令下执行的操作。",
              "source": "https://robotics-transformer1.github.io/"
            }
          ]
        ],
        [
          "76% 的未见任务成功率测了什么？",
          "RT-1 在已见任务上成功率为 97%。另留出的 53 项任务使用训练中出现过的技能和物体，但两者的搭配是新的。模型在这组测试中达到 76%。换背景的另一组测试只有 59%。重新组合动作和物体，与适应不同厨房的视觉环境，对策略提出了不同要求。"
        ],
        [
          "减少任务种类，保留近乎全部数据",
          "论文表 7 将训练任务种类缩减到原来的 75%，仍保留 97% 的示范。未见任务成功率从 76% 降至 67%，有干扰物时从 83% 降至 42%。这组实验表明，重复采集已有任务，很难完全补偿操作种类减少造成的损失。"
        ],
        [
          "2023 年 7 月 · RT-2 将视觉语言预训练引入动作预测",
          "RT-2 把动作编码成可由视觉语言模型输出的词元，将机器人示范与互联网视觉语言任务共同训练。例如，听到“拿起已经灭绝的动物”，机器人要从桌上的玩具中选出恐龙，再执行抓取。论文把语义推理与运动技能区分开来，互联网数据扩展了机器人能理解的概念，动作仍受机器人示范覆盖范围约束。",
          [
            {
              "src": "assets/rt2.mp4",
              "caption": "RT-2 项目组的原理动画。模型把动作编码成词元，交给控制器执行。",
              "source": "https://robotics-transformer2.github.io/",
              "type": "video",
              "poster": "assets/rt2.webp"
            }
          ]
        ]
      ],
      "type": "机器人基础模型",
      "cover": {
        "src": "assets/yearbook-media/language-5-3.webp",
        "caption": "RT-1 图 2。左侧是并行采集的机器人，右侧是办公室厨房中的测试场景。",
        "source": "https://arxiv.org/html/2212.06817v1",
        "type": "img"
      },
      "sources": [
        [
          "2022-12-13",
          "RT-1 · 表 2、表 7 和附录中的 53 项未见任务",
          "https://arxiv.org/html/2212.06817v1"
        ]
      ]
    },
    {
      "id": "annal-action",
      "anchor": "2303.04137",
      "period": "2023 年 3–4 月",
      "title": "动作序列建模：ACT 与 Diffusion Policy",
      "lane": "a",
      "members": [
        "2303.04137",
        "2304.13705",
        "K77",
        "2506.07339"
      ],
      "lead": "精细双臂操作常包含一连串相互约束的动作。例如一只手固定物体时，另一只手必须在它松开之前完成插入。2023 年公开的 ACT 与 Diffusion Policy 都以一段连续动作作为预测对象。",
      "links": [
        [
          "discussion-rl.html#action",
          "动作序列与控制周期"
        ]
      ],
      "sections": [
        [
          "双臂示范与滚动执行",
          "ACT 从双臂遥操作示范学习动作块，以保留连续控制指令之间的时序关系。Diffusion Policy 从噪声开始，在当前视觉观测的条件下逐步生成动作序列，执行其中一段后重新观测。去噪步数决定模型需要多少次计算，执行片段的长度决定机器人多久能响应一次新观测。",
          [
            {
              "src": "https://tonyzhaozh.github.io/aloha/resources/slot_battery.mp4",
              "caption": "ACT 双臂装电池。一只夹爪固定物体，另一只调整电池的朝向和落点。",
              "source": "https://tonyzhaozh.github.io/aloha/",
              "type": "video",
              "poster": "assets/yearbook-media/action-alo-2.webp"
            }
          ]
        ],
        [
          "丰田研究院的技能训练",
          "2023 年 9 月 19 日，丰田研究院在机器人技能训练公告中明确说明采用 Diffusion Policy。这份公告为论文方法进入企业研究提供了直接出处。公告记录的技能训练与演示发生在研究环境，实际生产节拍、停机时间与客户验收属于另一类资料。",
          [
            {
              "src": "assets/toyota.webp",
              "caption": "丰田研究院于 2023 年 9 月公布的机器人示教平台。",
              "source": "https://www.youtube.com/watch?v=w-CGSQAO5-Q",
              "type": "img"
            }
          ]
        ],
        [
          "动作块的时长怎样影响接触",
          "两指刚碰到工件时，较长动作块仍可能按接触前的状态继续合拢。缩短执行前缀可以更早读取下一帧，但会提高模型调用频率。控制周期、推理延迟和一次下发的步数，共同决定机器人纠偏的时机。",
          [
            {
              "src": "assets/dp.mp4",
              "caption": "Diffusion Policy 翻正杯子的真机录像，原片标注为四倍速。",
              "source": "https://diffusion-policy.cs.columbia.edu/",
              "type": "video",
              "poster": "assets/dp.webp"
            }
          ]
        ]
      ],
      "type": "阶段热点",
      "cover": {
        "src": "assets/yearbook-media/action-6-1.webp",
        "caption": "Diffusion Policy 图 2。研究者在两种机器人平台上测试了多项真实操作。",
        "source": "https://arxiv.org/html/2303.04137v1",
        "type": "img"
      }
    },
    {
      "id": "annal-open-data",
      "anchor": "K16",
      "period": "",
      "title": "Open X-Embodiment 与跨本体策略预训练",
      "lane": "a",
      "members": [
        "2308.12952",
        "K16",
        "2310.08864",
        "2405.12213",
        "2406.09246"
      ],
      "lead": "2023 年 10 月 3 日，Google DeepMind 公布 Open X-Embodiment 合作及 RT-X 结果，论文首版于 10 月 13 日提交。各实验室把原先按本机记录的轨迹整理到共同的数据格式中，随后在各自的机器人上评估联合训练的策略。",
      "links": [
        [
          "discussion-arms.html",
          "RDT-1B、RDT2 与跨机械臂迁移"
        ],
        [
          "#read/annal-rdt1",
          "2024 年 · RDT-1B 的目标双臂实验"
        ]
      ],
      "sections": [
        [
          "多站点评测与动作对应",
          "机械臂的关节数、夹爪开度、相机位置和可达空间均会改变动作的含义。RT-X 的多站点评测沿用各实验室的任务，因此有意义的对照是同一站点联合训练与本地训练的差值。不同站点的绝对成功率还取决于任务难度及验收规则。",
          [
            {
              "src": "assets/research-media/model/rtx-overview.webp",
              "caption": "RT-X 合作组的多平台实验。各实验室用自己的相机、末端工具和任务验收条件。",
              "source": "https://robotics-transformer-x.github.io/",
              "type": "img"
            }
          ]
        ],
        [
          "站点的作用",
          "共享数据格式使多个实验室能够联合训练；工作空间、动作单位及相机仍由站点决定。一个新模型若只在参与训练的本体上改善，结论首先适用于这些部署条件。是否能直接迁移到新的夹爪，需要另设目标机试验。",
          [
            {
              "src": "assets/oxe.mp4",
              "caption": "合作组发布的真机录像。机械臂将红椒移至托盘，目标物体与放置位置由指令指定。",
              "source": "https://robotics-transformer-x.github.io/",
              "type": "video",
              "poster": "assets/oxe.webp"
            },
            {
              "src": "https://robotics-transformer-x.github.io/video/cable_routing_rt1x_out_removed.mp4",
              "caption": "RT-1-X 的线缆操作。柔性物体会随末端移动改变形状。",
              "source": "https://robotics-transformer-x.github.io/",
              "type": "video",
              "poster": "assets/yearbook-media/open-data-ox-8.webp"
            }
          ]
        ]
      ],
      "type": "阶段热点",
      "cover": {
        "src": "assets/yearbook-media/open-data-ox-6.webp",
        "caption": "Open X-Embodiment 的数据构成。不同机器人的轨迹数量和技能分布差异很大。",
        "source": "https://robotics-transformer-x.github.io/",
        "type": "img"
      }
    },
    {
      "id": "annal-benchmarks",
      "anchor": "2405.05941",
      "period": "",
      "title": "SIMPLER 用真机轨迹校准仿真评测",
      "lane": "a",
      "members": [
        "2405.05941"
      ],
      "lead": "2024 年 5 月，SIMPLER 将同一组机器人操作策略分别放在模拟器与真机上运行。控制响应、画面外观和任务初态会共同影响策略排序。",
      "links": [
        [
          "discussion-simulation.html#simpler",
          "SIMPLER 的虚实评测对照"
        ],
        [
          "discussion-simulation.html#protocols",
          "操作基准的本体、任务划分与计分协议"
        ],
        [
          "#read/annal-calvin",
          "2021 年 · CALVIN 的指令链"
        ],
        [
          "#read/annal-libero",
          "2023 年 · LIBERO 的任务划分"
        ]
      ],
      "sections": [
        [
          "控制响应与视觉匹配",
          "即使下发相同的末端位移，模拟臂和真机也可能在不同时间到达目标，下一帧相机观测便随之改变。SIMPLER 用实测轨迹校准控制参数，再改变背景、视角或物体外观进行策略评测。任务初态、相机和停止条件均是协议的一部分。",
          [
            {
              "type": "video",
              "src": "https://simpler-env.github.io/static/videos/sysid/bad_control.mp4",
              "caption": "仿真 · 控制参数失配时的运动。",
              "source": "https://simpler-env.github.io/",
              "poster": "assets/simulation-media/reach-before.webp"
            },
            {
              "type": "video",
              "src": "https://simpler-env.github.io/static/videos/sysid/good_control.mp4",
              "caption": "仿真 · 参数校准后的运动。",
              "source": "https://simpler-env.github.io/",
              "poster": "assets/simulation-media/reach-after.webp"
            }
          ]
        ],
        [
          "抓罐任务中的两种有效性",
          "论文附录表 XI 在 Isaac Sim 中复测 Google Robot 抓罐，汇总三种罐体朝向。RT-1 一个版本的真机成功率为 85.3%，模拟成功率为 41.0%。但对五个策略版本同时比较，两边成绩的 Pearson 相关系数为 0.973。仿真较好地保留了五个版本的相对排名，却低估了这个版本的抓取成功率。",
          [
            {
              "src": "assets/yearbook-media/benchmarks-8-5.webp",
              "caption": "视觉匹配实验。研究者对齐真实场景与仿真场景的背景、视角和物体位置。",
              "source": "https://arxiv.org/html/2405.05941v1",
              "type": "img"
            }
          ]
        ],
        [
          "任务范围",
          "Google Robot 的四组测试包括抓饮料罐、移动物体及操作抽屉；WidowX 的四组测试包括放勺子、放胡萝卜、叠积木与放茄子。抓罐实验的相关系数来自同一任务上的多个策略版本，换到另一个任务应重新检查排序。"
        ]
      ],
      "exhibit": {
        "src": "https://simpler-env.github.io/static/videos/sysid/real_rollout.mp4",
        "type": "video",
        "caption": "SIMPLER 的真机抓罐参考轨迹。研究者以下发同一组末端指令后罐体与夹爪的运动校准模拟器。",
        "source": "discussion-simulation.html#simpler",
        "section": 0,
        "poster": "assets/simulation-media/reach-real.webp"
      },
      "type": "阶段热点",
      "cover": {
        "src": "assets/yearbook-media/benchmarks-8-4.webp",
        "caption": "SIMPLER 比较真实手臂和两种仿真控制配置。在相同指令下，末端到达的位置会有偏差。",
        "source": "https://arxiv.org/html/2405.05941v1",
        "type": "img"
      }
    },
    {
      "id": "annal-demonstrations",
      "anchor": "2402.10329",
      "period": "2024 年 2–3 月",
      "title": "UMI 手持示范与目标机器人数据",
      "lane": "a",
      "members": [
        "2402.10329",
        "2403.12945",
        "K50",
        "K56",
        "K62"
      ],
      "lead": "2024 年 2 月公开的 Universal Manipulation Interface（UMI）允许操作者手持夹爪在真实环境中完成任务。腕部视野、末端运动与夹爪开合同时被记录，采集时无需在每个场景布置机械臂。同期的 DROID 则将机器人带入多处真实环境，直接记录机器人执行。",
      "links": [
        [
          "discussion-scaling.html#human",
          "人类示范与真机适配预算"
        ],
        [
          "discussion-arms.html",
          "RDT-1B 与 RDT2 的动作表示和硬件选型"
        ],
        [
          "#read/annal-rdt2",
          "2026 年 · RDT2 的目标机部署"
        ],
        [
          "#read/annal-hand-data",
          "小米的手持数据与真机配比"
        ],
        [
          "discussion-companies.html#suppliers",
          "人类示范与机器人数据供应商"
        ]
      ],
      "sections": [
        [
          "示范端与执行端",
          "手持装置可以在住宅、办公室等场所重复使用，但人的手臂与目标机械臂有不同的可达空间。将示范用于控制前，仍须对齐相机、工具中心点和夹爪动作，并处理执行延迟。对接触任务，末端几何和夹持方式还会改变同一条轨迹的实际结果。",
          [
            {
              "src": "https://umi-gripper.github.io/videos/task_cup_arrangement_1x_compressed.mp4",
              "caption": "UMI 团队的原速摆杯录像。腕部相机跟随夹爪靠近杯柄，机器人再把杯子移到目标位置。",
              "source": "https://umi-gripper.github.io/",
              "type": "video",
              "poster": "assets/yearbook-media/demonstrations-umi-7.webp"
            }
          ]
        ],
        [
          "DROID 将机械臂带到采集现场",
          "DROID 直接记录机器人在真实场景中的观测和动作。手持 UMI 减少了搬运、布置机器人的工作，但也把动作标定和复现留到了部署阶段。两条路径对接触力、遮挡和执行延迟的记录条件不同。",
          [
            {
              "type": "img",
              "src": "assets/umi-hardware.webp",
              "caption": "UMI 手持装置，腕部相机随夹爪运动。",
              "source": "https://umi-gripper.github.io/"
            },
            {
              "src": "assets/droid.webp",
              "caption": "DROID 数据采集平台。机械臂、外部相机和腕部相机一同进入实际使用场景。",
              "source": "https://droid-dataset.github.io/",
              "type": "img"
            }
          ]
        ]
      ],
      "type": "阶段热点",
      "sources": [],
      "cover": {
        "src": "assets/yearbook-media/demonstrations-9-7.webp",
        "caption": "UMI 图 7。真机执行时，腕部相机随夹爪一起靠近杯子和衣物。",
        "source": "https://arxiv.org/html/2402.10329v1",
        "type": "img"
      }
    },
    {
      "id": "annal-pi-zero",
      "anchor": "2410.24164",
      "period": "2024 年 10 月",
      "title": "Physical Intelligence 的创立与 π₀ 首次发布",
      "lane": "i",
      "members": [
        "K17",
        "2410.24164",
        "K18",
        "K20"
      ],
      "lead": "Physical Intelligence 于 2024 年组建团队，同年 10 月 31 日公开首个模型 π₀。首篇模型报告回顾了约八个月的开发工作。现有访谈能够确定团队成立年份，尚未给出法律实体的准确登记日。",
      "links": [
        [
          "companies/pi.html#research-1",
          "π₀ 的模型结构与真机实验"
        ],
        [
          "discussion-companies.html#models",
          "机器人基模公司的数据预算与资本投入"
        ]
      ],
      "sections": [
        [
          "视觉语言骨干与流匹配动作专家",
          "π₀ 使用视觉语言骨干处理相机图像和指令，以流匹配动作专家生成连续动作块。折衣任务体现了这种接口的用途：一侧衣角被提起后，另一侧的形状和抓取位置都会改变，策略要根据随后的观测继续操作。跨本体预训练与这一动作生成方法共同构成了首发系统。",
          [
            {
              "src": "assets/yearbook-media/pi-zero-10-4.webp",
              "caption": "π₀ 的动作专家读取图像、语言和机器人状态，逐步把噪声变成一段连续动作。",
              "source": "https://arxiv.org/html/2410.24164v1",
              "type": "img"
            }
          ]
        ],
        [
          "从模型报告到可下载的权重",
          "2024 年 10 月 31 日，团队公开 π₀ 的训练方法与真机任务。2025 年 2 月 4 日，团队进一步开放 π₀、π₀-FAST 权重及训练代码，外部团队可以据此在自己的本体上微调并检验能否复现原报告的结果。"
        ],
        [
          "为什么在折衣任务中保留连续动作",
          "提起衣角后，另一层布料可能一起移动。策略下一次查询必须看见新的布面，再决定第二只手落在哪里。解释一次折衣成功需要同时知道相机视角、任务示范以及重新观测的频率；单看骨干模型规模无法区分这些条件。",
          [
            {
              "src": "assets/yearbook-media/pi-zero-10-13.webp",
              "caption": "π₀ 论文中的多阶段任务。连续画面记录两只夹爪怎样改变抓点、展开并折叠衣物。",
              "source": "https://arxiv.org/html/2410.24164v1",
              "type": "img"
            }
          ]
        ]
      ],
      "type": "重大事件",
      "cover": {
        "src": "assets/yearbook-media/pi-zero-10-6.webp",
        "caption": "π₀ 训练使用的多种机器人。单臂、双臂和移动平台的动作维度各不相同。",
        "source": "https://arxiv.org/html/2410.24164v1",
        "type": "img"
      }
    },
    {
      "id": "annal-synthetic-demonstrations",
      "anchor": "2503.14734",
      "members": [
        "2503.14734",
        "K41"
      ],
      "period": "",
      "title": "GR00T N1 采用双臂仿真示范",
      "lead": "2025 年 3 月 18 日，NVIDIA 在 GTC 公布 GR00T N1。技术报告列出的训练语料可以追溯到 DexMimicGen 的双臂轨迹生成方法。",
      "lane": "a",
      "type": "阶段热点",
      "sections": [
        [
          "双臂交接要同步哪个时刻",
          "DexMimicGen 将基于对象的轨迹变换扩展到双臂。递交零件时，接物手必须在另一只手松开前就位。单独重定位左右两段动作，即使各自末端位姿正确，也可能错过交接。团队用 60 条示范为 9 项任务生成超过 2 万条轨迹。",
          [
            {
              "src": "https://dexmimicgen.github.io/resources/dp/transport.mp4",
              "caption": "DexMimicGen 的双臂搬运任务。递交物体时，两侧夹爪必须在同一段时间内到达交接位置。",
              "source": "https://dexmimicgen.github.io/",
              "type": "video",
              "poster": "assets/yearbook-media/synthetic-demonstrations-dexm-10.webp"
            }
          ]
        ],
        [
          "模型训练中的数据来源",
          "GR00T N1 表 1 明列基于 DexMimicGen 的仿真生成器。模拟器执行双臂指令，同步提供物体状态、相机画面与已知的动作标签。训练语料还包含其他来源；报告中完整模型的表现，不能单独归为这批合成轨迹的贡献。",
          [
            {
              "src": "assets/yearbook-media/synthetic-demonstrations-groot-2.webp",
              "caption": "GR00T N1 图 1。训练材料包括真实机器人轨迹、合成数据、网络数据和人类视频。",
              "source": "https://arxiv.org/html/2503.14734",
              "type": "img"
            }
          ]
        ]
      ],
      "links": [
        [
          "discussion-simulation.html#demonstrations",
          "仿真示范的生成方法与真机对照"
        ],
        [
          "discussion-world-models.html#may-2025",
          "DreamGen 的视频生成与动作标注"
        ],
        [
          "discussion-simulation.html#robocasa",
          "RoboCasa365 的仿真消融与独立真机实验"
        ]
      ],
      "sources": [
        [
          "2024-10",
          "DexMimicGen · 双臂交接与同步",
          "https://arxiv.org/abs/2410.24185v1"
        ]
      ],
      "cover": {
        "src": "assets/yearbook-media/synthetic-demonstrations-groot-8.webp",
        "caption": "GR00T N1 图 8。团队在实体 GR-1 上测试双手操作，画面取自策略执行过程。",
        "source": "https://arxiv.org/html/2503.14734",
        "type": "img"
      }
    },
    {
      "id": "annal-waic-25",
      "anchor": "WAIC2025",
      "period": "2025.07.26–07.29",
      "title": "WAIC 2025 的机器人操作演示与触觉展品",
      "lane": "i",
      "members": [
        "WAIC2025"
      ],
      "lead": "2025 年 7 月 26–29 日，上海世界人工智能大会展出了工业码垛、餐饮服务、康复训练和触觉感知设备。现有现场报道、展位资料与企业自述可核实 18 条具名参与记录。",
      "links": [
        [
          "atlas.html#waic-2025",
          "本届公司与产品目录"
        ]
      ],
      "sections": [
        [
          "整机展示与配套设备",
          "智平方展示冰品、饮料服务与码垛操作，傅利叶展示康复训练系统。两者处在不同的人机分工下：码垛的对象和目标位置由工序规定，康复训练还要与使用者的身体运动配合。展品名称保留了各自的任务语境。",
          [
            {
              "src": "assets/yearbook-media/waic-25-12-1.webp",
              "caption": "智平方 AlphaBot 展台。供料和操作设备沿机器人的工作范围布置。",
              "source": "https://www.cls.cn/detail/2097220",
              "type": "img"
            }
          ]
        ],
        [
          "参展身份的核定",
          "戴盟的 Sparky 1 与 Daimon One 出现在华为生态展台，因此记录同时列出产品方和展台方。他山科技的触觉展品有现场采访为据，银河通用的记录则可追溯至 B616 展位指南。下面逐项注明资料类型，便于区分看到设备运行、获得展位信息和企业会后披露三种情形。",
          [
            {
              "src": "assets/yearbook-media/waic-25-12-2.webp",
              "caption": "傅利叶展台的 GR-3。现场报道将这台人形机器人和康复训练设备分别列出。",
              "source": "https://www.cls.cn/detail/2097220",
              "type": "img"
            }
          ]
        ],
        [
          "在展台观察到哪一步",
          "冰品或饮料服务可分为供杯、取物、递交与补料。现场看到一次递交，能确认的是当时设备、物品和展台布置下的动作；判断展期是否连续自主运行，还要查补料与接管安排。下面的参展记录标出每一项的出处。",
          [
            {
              "src": "assets/yearbook-media/waic-25-12-5.webp",
              "caption": "普罗宇宙的螺丝锁付演示。屏幕上同步显示工件区域，台面限定了操作范围。",
              "source": "https://www.cls.cn/detail/2097220",
              "type": "img"
            }
          ]
        ]
      ],
      "type": "重大事件",
      "cover": {
        "src": "assets/yearbook-media/waic-25-12-4.webp",
        "caption": "2025 年 7 月，擎朗 XMAN-F1 在 WAIC 中央展区的小食店演示餐饮服务。科创板日报摄。",
        "source": "https://www.cls.cn/detail/2097220",
        "type": "img"
      }
    },
    {
      "id": "annal-gen-zero",
      "anchor": "G00",
      "period": "",
      "title": "GEN-0：预训练数据规模与真机成功率",
      "lane": "a",
      "members": [
        "2410.18647",
        "K29",
        "G00"
      ],
      "lead": "2025 年 11 月 4 日，Generalist 公布 GEN-0 的规模实验，预训练语料超过 27 万小时。报告对同一研究问题采用了两套测量：在留出数据上测下一步动作的预测误差，将模型部署到机器人后再测任务完成率。",
      "links": [
        [
          "discussion-scaling.html#gen0",
          "GEN-0 的预训练曲线与真机盲测"
        ],
        [
          "discussion-scaling.html#diversity",
          "固定示范数后的物体、环境与任务覆盖"
        ],
        [
          "discussion-companies.html#models",
          "四家基模公司的真机证据"
        ]
      ],
      "sections": [
        [
          "固定目标任务数据的真机盲测",
          "图 3 左侧将目标任务示范固定为 5.6 小时。预训练数据占比从 17% 依次增至 33%、50%、67%、83% 和 100%，六档真机平均成功率分别为 6%、18%、15%、28%、45% 和 57%。总体趋势向上，33% 至 50% 两档之间出现回落。图右另用超过 550 小时目标任务数据得到 79%，对应不同的微调预算。",
          [
            {
              "type": "img",
              "src": "assets/research/generalist-real_robot_success_rate_scaling.webp",
              "caption": "GEN-0 图 3。横轴是预训练数据占比，纵轴是真机平均任务成功率。左组固定任务数据，最右一柱另用了全量任务数据。",
              "source": "https://generalistai.com/blog/gen-0"
            },
            {
              "src": "https://generalistai.com/assets/pages/blog/gen-0/assets/camera_pack_top.mp4",
              "caption": "相机套件装盒。机器人从包装袋中取出器件、放入盒内，再折盖封口。",
              "source": "https://generalistai.com/blog/gen-0",
              "type": "video",
              "poster": "assets/company-films/gen-0-camera.jpg"
            }
          ]
        ],
        [
          "预测误差的规模曲线",
          "图 2 分列十六组任务在后训练期间的动作预测误差，图 4 以预训练轨迹数为横轴拟合下游误差。论文并未给出把某一误差值换算为实际合格件数的函数。图 3 的真机盲测另外固定了目标任务的示范预算，直接记录每档模型成功完成任务的比例。",
          [
            {
              "type": "img",
              "src": "assets/scaling/gen4.webp",
              "caption": "GEN-0 图 4。拟合目标为下游动作预测误差；将此曲线外推为真机成功率，还缺少两个指标之间经验证的映射。",
              "source": "https://generalistai.com/blog/gen-0"
            }
          ]
        ],
        [
          "同期对照 · 等量数据中的任务多样性",
          "智元 GO-1 在 2025 年 7 月比较了两个等量子集。一组集中在与测试相关的少数任务，另一组从每项任务各抽 10% 的回合。四项真机操作按步骤计分，覆盖更多任务的一组平均归一化得分高约 0.10。这个设计解释了 GEN-0 曲线中仍待区分的两件事：增加采集小时数，可能同时增加某道工序的重复次数和训练中见过的工序种类。",
          [
            {
              "type": "img",
              "src": "assets/scaling/go1.webp",
              "caption": "GO-1 图 4。四项任务为擦桌、叠短裤、倒水和做三明治。比较 10% Task 与 10% Episode 可以单独观察采样方式。",
              "source": "https://arxiv.org/html/2507.06219v1"
            }
          ]
        ]
      ],
      "exhibit": {
        "src": "assets/scaling/gen2.webp",
        "type": "img",
        "caption": "GEN-0 图 2。每幅小图对应一组任务，颜色表示预训练数据量，纵轴记录后训练过程中的动作预测误差。真机成功率另见原报告图 3。",
        "source": "https://generalistai.com/blog/gen-0",
        "section": 1
      },
      "type": "重大事件",
      "sources": [
        [
          "2025-07",
          "GO-1 · 等量数据下的任务多样性，图 5",
          "https://arxiv.org/html/2507.06219v1#S3.F5"
        ]
      ],
      "cover": {
        "src": "assets/research/generalist-ossification.webp",
        "caption": "GEN-0 图 1。横轴为预训练算力，纵轴为留出任务的动作预测误差。",
        "source": "https://generalistai.com/blog/gen-0",
        "type": "img"
      }
    },
    {
      "id": "annal-recap-training",
      "anchor": "2511.14759",
      "period": "",
      "title": "RECAP 与真机强化学习后训练",
      "lane": "a",
      "members": [
        "2511.14759",
        "K99"
      ],
      "lead": "Physical Intelligence 在 2025 年 11 月 18 日的报告中，以折衣、装盒和制作咖啡研究 VLA 的部署后训练。RECAP 同时使用示范、自主执行轨迹和遥操作纠正，根据价值模型估计的动作优势更新策略。",
      "links": [
        [
          "discussion-rl.html#recap",
          "RECAP 的优势条件策略与真机对照"
        ],
        [
          "discussion-rl.html#hil",
          "精密装配的人工接管、成功判定与复位"
        ],
        [
          "#read/annal-hil-serl",
          "2024 年 · HIL-SERL 的装配工位"
        ],
        [
          "#read/annal-rlt",
          "2026 年 · RL Token 的插接评估"
        ]
      ],
      "sections": [
        [
          "折衣与装盒的两轮更新",
          "成功率按达到质量标准的回合比例计算，吞吐量按每小时合格件数计算。折衣实验的成功率先达到上限，随后动作继续加快，两轮更新合计使吞吐提高约 50%。纸盒组装的第一轮吞吐下降，第二轮才达到初始策略的约两倍。单轮差值与两轮累计收益在这一任务上甚至方向相反。",
          [
            {
              "type": "img",
              "src": "assets/rl/recap.webp",
              "caption": "RECAP 图 9，纸盒组装子图。横轴区分初始策略与两次更新，纵轴统计单位时间内成功完成的数量。",
              "source": "https://arxiv.org/html/2511.14759v1"
            }
          ]
        ],
        [
          "为什么两轮更新会给出不同结果",
          "一次接管既能挽救眼前回合，也改变下一轮可用的训练数据。纸盒装配在第一轮的吞吐下降，说明成功率、返工次数和动作速度要按轮记录；只取初始值与最终值会遗漏中间退步。",
          [
            {
              "src": "assets/yearbook-media/recap-training-14-3.webp",
              "caption": "RECAP 论文中的咖啡制作、折衣和纸盒装配。各项任务的完成条件和耗时分别记录。",
              "source": "https://arxiv.org/html/2511.14759v1",
              "type": "img"
            }
          ]
        ]
      ],
      "sources": [],
      "exhibit": {
        "src": "https://website.pi-asset.com/pi06star/intervention_example.mp4",
        "type": "video",
        "caption": "RECAP 采集过程中的人工接管。操作者纠正当前动作，纠正片段与自主执行记录共同用于下一轮训练。",
        "source": "https://www.pi.website/blog/pistar06",
        "section": 0,
        "poster": "assets/yearbook-media/recap-training-vid-8.webp"
      },
      "type": "阶段热点",
      "cover": {
        "src": "assets/yearbook-media/recap-training-14-6.webp",
        "caption": "RECAP 图 5。双臂实验台旁列出了策略可见的相机视角。",
        "source": "https://arxiv.org/html/2511.14759v1",
        "type": "img"
      }
    },
    {
      "id": "annal-bmw-line",
      "anchor": "K35",
      "period": "",
      "title": "Figure 02 在 BMW 工厂的钣金装载试点",
      "lane": "i",
      "members": [
        "M-fig-bmwagreement",
        "K35",
        "K78"
      ],
      "lead": "2025 年 11 月 19 日，Figure 公布在 BMW 美国工厂开展的 11 个月试点。Figure 02 从料架取出钣金件，调整姿态并放入定位夹具，后续工序由生产线完成。",
      "links": [
        [
          "companies/fig.html#ch-K35",
          "Figure 的产线试验与演示"
        ],
        [
          "discussion-companies.html#figure",
          "Figure、Sunday 与智元的部署记录"
        ]
      ],
      "sections": [
        [
          "供应商的作业记录",
          "Figure 报告约 1,250 小时运行时间，累计处理超过 9 万件钣金部件。项目另设 37 秒装载周期和每班零接管两项目标。披露的累计件数不能还原每班的周期分布，判断是否达到接管目标也需要逐班记录。",
          [
            {
              "src": "assets/bmw.mp4",
              "caption": "Spartanburg 工厂。Figure 02 从料架取件，转身后把钣金件放入定位夹具。",
              "source": "https://www.figure.ai/news/production-at-bmw",
              "type": "video",
              "poster": "assets/bmw.webp"
            }
          ]
        ],
        [
          "客户确认与后续试点",
          "2026 年 2 月 27 日，BMW 回顾美国项目，确认搬运超过 9 万件。客户提到的约三万辆汽车指相关生产线涉及的整车数量，机器人直接完成的工序是钣金装载。BMW 同日说明德国试点计划，美国工厂的累计工作量仍按原地点归档。",
          []
        ],
        [
          "怎样计算一次完整的装载循环",
          "Figure 02 从供料位置取出钣金件，搬至夹具并定位，随后产线继续加工。客户披露的整车数按相关生产线统计，供应商的搬运件数按机器人处理的部件统计。停机、重新取件和夹具未验收是否另计，决定了这组累计数字能否还原班次表现。Figure 还公布了长期作业后手部的磨损照片。更换指面、停机检修所占的时间，也会影响整班产量。",
          [
            {
              "src": "assets/yearbook-media/bmw-line-15-6.webp",
              "caption": "Figure 在 BMW 试点回顾中公布的手部特写。反复搬运钣金件后，手指表面的磨损成为维护问题。",
              "source": "https://www.figure.ai/news/production-at-bmw",
              "type": "img"
            }
          ]
        ]
      ],
      "type": "阶段热点",
      "cover": {
        "src": "assets/yearbook-media/bmw-line-15-0.webp",
        "caption": "Figure 02 在 BMW 试点后留下的手部磨损。Figure 在回顾中将其列为硬件改进依据。",
        "source": "https://www.figure.ai/news/production-at-bmw",
        "type": "img"
      }
    },
    {
      "id": "annal-gen-one",
      "anchor": "G01",
      "period": "",
      "title": "GEN-1 能否连续完成包装与维护任务？",
      "lane": "a",
      "members": [
        "G01",
        "K30"
      ],
      "lead": "Generalist 于 2026 年 4 月 2 日发布 GEN-1。团队针对三项任务分别调整了模型，测试机器人能否反复维护扫地机器人、折纸盒和给手机装盒。报告同时给出成功率、完成速度和操作中断后的恢复表现。",
      "links": [
        [
          "companies/gen.html#research-6",
          "GEN-1 的可靠性与恢复实验"
        ],
        [
          "discussion-companies.html#models",
          "任务适配与模型对比"
        ]
      ],
      "sections": [
        [
          "任务适配后的成功率",
          "GEN-1 的预训练数据超过 50 万小时，三项配置各使用约一小时目标机器人数据。按团队选定的任务与比较设置，平均成功率从 64% 升至约 99%。两代模型同时改变了预训练、后训练与推理方法，这一比较估计的是整套系统的变化。"
        ],
        [
          "连续执行的观测尺度",
          "团队另外公布了连续折 T 恤 86 次、折盒超过 200 次和装积木超过 1,800 次的记录。长录像保留了动作节奏与重复操作的过程。这些次数分别来自不同任务，既不是上述三项测试的合并分母，也不能直接折算为包含补料、复位和停机的每班产量。",
          [
            {
              "src": "https://generalistai.com/assets/pages/blog/gen-1/assets/generalist-gen1-speed-phone-pack-1x.mp4",
              "caption": "GEN-1 的手机装盒测试，原速播放。包装盒和手机分别送到机械臂面前。",
              "source": "https://generalistai.com/blog/gen-1",
              "type": "video"
            }
          ]
        ],
        [
          "连续操作记录中的恢复动作",
          "以折盒为例，第一次没把盒舌插入并不立即等于整盒报废。允许重新抓取或再次压合时，最终成功率与单次尝试的成功率有不同分母。连续录像保留了动作间的时间间隔，评价节拍时还要保留重试所用的时间。",
          [
            {
              "src": "https://generalistai.com/assets/pages/blog/gen-1/assets/generalist-gen1-vacuum-repair-50x.mp4",
              "caption": "扫地机器人维护演示，原片加速 50 倍。评估实际用时须采用报告中的原速计时。",
              "source": "https://generalistai.com/blog/gen-1",
              "type": "video"
            }
          ]
        ]
      ],
      "exhibit": {
        "src": "assets/research-media/model/gen1-three-tasks.webp",
        "type": "img",
        "caption": "三项任务在不同模型配置下的比较。按 Generalist 发布文图 1–3 重绘。",
        "source": "https://generalistai.com/blog/gen-1"
      },
      "type": "重大事件",
      "cover": {
        "type": "video",
        "src": "https://generalistai.com/assets/pages/blog/gen-1/assets/generalist-gen1-box-folding-handheld-1x.mp4",
        "caption": "GEN-1 原速折盒。两只夹爪依次压折纸板，纸盒成形后再将盒舌插入。",
        "source": "https://generalistai.com/blog/gen-1",
        "poster": "assets/company-films/gen-1-box.jpg"
      }
    },
    {
      "id": "annal-future-state",
      "anchor": "2604.15483",
      "period": "",
      "title": "π₀.₇ 的视觉子目标与复杂指令",
      "lane": "a",
      "members": [
        "2601.16163",
        "2602.15922",
        "2604.15483",
        "K52"
      ],
      "lead": "4 月 16 日，Physical Intelligence 公开 π₀.₇ 报告。生成模型先给出目标画面，动作策略再把当前观测与该画面对照。",
      "links": [
        [
          "discussion-world-models.html#pi07",
          "π₀.₇ 的视觉子目标"
        ],
        [
          "discussion-world-models.html#giga",
          "Giga 系列的预测信号"
        ],
        [
          "#read/annal-ramp",
          "2 月 · GigaBrain 的同骨干强化学习实验"
        ]
      ],
      "sections": [
        [
          "π₀.₇ 的视觉子目标",
          "处理“拿起最大盘子里的水果”时，图像模型先根据当前视野与指令生成目标画面，动作策略再根据当前观测与目标图控制夹爪。4 月 16 日报告的图 10 对同一策略切换目标图输入。按柱高读取，复杂指令组的平均成功率约从 36% 升至 64%，普通指令组有无目标图均超过 90%。",
          [
            {
              "type": "img",
              "src": "assets/world-models/pi07-instructions.webp",
              "caption": "π₀.₇ 图 10。对照纯黄和黄底斜纹两根柱。左组是普通指令，右组是复杂指令。右图给出测试桌面。",
              "source": "https://arxiv.org/html/2604.15483v1#S8.F10"
            }
          ]
        ],
        [
          "双臂折衣的目标图",
          "衣物没有固定形状。同一条“折好上衣”的指令可以对应许多布料与夹爪位置。叠衣原图将当前观测和生成的中间目标放在一起；前一节的指令消融则在相同策略下改变目标图输入，两者提供不同层次的证据。",
          [
            {
              "src": "https://website.pi-asset.com/pi07/ur5_shirt_folding_with_goal_overlay_labeled_compressed.mp4",
              "caption": "UR5e 自主叠衣。画面同时显示当前操作与模型生成的下一阶段目标。",
              "source": "https://www.pi.website/blog/pi07",
              "type": "video",
              "poster": "assets/yearbook-media/future-state-vid-6.webp"
            }
          ]
        ]
      ],
      "sources": [],
      "exhibit": {
        "src": "assets/world-models/pi07.webp",
        "type": "img",
        "caption": "π₀.₇ 图 3。双臂叠衣的当前观测与视觉子目标。目标图指定衣物与夹爪的预期位置，动作策略据此生成控制指令。",
        "source": "https://arxiv.org/html/2604.15483v1",
        "section": 1
      },
      "type": "阶段热点",
      "cover": {
        "src": "assets/yearbook-media/future-state-17-4.webp",
        "caption": "π₀.₇ 论文列出的移动操作平台与固定式双臂机器人。",
        "source": "https://arxiv.org/html/2604.15483v1",
        "type": "img"
      }
    },
    {
      "id": "annal-waic-26",
      "anchor": "WAIC2026",
      "period": "2026.07.17–07.20",
      "title": "WAIC 2026 的多机工序与触觉采集设备",
      "lane": "i",
      "members": [
        "WAIC2026"
      ],
      "lead": "2026 年 7 月 17–20 日，上海世界人工智能大会的机器人展品涵盖拆垛、搬运、码放、装配与操作数据采集。本届已核实 54 条具名参与记录，资料分别来自现场报道、企业自述和展会文件。",
      "links": [
        [
          "atlas.html#waic-2026",
          "本届参展方与展品"
        ],
        [
          "discussion-tactile.html#data",
          "触觉示范采集接口"
        ]
      ],
      "sections": [
        [
          "搬运与操作的工序组合",
          "银河通用展示拆垛、搬运和码放，优艾智合展示隙锋与移动机器人协同，乐聚以工厂生产线为演示场景。展品将移动底盘与机械臂组合起来。展期内展示的工序顺序可以核对，工厂长期运行的节拍和停机情况则需另查客户记录。",
          [
            {
              "src": "assets/yearbook-media/waic-26-18-7.webp",
              "caption": "智元展台的茶艺演示。茶具的初始位置与操作顺序都能从现场布置中辨认。新华社记者方喆摄。",
              "source": "https://www.news.cn/photo/20260718/0e1550682c864824bbda0ab73cdb09f9/c.html",
              "type": "img"
            }
          ]
        ],
        [
          "接触信号的采集",
          "据千觉会后材料，XTac UMI G1 与 VTLA 用于双臂折盒、耳机装配等展示。戴盟介绍了水果装盒、笔袋收纳及操作数采，现场报道还记录了华威科的 UMI 触觉夹爪。上届目录有 18 条记录，本届有 54 条。两届的入录依据是各自可核实的资料，不能用记录数推算参展企业的同比增幅。"
        ],
        [
          "多机系统的交接界面",
          "搬运平台抵达工位后，机械臂仍要确认货物朝向、可抓位置和交接完成条件。两台设备同场出现只能定位参展事实；连续作业还取决于上一工序交付的姿态是否落在下一设备的可接受范围内。",
          [
            {
              "src": "assets/yearbook-media/waic-26-18-11.webp",
              "caption": "临界点 AGILINK 现场制作气球玩具。两只手要在气球形变时维持夹持。新华社记者方喆摄。",
              "source": "https://www.news.cn/photo/20260718/0e1550682c864824bbda0ab73cdb09f9/c.html",
              "type": "img"
            }
          ]
        ]
      ],
      "type": "重大事件",
      "cover": {
        "src": "assets/yearbook-media/waic-26-18-10.webp",
        "caption": "2026 年 7 月 18 日，上海 WAIC 现场的物品分拣演示。新华社记者方喆摄。",
        "source": "https://www.news.cn/photo/20260718/0e1550682c864824bbda0ab73cdb09f9/c.html",
        "type": "img"
      }
    },
    {
      "id": "annal-one-demo",
      "anchor": "G15",
      "period": "2026 年 7–8 月",
      "title": "GEN-1.5 的单次示范与上下文学习",
      "lane": "a",
      "members": [
        "2403.19578",
        "2408.15980",
        "2607.20033",
        "K61",
        "S01",
        "G15",
        "K32"
      ],
      "lead": "2026 年 7–8 月，HOST、Skild S1 与 GEN-1.5 相继研究通过示范指定操作。GEN-1.5 的拉笔袋实验给出了具体接口：操作者用手持夹爪固定袋身、拉动拉环，机器人同时读取示范中的观测和动作，以及自己当前的相机画面。",
      "links": [
        [
          "discussion-icl.html#gen15",
          "一次示范与少步适配"
        ],
        [
          "discussion-icl.html#entangle",
          "Entangle 的人类示范、真机执行与配对消融"
        ],
        [
          "#read/annal-entangle",
          "11 月 · Entangle 的指定路径测试"
        ]
      ],
      "sections": [
        [
          "十项短任务的两种适配设置",
          "Generalist 于 8 月 19 日发布的实验中，每项任务给一条 3–12 秒示范，模型权重固定，平均成功率为 59%。每项改用约 50 条示范并做十步参数更新，平均成功率为 83%。后者增加了示范数量，也改变了更新方式，两项因素的独立效应在这组比较中无法分离。",
          [
            {
              "type": "video",
              "src": "https://generalistai.com/assets/pages/blog/gen-1.5/assets/videos/top_down_robot_unzip.mp4",
              "caption": "GEN-1.5 在真机上执行同一任务。",
              "source": "https://generalistai.com/blog/gen-1.5",
              "poster": "assets/icl-study/gen-robot.webp"
            }
          ]
        ],
        [
          "目标选择与动作顺序",
          "较早的 ICRT 实验让机器人根据示范选择目标碗。取放测试中，仅拿起正确物体得半分，正确放置才得满分。因此，该实验的平均得分与 GEN-1.5 的整项成功率不能直接并列。若要检验机器人是否学到示范中的做法，可以让最终目标相同，只替换路径或子步骤顺序。",
          [
            {
              "src": "assets/s1.webp",
              "caption": "Skild S1 的示范条件实验。不同的示范可以给相同工作台指定不同的操作目标。",
              "source": "https://www.skild.ai/blogs/s1",
              "type": "img"
            }
          ]
        ]
      ],
      "exhibit": {
        "src": "https://generalistai.com/assets/pages/blog/gen-1.5/assets/videos/top_down_human_unzip.mp4",
        "type": "video",
        "caption": "GEN-1.5 的输入示范。操作者用一侧手持夹爪固定笔袋，另一侧夹住拉环并拉开拉链。",
        "source": "https://generalistai.com/blog/gen-1.5",
        "poster": "assets/icl-study/gen-human.webp"
      },
      "type": "阶段热点",
      "sources": [],
      "cover": {
        "src": "assets/icl-study/hostfig.webp",
        "caption": "同期的 HOST 研究使用人类示范视频。GEN-1.5 的笔袋实验另有手持夹爪的动作记录。",
        "source": "https://arxiv.org/html/2607.20033v1",
        "type": "img"
      }
    },
    {
      "id": "annal-motion-agent",
      "anchor": "2609.24170",
      "period": "",
      "title": "GPT-6 Astra 的机器人运动接口与执行评测",
      "lane": "a",
      "members": [
        "2209.07753",
        "2310.11604",
        "K92",
        "2609.12541",
        "2609.24170"
      ],
      "lead": "早期机器人 Agent 通常选择已有技能，或编写调用运动库的程序。2026 年 9 月的研究直接向 GPT-6 Astra 提供相机画面与任务要求，由模型给出末端目标和夹爪指令，再交由动作转换模块和底层控制器执行。",
      "links": [
        [
          "discussion-agents.html#astra",
          "Astra 的仿真与真机协议"
        ],
        [
          "discussion-agents.html#pigey",
          "Pigey 的记忆任务与真机录像"
        ]
      ],
      "sections": [
        [
          "7 月的另一类接口 · 保留被遮挡前的桌面布局",
          "Pigey 让模型先看桌面，遮挡相机后由人打乱物体，再调用冻结的 π₀.₅ 或已有技能恢复原布局。另一项任务要求按先前演示的顺序移动物体。两项真机任务各做五次，完整系统各成功五次，单独使用同一 π₀.₅ 各成功零次。实验一起引入了记忆、规划、验证和重试，无法单独估计其中某个模块的贡献。Astra 随后研究直接生成末端目标，改变的则是上层模型与运动控制器的接口。"
        ],
        [
          "同一接口下的仿真比较",
          "9 月 21 日提交的《An Unexpected Robot Policy》使用 42 项任务，每个模型在每项任务上运行 50 次。Astra 平均成功率为 22.48%，GPT-5.5 为 0.88%。其中，Astra 按语言要求堆叠方块的成功率为 40%，插管为 0%。两项任务共享 RGB 观测和离散末端目标接口，但对接触位置精度的要求不同。",
          [
            {
              "type": "img",
              "src": "assets/agent-miss.webp",
              "caption": "RoboDojo 图 3(d)。三个相机视角记录了同一次仿真试验，夹爪错过传送带上的移动目标。",
              "source": "https://arxiv.org/html/2609.24170v1"
            }
          ]
        ],
        [
          "提前终止的真机试验",
          "设备受损后，作者提前终止了真机评测。保留的 33 次诊断覆盖 12 项任务，只有一次叠碗完整成功，各任务留下 1–4 次试验。停止规则改变了任务与初态的取样，1/33 适合用来描述保留记录，难以作为所有任务的总体成功率估计。",
          [
            {
              "type": "video",
              "src": "https://media.luminis-sim.com/media/report/gpt-6-astra/robodojo-real/piper/stack_bowls/trial_8.mp4",
              "caption": "真机叠碗。Piper 的第 8 次试验是保留的 33 次诊断记录中唯一完整成功的一次。",
              "source": "https://arxiv.org/html/2609.24170v1",
              "poster": "assets/agent-demo-bowls.webp"
            },
            {
              "src": "https://openai.robocurve.org/gpt-6-astra/video/bowl-astra-vs-fable51-cost.mp4",
              "caption": "Robocurve 的取碗对照录像。图中同时显示两种模型在执行过程中的推理开销。",
              "source": "https://openai.robocurve.org/gpt-6-astra/",
              "type": "video",
              "poster": "assets/yearbook-media/motion-agent-vid-2.webp"
            }
          ]
        ]
      ],
      "type": "阶段热点",
      "sources": [
        [
          "2026-07",
          "Pigey · 冻结动作策略的真机记忆测试",
          "https://arxiv.org/html/2607.21725v1"
        ]
      ],
      "cover": {
        "src": "assets/astra.webp",
        "caption": "Robocurve 的双任务真机研究。其试验平台和后文 RoboDojo 的仿真任务集分别计分。",
        "source": "https://openai.robocurve.org/gpt-6-astra/",
        "type": "img"
      }
    },
    {
      "id": "annal-rsi",
      "anchor": "2609.38905",
      "period": "2026 年 9–11 月",
      "title": "机器人递归自我改进中的经验保存与策略更新",
      "lane": "a",
      "members": [
        "D28",
        "K89",
        "K90",
        "K91",
        "2609.38905",
        "2610.35604",
        "2611.06654",
        "2611.06768",
        "2611.34675",
        "2611.36868"
      ],
      "lead": "2026 年秋季，多支团队以 RSI 描述部署后的改进。不同工作实际保留下来的对象各异：有的是下一次可调用的技能程序，有的是成功与失败轨迹，有的是利用新轨迹更新后的模型参数。",
      "links": [
        [
          "discussion-rl.html#rsi",
          "持续部署与人工成本"
        ],
        [
          "discussion-agents.html#pyrua-real",
          "把执行经验保存为技能"
        ]
      ],
      "sections": [
        [
          "程序修订与参数更新",
          "9 月的 RoboDojo 报道列出硅基伙伴参赛，并介绍了穹彻智能的 RoboRSI 与星尘智能的 SmoothRL。前者使用多个 Agent 修改技能程序，后者在异步控制中仅用实际执行的动作更新策略。11 月公开的 PyRUA-REAL 则把真机探索经验写成可再次调用的技能。报道日期能确定团队公开活动的时间，企业注册时间需另查登记资料。",
          [
            {
              "src": "https://dagroup-pku.github.io/PyRUA-Lean/real/media/tic-1.mp4?v=15",
              "caption": "PyRUA-REAL 的井字棋回合。棋盘状态随每步落子变化，技能程序决定机器人下一步调用的操作。",
              "source": "https://dagroup-pku.github.io/PyRUA-Lean/real/",
              "type": "video",
              "poster": "assets/agent-pyrua-real-poster.webp"
            }
          ]
        ],
        [
          "EmbodiRSI 的跨轮比较",
          "9 月 30 日公开的 EmbodiRSI 在三个场景、十四个子任务中考察两轮模拟更新，成功率由 50.4% 升至 83.5%。真机适配另用少量机器人轨迹及模拟数据，两种真机方案分别报告 75.0% 和 83.1%。前一条曲线描述模拟训练过程，后两项是各自配置下的真机结果。",
          [
            {
              "src": "assets/yearbook-media/rsi-21-3.webp",
              "caption": "EmbodiRSI 图 2。监测器定位失败环节，系统在重建场景中生成恢复经验，供下一轮策略更新。",
              "source": "https://arxiv.org/html/2609.38905v1",
              "type": "img"
            }
          ]
        ],
        [
          "下一轮继承了什么",
          "程序修订留下可复用的步骤，参数更新留下新的策略权重。复现实验时还需记录每轮从哪里复位、失败片段是否由人筛选、下一轮是否重用原测试初态。否则成功率跨轮上升可能同时包含试题复用和操作能力变化。",
          [
            {
              "src": "assets/yearbook-media/rsi-21-9.webp",
              "caption": "附录中的真机执行序列。各行对应不同适配条件下的示例回合。",
              "source": "https://arxiv.org/html/2609.38905v1",
              "type": "img"
            }
          ]
        ]
      ],
      "type": "阶段热点",
      "cover": {
        "src": "assets/yearbook-media/rsi-21-4.webp",
        "caption": "EmbodiRSI 图 3。上下两行分别是真机实验和对应的仿真场景。",
        "source": "https://arxiv.org/html/2609.38905v1",
        "type": "img"
      }
    },
    {
      "id": "annal-site-simulation",
      "anchor": "K63",
      "members": [
        "K63"
      ],
      "period": "",
      "title": "X2Real 的分层任务与虚实对齐评测",
      "lead": "2026 年 10 月，自变量公布 X2Real。团队将策略放在分层任务中，以真机结果为参照检查模拟评测。",
      "lane": "a",
      "type": "阶段热点",
      "sections": [
        [
          "44 个任务中的策略对照",
          "团队披露的范围为 44 个分层任务，报告虚实相关系数 0.84。这个数依赖被测策略与任务的选择；若只保留容易任务，成绩集中在上限，排序会变得难以区分。",
          [
            {
              "src": "https://x2robot.com/pages/x2real_en/assets/media/hero.mp4",
              "caption": "自变量发布的 X2Real 评测录像。片中展示多种任务的桌面与相机布置。",
              "source": "https://www.x2robot.com/about",
              "type": "video",
              "poster": "assets/yearbook-media/site-simulation-22-3.webp"
            }
          ]
        ],
        [
          "排名与单次判断",
          "用模拟成绩挑选下一轮上机的策略，关心候选策略的相对顺序。若希望预先拦下某次会失败的操作，还要对齐该回合的初态，并核对模拟和实体是否在相同阶段出错。汇总相关系数不能还原逐回合的混淆矩阵。",
          [
            {
              "src": "assets/yearbook-media/site-simulation-x-8.webp",
              "caption": "按形状分拣。抓起物体后，策略还要选对容器，才能完成这一回合。",
              "source": "https://x2robot.com/pages/x2real_en/",
              "type": "img"
            }
          ]
        ]
      ],
      "links": [
        [
          "discussion-simulation.html#evaluation",
          "从 SIMPLER 到场景重建的实验对照"
        ],
        [
          "discussion-simulation.html#robodojo",
          "RoboDojo 的分步计分与任务录像"
        ],
        [
          "#read/annal-robodojo",
          "7 月 · RoboDojo 的基准与任务计分"
        ],
        [
          "#read/annal-ge-sim",
          "GE-Sim 2.0 的逐回合对照"
        ]
      ],
      "sources": [],
      "cover": {
        "src": "assets/yearbook-media/site-simulation-x-6.webp",
        "caption": "X2Real 任务库中的微波炉操作场景。开门、放入物体与关闭炉门可以分别检查。",
        "source": "https://x2robot.com/pages/x2real_en/",
        "type": "img"
      }
    },
    {
      "id": "annal-parallel-simulation",
      "anchor": "K28",
      "members": [
        "K28"
      ],
      "period": "",
      "title": "Steel 刚体求解器的并行吞吐测试",
      "lead": "2026 年 11 月，Skild AI 与 NVIDIA 公布接入 Newton 的刚体求解器 Steel，以相同显卡比较不同批量下的物理计算吞吐。",
      "lane": "i",
      "type": "阶段热点",
      "sections": [
        [
          "11 月 · Steel 计时到哪一步",
          "Skild AI 与 NVIDIA 将 Steel 接入 Newton，在同一张 RTX PRO 6000 Blackwell 上比较推进刚体物理时间步的吞吐。各求解器取各自最优批量，20 项单任务测试中有 19 项快于 PhysX，吞吐比的几何平均为 3.8。若要估算一个视觉操作策略能提前多久完成训练，还需计入相机渲染、策略推理、复位及达到相同策略成绩所需的总步数。",
          [
            {
              "type": "video",
              "src": "https://assets.skild.ai/site/v1/blog/fp-1a8dae8895300d67965f/hydro-panda-compliant-grasp-v2.mp4",
              "caption": "Steel 团队的柔顺接触抓取演示。正文的吞吐比取自单独计时的刚体测试。",
              "source": "https://www.skild.ai/blogs/steel",
              "poster": "assets/simulation-media/steel.webp"
            }
          ]
        ],
        [
          "物理步数怎样换算为训练时间",
          "相机渲染、策略前向计算和重置不会随求解器等比例加速。要把单步吞吐换算为训练一项技能所需的小时数，还需在相同观测、任务和成功门槛下计量完整循环。",
          [
            {
              "src": "https://assets.skild.ai/site/v1/blog/fp-1a8dae8895300d67965f/coupling-franka-cable.mp4",
              "caption": "Franka 搬运线缆。Steel 求解机械臂的刚体运动，线缆形变由另一套求解器计算。",
              "source": "https://www.skild.ai/blogs/steel",
              "type": "video",
              "poster": "assets/yearbook-media/parallel-simulation-23-3.webp"
            }
          ]
        ]
      ],
      "links": [
        [
          "discussion-simulation.html#industry",
          "Steel 的测试条件与求解器计时"
        ],
        [
          "discussion-world-models.html#supermimic",
          "SuperMimic 的训练曲线、动作库与真机迁移"
        ],
        [
          "#read/annal-supermimic",
          "10 月 · SuperMimic 的另一种计算口径"
        ]
      ],
      "sources": [],
      "cover": {
        "src": "https://assets.skild.ai/site/v1/blog/fp-1a8dae8895300d67965f/teaser.mp4",
        "caption": "Steel 同时模拟不同机器人和场景。各环境的刚体数与接触点数可以不同。",
        "source": "https://www.skild.ai/blogs/steel",
        "type": "video",
        "poster": "assets/yearbook-media/parallel-simulation-23-1.webp"
      }
    },
    {
      "id": "annal-store-pilot",
      "anchor": "K58",
      "period": "2026 年 11 月",
      "title": "上海药房与便利店的机器人作业试点",
      "lane": "i",
      "members": [
        "K60",
        "K57",
        "K58"
      ],
      "lead": "2026 年秋，银河通用与智元分别披露上海营业门店中的机器人试验。药房案例考察人员与机器协同拣货，便利店案例连续运行六台 G2，以整机为单位设置考核。",
      "links": [
        [
          "companies/agi.html#research-2",
          "智元的门店试验"
        ],
        [
          "discussion-companies.html#systems",
          "整机公司的客户与验收口径"
        ]
      ],
      "sections": [
        [
          "药房协作与便利店运行",
          "银河通用于 9 月 28 日披露老百姓大药房门店的协作拣货。智元于 10 月 29 日公开 GO-3 Preview 的基准结果，随后在 11 月 6 日披露门店运行记录。公开资料未将每次现场操作与某一模型版本逐条对应，线上基准成绩也未计入门店考核。在便利店，补货需要先发现空位，再把对应商品移上货架。",
          [
            {
              "src": "assets/yearbook-media/store-pilot-24-21.webp",
              "caption": "G2 在货架前操作商品。一次取货只是整笔订单的一部分。",
              "source": "https://www.agibot.com/news/newsroom/post-134",
              "type": "img"
            }
          ]
        ],
        [
          "六台 G2 的 24 小时试验",
          "按智元披露，试验发生在 11 月 2–3 日。六台机器人合计完成 1,730 项任务，四台通过考核。任务总数属于机群，通过数属于单机，二者均不包含店员协助所用的时间。估计净节约工时，还需同类门店原有的人工作业记录。",
          [
            {
              "src": "assets/yearbook-media/store-pilot-24-22.webp",
              "caption": "智元记录的台面清洁任务。门店统计中，这类作业与顾客互动分别计数。",
              "source": "https://www.agibot.com/news/newsroom/post-134",
              "type": "img"
            }
          ]
        ],
        [
          "门店的一次任务从哪里开始",
          "机群任务总数会受到补货频率、订单拆分及营业时段影响。六台中四台通过考核，说明单机结果也有差异。若与原有人工作业比较，应把理货、异常商品处理和远程协助计入同一时间窗口。",
          [
            {
              "type": "img",
              "src": "assets/shop.webp",
              "caption": "智元公布的货架作业现场。货架前的空间同时供机器人、店员与顾客通行。",
              "source": "https://www.agibot.com/news/newsroom/post-134"
            }
          ]
        ]
      ],
      "type": "阶段热点",
      "cover": {
        "src": "assets/yearbook-media/store-pilot-24-20.webp",
        "caption": "上海便利店试验现场。G2 面向货架作业，画面取自智元发布的试验记录。",
        "source": "https://www.agibot.com/news/newsroom/post-134",
        "type": "img"
      }
    },
    {
      "id": "annal-touch",
      "anchor": "2611.23961",
      "period": "2026 年 11 月",
      "title": "触觉反馈在操作策略与示范采集中的应用",
      "lane": "a",
      "members": [
        "2005.14679",
        "2410.24090",
        "M-dai-infinity",
        "2611.23961",
        "2611.26744",
        "K68"
      ],
      "lead": "插接或翻页时，相机可以观测目标的大致位置，指尖传感器则能记录接触发生的时刻及接触后的形变。到 2026 年下半年，这类信号已经同时用于策略执行、接触预测和示范采集。",
      "links": [
        [
          "discussion-tactile.html#policies",
          "触觉预训练与动作反馈"
        ],
        [
          "companies/qian.html#research-3",
          "XTac-UMI G1 的数据接口"
        ],
        [
          "#read/annal-trex",
          "6 月 · T-Rex 翻页实验"
        ],
        [
          "discussion-companies.html#suppliers",
          "触觉采集设备与数据交付"
        ]
      ],
      "sections": [
        [
          "3DTouch 的真机对照",
          "11 月 18 日公开的 3DTouch 将触觉与三维几何关系一同输入操作策略。完整系统的成功率比对应 VLA 高 42 个百分点，比所比较的最强替代方案高 20 个百分点。两组差异测量的是完整配置的表现，触觉信号自身的贡献须由固定几何输入和训练条件的消融估计。",
          [
            {
              "src": "assets/yearbook-media/touch-25-2.webp",
              "caption": "3DTouch 图 2。触觉信号与手指所在的空间位置对齐，再进入动作预测。",
              "source": "https://arxiv.org/html/2611.23961v1",
              "type": "img"
            }
          ]
        ],
        [
          "带触觉的手持示范",
          "戴盟公开了含触觉记录的 Daimon-Infinity 数据集。千觉的 XTac-UMI G1 在同一采集端记录腕部视野、夹爪开合与指尖触觉，支持单手和双手配置。训练时能否利用一次接触，取决于形变观测能否与当时的末端动作对应。设备发布、可用数据量和客户采购分别有各自的资料来源。",
          [
            {
              "type": "video",
              "src": "https://www.xenserobotics.com/storage/file/20260627/3e0ad639f3f5111c42fee3cf2f66f527.mp4",
              "caption": "千觉公布的 XTac-UMI G1 手持采集演示。产品页未注明影片首次公开日期。",
              "source": "https://www.xenserobotics.com/zh/product/392224/detail/20",
              "poster": "assets/company-films/qian.jpg"
            },
            {
              "src": "assets/research-media/touch/dai-sample.webp",
              "caption": "戴盟公开的示范样本。抓取、搬运与放下各阶段同时记录夹爪开度和接触信号。",
              "source": "https://github.com/dmrobot-admin/Daimon-Infinity",
              "type": "img"
            }
          ]
        ]
      ],
      "type": "阶段热点",
      "sources": [],
      "cover": {
        "src": "assets/yearbook-media/touch-25-1.webp",
        "caption": "3DTouch 图 1。图中对照仅使用二维视觉的策略与加入三维位置和触觉的策略。",
        "source": "https://arxiv.org/html/2611.23961v1",
        "type": "img"
      }
    },
    {
      "id": "annal-robodojo",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "RoboDojo 发布仿真与真机双臂操作基准",
      "lead": "RoboDojo 首版公布 42 项仿真任务与 18 项真机任务。两套任务分别抽样、复位和计分；叠碗等共有项目提供了少数可以直接对读的工序。",
      "sections": [
        [
          "42 项仿真任务怎样抽样",
          "Isaac Sim 中，任务分为泛化、记忆、精细操作、长程操作和开放任务。8 项开放任务留作测试。论文对每个种子、每项任务运行 50 回合，共 2,100 回合；泛化组将 50 次均分给标准与随机布置。复现分拣顺序考察先前观测，插钥匙则要求接触位姿足够准确。两者分别报告，便于识别失败来自记忆还是末端控制。",
          [
            {
              "type": "video",
              "src": "https://robodojo-benchmark.com/doc/videos/tasks/imitate-sorting-sequence.mp4",
              "caption": "模仿分拣顺序 · 观察物品放入的先后，再按相同顺序分拣。",
              "source": "https://robodojo-benchmark.com/doc/sim-tasks/",
              "poster": "assets/simulation-media/dojo-sequence.webp"
            }
          ]
        ],
        [
          "18 项真机任务怎样复位",
          "ARX X5、Piper 与 Piper X 各承担六项任务，每项测试十次。评测员记录初始布局，并在下一种策略上机前恢复初始布置。三种本体承担的任务不同，比较策略时要固定本体与任务；直接用三组均分给硬件排序，会把任务差异也算进去。"
        ],
        [
          "叠碗为什么同时报告阶段分与成功率",
          "仿真要求三个碗稳定套成一摞。Piper 真机测试还规定了碗的摆放位置：在中央叠好两个碗得 0.3 分，三个叠好得 1 分。若每次都只能叠两个，阶段分已有改善，整项成功次数仍为零。下面是同一类工序的两段官方示范，九月 Astra 的 33 次诊断试验另有独立记录。",
          [
            {
              "type": "video",
              "src": "https://robodojo-benchmark.com/doc/videos/real-tasks/stack-bowls.mp4",
              "caption": "Piper 双臂的叠碗实验台。",
              "source": "https://robodojo-benchmark.com/doc/real-tasks/stack-bowls/",
              "poster": "assets/simulation-media/dojo-real.webp"
            },
            {
              "type": "video",
              "src": "https://robodojo-benchmark.com/doc/videos/tasks/stack-bowls.mp4",
              "caption": "Isaac Sim 中的标准叠碗布置。",
              "source": "https://robodojo-benchmark.com/doc/sim-tasks/stack-bowls/",
              "poster": "assets/simulation-media/dojo-sim.webp"
            }
          ]
        ]
      ],
      "links": [
        [
          "discussion-simulation.html#robodojo",
          "专题中的任务、实验条件与原始材料"
        ],
        [
          "#read/annal-motion-agent",
          "9 月 · Astra 在 RoboDojo 上的执行记录"
        ]
      ],
      "primary": {
        "date": "2026-07-05",
        "org": "RoboDojo 团队",
        "source": "https://arxiv.org/html/2607.04434v1",
        "lane": "a"
      },
      "cover": {
        "src": "assets/yearbook-media/robodojo-26-8.webp",
        "caption": "RoboDojo 图 2。仿真与真机录像按任务分组排列，叠碗可以在两边分别测试。",
        "source": "https://arxiv.org/html/2607.04434v1",
        "type": "img"
      }
    },
    {
      "id": "annal-mimicgen",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "MimicGen 从少量示范生成仿真轨迹",
      "lead": "工件在桌面上换了位置，保留原关节轨迹通常会抓空。MimicGen 研究能从一次人工操作中复用哪一段相对运动。",
      "sections": [
        [
          "对象坐标系中的动作片段",
          "装配三件式零件时，零件挪了位置，原样回放整条轨迹会抓空。MimicGen 把人工示范切成若干段，分别记录末端相对当前操作物体的运动。换一组初始位姿后，系统把各段变换到新物体的坐标系，连接各段，在仿真里执行，并保留成功轨迹。这样可以重复使用一段抓取或对齐动作，前提是任务仍可按原来的步骤完成。",
          [
            {
              "type": "video",
              "src": "https://mimicgen.github.io/resources/new_reset_dists/three_piece_assembly.mp4",
              "caption": "MimicGen 的三件式装配。仿真中的零件可以重新摆放，抓取与接合仍需按次序完成。",
              "source": "https://mimicgen.github.io/",
              "poster": "assets/simulation-media/mimic.webp"
            }
          ]
        ],
        [
          "筛选后的轨迹规模",
          "不足 200 条人工示范扩展为超过 5 万条成功轨迹，覆盖 18 项任务。轨迹数量记录了生成器在新初态上完成已知工序的次数。若新布局需要先挪开遮挡物，单纯重定位原来的抓取片段就缺了一步。",
          [
            {
              "src": "https://mimicgen.github.io/resources/new_reset_dists/stack_three.mp4",
              "caption": "三块积木依次堆叠。每次放下积木都会改变下一段轨迹的目标高度。",
              "source": "https://mimicgen.github.io/",
              "type": "video",
              "poster": "assets/yearbook-media/mimicgen-27-9.webp"
            }
          ]
        ]
      ],
      "links": [
        [
          "discussion-simulation.html#mimicgen",
          "专题中的任务、实验条件与原始材料"
        ],
        [
          "#read/annal-synthetic-demonstrations",
          "2025 年 3 月 · 双臂示范进入 GR00T N1"
        ]
      ],
      "primary": {
        "date": "2023-10",
        "org": "MimicGen 团队",
        "source": "https://mimicgen.github.io/",
        "lane": "a"
      },
      "cover": {
        "src": "assets/yearbook-media/mimicgen-mim-3.webp",
        "caption": "MimicGen 图 2。系统把示范切成抓取、转移和装配等片段，再按物体的新位置变换轨迹。",
        "source": "https://arxiv.org/html/2310.17596v1",
        "type": "img"
      }
    },
    {
      "id": "annal-dreamgen",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "DreamGen 从生成视频估计机器人动作",
      "lead": "2025 年 5 月，DreamGen 以视频模型合成操作示范。与 GR00T N1 中带有控制记录的模拟器轨迹相比，这里的动作标签还需另行估计。",
      "sections": [
        [
          "打开笔记本电脑的训练样本",
          "视频模型读取初始画面与任务指令，生成夹爪抬起屏幕的过程。研究者再根据相邻画面的变化推断对应动作，把观测和估计动作组成策略训练样本。",
          [
            {
              "type": "video",
              "src": "https://research.nvidia.com/labs/gear/videos/dreams_four_steps/method_preview.mp4",
              "caption": "DreamGen 作者的方法演示。先适配视频模型，再生成操作片段、补动作、训练策略；片中的生成视频处于数据制作阶段。",
              "source": "https://research.nvidia.com/labs/gear/dreamgen/",
              "poster": "assets/world-models/dg-poster.webp"
            }
          ]
        ],
        [
          "从画面回到实物",
          "实机开盖要求夹爪到达屏幕边缘、形成接触并克服铰链阻力。生成片段中的屏幕可以看上去已经打开，但执行可行性仍取决于动作标签与接触时刻是否一致。项目页分别给出生成片段和训练后策略的实机执行。",
          [
            {
              "src": "assets/yearbook-media/dreamgen-dn-7.webp",
              "caption": "DreamGen 图 5。作者将真机测试物品和逐项结果并列，红框标出比较范围。",
              "source": "https://arxiv.org/html/2505.12705v1",
              "type": "img"
            }
          ]
        ]
      ],
      "links": [
        [
          "discussion-world-models.html#may-2025",
          "DreamGen 的合成示范与实物执行"
        ]
      ],
      "primary": {
        "date": "2025-05",
        "org": "NVIDIA DreamGen",
        "source": "https://research.nvidia.com/labs/gear/dreamgen/",
        "lane": "a"
      },
      "cover": {
        "src": "assets/wm-dreamgen.webp",
        "caption": "DreamGen 图 2。生成的视频先经过动作标注，策略才能用这些样本训练。",
        "source": "https://arxiv.org/html/2505.12705v1",
        "type": "img"
      }
    },
    {
      "id": "annal-robotwin",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "RoboTwin 2.0 的随机化示范与双臂真机测试",
      "lead": "50 项双臂仿真任务共用一套示范生成流程。论文另选四项搬到实体桌面，考察新增的仿真示范在什么条件下起作用。",
      "sections": [
        [
          "场景与示范怎样生成",
          "RoboTwin 2.0 预先为物体标出抓取点和功能部位，让模型写出双臂操作程序，再在仿真里执行和筛选。训练时可改变背景、干扰物、照明、桌面高度和指令措辞。论文表 4 把其中四项任务搬到真机，在见过或未见过的背景上分别设置整洁和杂乱两种桌面。",
          [
            {
              "type": "video",
              "src": "https://robotwin-platform.github.io/RoboTwin2.0_video.mp4",
              "caption": "RoboTwin 2.0 作者的项目录像，包含双臂任务、示范生成与随机化场景。",
              "source": "https://arxiv.org/html/2506.18088v2",
              "poster": "assets/simulation-media/robotwin.webp"
            }
          ]
        ],
        [
          "背景和杂乱程度改变后的实机成绩",
          "只给每项任务 10 条干净的真机示范，未见背景的杂乱桌面上，四项平均成功率为 9%。再加入 1,000 条随机化的仿真示范，平均升至 42%。逐项结果并不一致。在熟悉背景的干净桌面上，叠碗从 22% 升到 64%，按铃从 36% 降到 24%。平均收益主要说明合成数据补足了部分环境变化。它还不能回答同样的采集经费如果继续投入真机，能获得多少提升。",
          [
            {
              "src": "https://robotwin-platform.github.io/doc/tasks/task_video_clean/stack_bowls_two/aloha-agilex_world.mp4",
              "caption": "双臂叠碗的标准仿真场景。真机对照另行改变桌面背景和杂乱程度。",
              "source": "https://robotwin-platform.github.io/",
              "type": "video",
              "poster": "assets/simulation-media/tw-bowls.webp"
            }
          ]
        ]
      ],
      "links": [
        [
          "discussion-simulation.html#robotwin",
          "专题中的任务、实验条件与原始材料"
        ]
      ],
      "primary": {
        "date": "2025-06-22",
        "org": "RoboTwin 团队",
        "source": "https://arxiv.org/html/2506.18088v2",
        "lane": "a"
      },
      "cover": {
        "src": "assets/yearbook-media/robotwin-29-5.webp",
        "caption": "RoboTwin 2.0 的场景随机化。桌面纹理、光照、干扰物和相机视角可以分别变化。",
        "source": "https://arxiv.org/html/2506.18088v2",
        "type": "img"
      }
    },
    {
      "id": "annal-robocasa",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "RoboCasa365 的厨房划分与虚实混合训练",
      "lead": "365 项任务共用厨房资产。论文分别改变预训练数据的配比和目标任务的训练流程，两个实验给出了不同方向的结果。",
      "sections": [
        [
          "2,500 个预训练厨房",
          "RoboCasa365 把 50 种布局和 50 种风格组合成 2,500 个预训练厨房，又保留单独的目标厨房。训练和测试都能把杯子放进柜子，但机器人在新厨房里需要重新找到把手、接近柜门，再确定杯子的落点。RoboCasa365 作者在致谢中确认，Lightwheel 为这项工作提供了仿真资产，并支持数据采集。",
          [
            {
              "type": "video",
              "src": "https://robocasa.ai/assets/videos/scene_collage.mp4",
              "caption": "RoboCasa 项目页的厨房布局录像。365 版训练与评测的具体划分见论文表 4 和附录。",
              "source": "https://arxiv.org/html/2603.04356v1",
              "poster": "assets/simulation-media/kitchen.webp"
            }
          ]
        ],
        [
          "增加生成轨迹后的负结果",
          "论文表 4 固定下游微调方案。只用 10% 的目标数据时，使用 300 项任务的人工示范预训练，平均成功率为 40.0%。加入 60 项任务的 MimicGen 轨迹后降到 35.9%。在未见过的复合任务上，下降更大，从 32.3% 到 22.7%。作者指出生成轨迹质量参差。实验直接量到的是这两种数据配比的差异，尚未单独分离轨迹质量、采样比例和任务覆盖的影响。"
        ],
        [
          "实体厨房的四项操作",
          "同一篇论文还搭了真实厨房。研究者采集 140 条真机示范，比较仅用这些示范训练，与先用 150 个模拟任务继续训练、再混合虚实数据微调。四项真机任务每项测试 20 次，表 5 报告的平均成绩从 61.8% 升至 79.8%。从台式烤箱取物放到台面由 70% 升至 100%，合上电水壶盖则维持在 70%。这一组结果检验了整套训练方案，和表 4 单独改变预训练数据配比的实验回答了不同的问题。",
          [
            {
              "type": "img",
              "src": "assets/simulation-media/kitchen-real.webp",
              "caption": "RoboCasa365 原文图 6。作者按真机的三个相机视角重新渲染仿真训练数据，以减小从模拟厨房到实体厨房的视角变化。",
              "source": "https://arxiv.org/html/2603.04356v1"
            },
            {
              "src": "https://pub-4433dcd10060475196ea5832312785f9.r2.dev/CloseElectricKettleLid.mp4",
              "caption": "仿真任务「合上电水壶盖」。真机试验也测了这项操作，两种训练方案的成功率均为 70%。",
              "source": "https://robocasa.ai/",
              "type": "video",
              "poster": "assets/simulation-media/kettle-root.webp"
            }
          ]
        ]
      ],
      "links": [
        [
          "discussion-simulation.html#robocasa",
          "专题中的任务、实验条件与原始材料"
        ]
      ],
      "primary": {
        "date": "2026-03-04",
        "org": "RoboCasa 团队",
        "source": "https://arxiv.org/html/2603.04356v1",
        "lane": "a"
      },
      "cover": {
        "src": "assets/yearbook-media/robocasa-30-3.webp",
        "caption": "RoboCasa365 图 2。相同类型的厨房设备分布在不同的橱柜、台面与动线中。",
        "source": "https://arxiv.org/html/2603.04356v1",
        "type": "img"
      }
    },
    {
      "id": "annal-polaris",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "PolaRiS 在重建桌面上比较策略排名",
      "lead": "相机拍到的画面、物体的碰撞边界和策略的适配方式，都可能改变模拟排名。PolaRiS 用相同条件下的真机试验核对这种排名。",
      "sections": [
        [
          "重建外观与碰撞几何",
          "PolaRiS 用短视频重建桌面，以 3D Gaussian Splatting 保留相机所见的外观，再为可移动物体配置碰撞几何。DROID 平台上的每个环境、每个候选策略都做 20 次真机试验。作者还在与目标环境分开的 15 个模拟环境中采集示范，给策略做少量仿真与真实数据联合微调。论文报告跨环境平均相关系数约为 0.90。这里应记录候选策略是否经历了这种微调，因为面向陌生模拟画面的适应本身就会改变排名。",
          [
            {
              "src": "https://polaris-evals.github.io/reconstruction_input_videos/environment_scan.mp4",
              "caption": "研究者环绕桌面拍摄，记录固定背景和物体的相对位置。",
              "source": "https://polaris-evals.github.io/",
              "type": "video",
              "poster": "assets/yearbook-media/polaris-pola-1.webp"
            }
          ]
        ],
        [
          "测试任务与评分规则",
          "附录表 1 的任务指令。 食物收到碗里、积木在绿托盘上堆叠、用黄海绵擦蓝柄锅、拿铁杯移到砧板上、剪刀放入大容器、胶带放入容器。表中逐项列出可得分的动作阶段。",
          [
            {
              "src": "https://polaris-evals.github.io/assets/videos/cotrain/workbench_zed_episode_0_images_merged.mp4",
              "caption": "PolaRiS 团队公布的工作台评测回合。多个视角记录同一段操作。",
              "source": "https://polaris-evals.github.io/",
              "type": "video",
              "poster": "assets/yearbook-media/polaris-pola-6.webp"
            }
          ]
        ]
      ],
      "links": [
        [
          "discussion-simulation.html#polaris",
          "专题中的任务、实验条件与原始材料"
        ],
        [
          "#read/annal-ge-sim",
          "GE-Sim 2.0 的逐回合对照"
        ]
      ],
      "primary": {
        "date": "2025-12-18",
        "org": "PolaRiS 团队",
        "source": "https://arxiv.org/html/2512.16881v1",
        "lane": "a"
      },
      "cover": {
        "src": "assets/yearbook-media/polaris-31-6.webp",
        "caption": "PolaRiS 的实体桌面与重建场景。桌面外观和可移动物体由不同环节处理。",
        "source": "https://arxiv.org/html/2512.16881v1",
        "type": "img"
      }
    },
    {
      "id": "annal-industreal",
      "period": "2023 年 5 月",
      "lane": "a",
      "members": [],
      "type": "仿真训练与真机迁移",
      "title": "IndustReal：孔位偏了 2 毫米，机器人还能把销钉插进去吗？",
      "lead": "销钉和孔的配合间隙只有 0.5–0.6 毫米。如果机械臂瞄准的位置偏了 2 毫米，销钉就可能顶在孔边。NVIDIA 研究者让机械臂在仿真中反复练习对准和插入，再把学到的控制策略直接用在真机上。",
      "sections": [
        [
          "机械臂碰到孔边以后，下一步怎么动？",
          "早期装配工位用柔顺机构吸收小幅偏差。IndustReal 也保留了底层的柔顺控制，另用强化学习训练一个策略，决定夹爪下一步往哪边移、转多少。假设销钉顶在孔边，机械臂实际到达的位置就会偏离刚才下发的目标。策略根据最新的关节角、夹爪位姿和估计的孔位，再给出下一小步调整。",
          [
            {
              "type": "img",
              "src": "assets/simulation-media/assembly-sim-real.webp",
              "caption": "图 1。上排是 Isaac Gym 中的齿轮装配，下排是 Franka 机械臂实际执行这三个步骤。",
              "source": "https://arxiv.org/html/2305.17110v1#S1.F1"
            }
          ]
        ],
        [
          "怎样让策略学会找孔？",
          "如果每次练习都从销钉已经插入一半的位置开始，策略只要往下压就能得分。作者让一部分试验从孔内开始，另一部分从孔口上方开始。随着成功率提高，逐步减少已经对准的简单情况。这样，策略从训练初期就会遇到需要自己寻找孔口的情形。"
        ],
        [
          "圆销和方销，怎样算对准？",
          "圆销绕自身轴线旋转，仍然可以插进圆孔。方销即使中心对得很准，转过 45° 后，四个角也会卡在孔外。作者在销钉表面取样，计算这些点到装配完成时销钉表面的距离，用它衡量当前姿态离目标还有多远。这样，零件的形状直接决定了哪些旋转值得纠正。"
        ],
        [
          "仿真里有一种真机做不到的“成功”",
          "仿真器计算碰撞时，两个零件的表面可能短暂重叠。销钉明明没有对准，却能挤进孔壁，离目标更近。若照常给奖励，强化学习就会鼓励这种动作。作者在训练时剔除最大穿透深度超过 1 毫米的回合，对其余回合按重叠程度降低权重。这里的 1 毫米是筛选仿真数据的阈值，和真机的孔位误差是两个量。",
          [
            {
              "type": "img",
              "src": "assets/simulation-media/peg-penetration.webp",
              "caption": "图 S16。销钉已经压进孔壁的部分在仿真中仍有坐标。颜色表示两个模型重叠的深度，单位为米。",
              "source": "https://arxiv.org/html/2305.17110v1#A0.F16"
            }
          ]
        ],
        [
          "真机试了 60 次，为什么要记两个成功数？",
          "研究者先把销钉放进夹爪，再把提供给策略的孔位坐标沿横、纵两个方向分别随机偏移最多 2 毫米。六种销钉各试 10 次。60 次里，8 次没能进入孔口，6 次进了孔却卡在中途，46 次完全插到底。作者观察到，前一类失败多与零件在夹爪中滑动有关，后一类多由销钉倾斜后楔紧造成。",
          [
            {
              "type": "img",
              "src": "assets/simulation-media/insertion.webp",
              "caption": "图 7。下排的三脚插头先沿插座表面移动，找到入口后才插入。上排展示机械臂受到人为扰动后重新将齿轮套到轴上。",
              "source": "https://arxiv.org/html/2305.17110v1#S6.F7"
            }
          ]
        ],
        [
          "从单独插入到整套装配",
          "另一组试验让机器人自己识别零件、抓起、搬运并装配。在销钉、齿轮和连接器共 120 次试验中，107 次完全装好，其中销钉为 48/60。这组试验采用实际感知和抓取产生的误差，前一组则人为扰动目标坐标。两组结果分别回答了策略在给定的定位误差下能否完成插入，以及整套系统能连续完成多少次装配。"
        ]
      ],
      "links": [
        [
          "discussion-simulation.html#industreal",
          "仿真专题 · 奖励设计、接触误差与真机对照"
        ]
      ],
      "primary": {
        "date": "2023-05-26",
        "org": "NVIDIA IndustReal 团队",
        "source": "https://arxiv.org/html/2305.17110v1",
        "lane": "a"
      },
      "cover": {
        "type": "img",
        "src": "assets/simulation-media/industreal-tasks.webp",
        "caption": "图 2。每行从左到右依次是零件、抓起、移到目标上方、完成装配。三行分别展示插销钉、套齿轮和插接头。",
        "source": "https://arxiv.org/html/2305.17110v1#S3.F2"
      },
      "sources": [
        [
          "2023-05-26",
          "插入与完整装配的分项结果 · 表 III",
          "https://arxiv.org/html/2305.17110v1#S6.T3"
        ]
      ]
    },
    {
      "id": "annal-libero-robustness",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "LIBERO-Plus 在扰动布局中复测操作策略",
      "lead": "LIBERO-Plus 沿用 LIBERO 的机械臂和动作接口，改变视角、物体布局或照明等条件，检查原任务成功率依赖哪些线索。",
      "sections": [
        [
          "一万余个扰动实例的选择",
          "测试集包含 10,030 个扰动实例。构造时去除多数策略都能完成的例子，再平衡各类扰动的样本数。因而汇总成绩描述的是经过筛选的测试分布；现场相机实际偏移的频率还需另测。",
          [
            {
              "type": "video",
              "src": "https://sylvestf.github.io/LIBERO-plus/static/videos/case_study/cam/2025_09_09-01_38_16--openvla_oft--episode=474--success=False--task=open_the_middle_drawer_of_the_cabinet_view_346_15_.mp4",
              "caption": "视角扰动 · 打开中间抽屉。OpenVLA-OFT 在此回合失败。",
              "source": "https://sylvestf.github.io/LIBERO-plus",
              "poster": "assets/simulation-media/plus-view.webp"
            }
          ]
        ],
        [
          "视角改变后，抽屉为何打不开",
          "镜头移动会同时改变夹爪、把手与桌边的投影。作者报告，部分模型在改变视角或手臂初态后从约 95% 跌到 30% 以下。宜先在同任务、同策略下比较原始和扰动布局，再追查伸手、接触、拉动分别在哪一步失效。",
          [
            {
              "src": "https://sylvestf.github.io/LIBERO-plus/static/videos/case_study/light/2025_09_11-14_40_49--openvla_oft--episode=153--success=False--task=put_both_moka_pots_on_the_stove_light_11.mp4",
              "caption": "照明扰动下，OpenVLA-OFT 未能把两把摩卡壶都放上炉灶。",
              "source": "https://sylvestf.github.io/LIBERO-plus/",
              "type": "video",
              "poster": "assets/simulation-media/plus-light.webp"
            }
          ]
        ]
      ],
      "links": [
        [
          "discussion-simulation.html#libero-robustness",
          "专题中的任务、实验条件与原始材料"
        ]
      ],
      "primary": {
        "date": "2025-10-15",
        "org": "LIBERO-Plus 团队",
        "source": "https://arxiv.org/html/2510.13626v1",
        "lane": "a"
      },
      "cover": {
        "src": "assets/yearbook-media/libero-robustness-33-9.webp",
        "caption": "LIBERO-Plus 的相机扰动。抽屉位置固定，改变相机后把手在图像中的位置随之移动。",
        "source": "https://arxiv.org/html/2510.13626v1",
        "type": "img"
      }
    },
    {
      "id": "annal-synthetic-grasp",
      "period": "",
      "lane": "a",
      "members": [
        "1703.06907",
        "1703.09312"
      ],
      "type": "阶段热点",
      "title": "域随机化与 Dex-Net 2.0 的合成抓取标签",
      "lead": "2017 年 3 月的两项实验都用合成图像训练，但它们用真机检验的量不同。",
      "sections": [
        [
          "随机化纹理、光照与相机",
          "在同一几何场景中改变纹理、照明与相机参数，可以渲染出许多外观不同、位置标签已知的图像。Tobin 等用真机相机检查物体定位的迁移。这里测得的定位误差还没有包含夹爪碰撞与夹持失稳。",
          [
            {
              "type": "img",
              "src": "assets/yearbook-media/synthetic-grasp-examples.webp",
              "source": "https://arxiv.org/html/1703.06907v1",
              "caption": "同一组几何物体在不同纹理和光照下的渲染样本。相邻画面的外观变化由模拟器生成。"
            }
          ]
        ],
        [
          "用解析抓取质量训练评分器",
          "Dex-Net 2.0 为平行夹爪采样候选抓取，由物体模型和接触假设计算抓取质量，再用合成深度观测训练评分器。在实体夹爪上执行候选抓取，才将视觉误差、到达误差与夹持稳定性一起纳入验收。",
          [
            {
              "src": "assets/yearbook-media/synthetic-grasp-dx-3.webp",
              "caption": "Dex-Net 2.0 图 3。研究者从三维模型生成深度图，再为候选抓取计算质量标签。",
              "source": "https://arxiv.org/html/1703.09312v1",
              "type": "img"
            },
            {
              "src": "assets/yearbook-media/synthetic-grasp-dx-8.webp",
              "caption": "Dex-Net 2.0 图 9。左侧两例涉及深度感知误差，右侧两例的夹爪与物体发生碰撞。",
              "source": "https://arxiv.org/html/1703.09312v1",
              "type": "img"
            }
          ]
        ]
      ],
      "links": [
        [
          "discussion-simulation.html#transfer",
          "仿真训练与真机迁移"
        ]
      ],
      "anchor": "1703.06907",
      "cover": {
        "src": "assets/yearbook-media/synthetic-grasp-34-2.webp",
        "caption": "Tobin 等的训练图与实物测试场景。模拟时改变表面外观，物体的位置标签由引擎给出。",
        "source": "https://arxiv.org/html/1703.06907v1",
        "type": "img"
      }
    },
    {
      "id": "annal-dexterity",
      "period": "",
      "lane": "a",
      "members": [
        "1808.00177",
        "1910.07113"
      ],
      "type": "阶段热点",
      "title": "Shadow 手的在手旋转与动力学随机化",
      "lead": "2018 年的在手旋转研究把策略从模拟器迁移到真实 Shadow 手。一次换指造成的微小滑动，会改变下一根手指能够接触的位置。",
      "sections": [
        [
          "接触随动作改变",
          "抓牢物体要求维持支撑，转动物体又需要释放和更换接触点。训练期间改变物理条件，使策略在多种接触响应下追踪目标姿态，再到实体手上检查是否还能连续旋转。",
          [
            {
              "src": "assets/yearbook-media/dexterity-35-6.webp",
              "caption": "2018 年论文图 4。训练时，同一只模拟手在不同材质、照明和背景下成像。",
              "source": "https://arxiv.org/html/1808.00177v1",
              "type": "img"
            }
          ]
        ],
        [
          "2019 年魔方实验的后续问题",
          "转动魔方的一层时，既要让目标面发生相对运动，也要避免整个魔方从手掌滑出。恢复握持与继续操作的能力因此单独影响长序列完成情况。后续论文与首次在手旋转的工件及目标不同。",
          [
            {
              "src": "assets/yearbook-media/dexterity-35-5.webp",
              "caption": "2018 年方块实验的观测装置。次年的魔方任务还要转动单层，并维持其余各层的位置。",
              "source": "https://arxiv.org/html/1808.00177v1",
              "type": "img"
            }
          ]
        ]
      ],
      "links": [
        [
          "discussion-simulation.html#transfer",
          "接触策略的模拟训练与迁移"
        ]
      ],
      "anchor": "1808.00177",
      "cover": {
        "src": "assets/yearbook-media/dexterity-35-2.webp",
        "caption": "Shadow 灵巧手连续转动带字母的方块。每幅图中支撑方块的手指组合都在改变。",
        "source": "https://arxiv.org/html/1808.00177v1",
        "type": "img"
      }
    },
    {
      "id": "annal-calvin",
      "period": "",
      "lane": "a",
      "members": [
        "2112.03227"
      ],
      "type": "阶段热点",
      "title": "CALVIN 的五步语言指令链",
      "lead": "CALVIN 用连续指令链评价桌面操作。上一步留下的柜门、抽屉和物块位置，直接构成下一步的初始状态。",
      "sections": [
        [
          "训练场景与测试场景",
          "经典 ABC→D 设置在三个场景上训练，留出第四个场景。固定 Franka 单臂依次读取五条指令，任务从 34 种技能中组合，动作以末端相对位姿与夹爪控制表示。",
          [
            {
              "type": "video",
              "src": "https://gr1-manipulation.github.io/static/videos/intro/calvin_0.mp4",
              "caption": "拉开抽屉 · GR-1 在 CALVIN 中执行的指令序列，从拉动抽屉把手开始。",
              "source": "https://gr1-manipulation.github.io/",
              "poster": "assets/simulation-media/cal-0.webp"
            }
          ]
        ],
        [
          "失败后如何计分",
          "官方脚本测试 1,000 条链，报告连续完成一至五步的比例与平均链长。前四步完成、第五步失败仍计入前四档。早期一次失误会影响以后所有档位，链长同时受单步可靠性和状态累积误差影响。",
          [
            {
              "src": "https://gr1-manipulation.github.io/static/videos/intro/calvin_1.mp4",
              "caption": "GR-1 的另一条指令链，从向左推滑门开始。第一步成功后，机械臂在同一场景中继续执行。",
              "source": "https://gr1-manipulation.github.io/",
              "type": "video",
              "poster": "assets/simulation-media/cal-1.webp"
            }
          ]
        ]
      ],
      "links": [
        [
          "discussion-simulation.html#protocols",
          "操作基准与任务录像"
        ]
      ],
      "anchor": "2112.03227",
      "cover": {
        "src": "assets/yearbook-media/calvin-36-2.webp",
        "caption": "CALVIN 的滑门、抽屉、开关和积木。前一步留下的物体位置会成为下一步的初始状态。",
        "source": "https://arxiv.org/html/2112.03227v1",
        "type": "img"
      }
    },
    {
      "id": "annal-libero",
      "period": "",
      "lane": "a",
      "members": [
        "2306.03310"
      ],
      "type": "阶段热点",
      "title": "LIBERO 按空间、物体与目标组织迁移测试",
      "lead": "LIBERO 在同一种仿真单臂上改变任务关系，检验先学过的操作能否帮助学习后来的任务。",
      "sections": [
        [
          "套件与示范",
          "Spatial、Object、Goal 各含十项任务。LIBERO-100 还可拆成九十项预训练任务和十项长任务。复用公开示范时，应说明训练用的是哪个套件以及测试时保留了哪些任务。",
          [
            {
              "type": "video",
              "src": "https://robo-harness.github.io/k1/assets/videos/libero-bowl.mp4?v=annotated",
              "caption": "Spatial · 找到盘子与小烤碗之间的黑碗，把它放到盘上。K1 团队的仿真录像。",
              "source": "https://robo-harness.github.io/k1/",
              "poster": "assets/simulation-media/lib-bowl.webp"
            }
          ]
        ],
        [
          "一次成功怎样判定",
          "任务谓词读取仿真状态，例如目标碗是否已经落在指定盘子上。原仓库默认为每任务评测二十回合，每任务五十条示范则属于训练侧。后续不同论文若调整回合数或初态，分母也随之变化。",
          [
            {
              "src": "https://robo-harness.github.io/k1/assets/videos/libero-drawer.mp4?v=annotated",
              "caption": "K1 在 Goal 任务中打开中间抽屉。成功判据读取抽屉的最终状态。",
              "source": "https://robo-harness.github.io/k1/",
              "type": "video",
              "poster": "assets/simulation-media/lib-drawer.webp"
            }
          ]
        ]
      ],
      "links": [
        [
          "discussion-simulation.html#protocols",
          "操作基准与任务录像"
        ]
      ],
      "anchor": "2306.03310",
      "cover": {
        "src": "assets/yearbook-media/libero-37-8.webp",
        "caption": "LIBERO 图 7。Spatial 套件在相似的物体集合中改变空间关系，指令据此指定目标。",
        "source": "https://arxiv.org/html/2306.03310v1",
        "type": "img"
      }
    },
    {
      "id": "annal-simfoundry",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "SimFoundry 在重建抽屉中复测 π₀.₅",
      "lead": "同一策略完成“把笔放进杯子”和“把笔收进抽屉”，虚实成绩在两项任务上有明显不同。",
      "sections": [
        [
          "两项任务，各做 25 次",
          "SimFoundry 用同一套 π₀.₅ 策略在真机和仿真里做两项任务，每项各试 25 次。把笔放进杯子，真机成功 23 次，仿真成功 22 次。把笔收进抽屉，真机成功 15 次，仿真只成功 5 次。",
          [
            {
              "type": "video",
              "src": "https://research.nvidia.com/labs/gear/simfoundry/videos/real2sim/Store_Marker_real.mp4",
              "caption": "真机演示 · 把笔收进抽屉",
              "source": "https://research.nvidia.com/labs/gear/simfoundry/",
              "poster": "assets/simulation-media/marker-real.webp"
            },
            {
              "type": "video",
              "src": "https://research.nvidia.com/labs/gear/simfoundry/videos/real2sim/Store_Marker_sim.mp4",
              "caption": "仿真演示 · 把笔收进抽屉",
              "source": "https://research.nvidia.com/labs/gear/simfoundry/",
              "poster": "assets/simulation-media/marker-sim.webp"
            }
          ]
        ],
        [
          "改变抽屉初态的干预实验",
          "收笔要先拉开抽屉，再拿笔、放笔、关抽屉。作者在仿真里预先拉开抽屉，让机器人只做后三步，成功率就从 20% 升到了 76%。开抽屉是这项任务在仿真中的难点。",
          [
            {
              "src": "assets/yearbook-media/simfoundry-38-23.webp",
              "caption": "SimFoundry 附录图 E.1。重建时需把能活动的部件与静态背景分开，抽屉才可以沿轨道运动。",
              "source": "https://arxiv.org/html/2606.28276v1",
              "type": "img"
            }
          ]
        ]
      ],
      "links": [
        [
          "discussion-simulation.html#simfoundry",
          "原文附录与两项实测"
        ],
        [
          "#read/annal-ge-sim",
          "GE-Sim 2.0 的逐回合对照"
        ]
      ],
      "primary": {
        "date": "2026-06-26",
        "org": "NVIDIA SimFoundry",
        "source": "https://arxiv.org/html/2606.28276v1",
        "lane": "a"
      },
      "sources": [
        [
          "2026-06",
          "SimFoundry · 两种初态的结果，采用第四版附录",
          "https://arxiv.org/html/2606.28276v4#A7.T3"
        ]
      ],
      "cover": {
        "src": "assets/yearbook-media/simfoundry-38-22.webp",
        "caption": "SimFoundry 图 4。真机与仿真采用相同的物体布局，放笔入杯与放笔入抽屉分开统计。",
        "source": "https://arxiv.org/html/2606.28276v1",
        "type": "img"
      }
    },
    {
      "id": "annal-ge-sim",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "GE-Sim 2.0 对照每个回合的成败",
      "lead": "闭环评测需要模拟策略的下一次观测。智元同时生成多相机画面和机器人状态，再把两者交回策略产生下一段动作。",
      "sections": [
        [
          "生成的观测如何回到策略",
          "仅生成视觉画面时，策略可能同时读到与画面不一致的关节状态。模型的状态分支负责返回下一轮查询所需的本体信息。跨视角录像展示同一控制过程的多个视角。",
          [
            {
              "type": "video",
              "src": "https://ge-sim-v2.github.io/assets/converted/capability_2_cross_view.mp4",
              "caption": "GE-Sim 2.0 的多视角生成示例。同一动作在各视角下的可见结果可与论文的逐回合成败检验对读。",
              "source": "https://arxiv.org/html/2605.27491v1",
              "poster": "assets/simulation-media/ge.webp"
            }
          ]
        ],
        [
          "同一个回合有没有被误判",
          "图 10 将真机与模拟的二元成败交叉统计。假成功与假失败都使对角线外的计数增加；两种错误即使数量相同、在平均成功率中互相抵消，在逐回合矩阵中仍清晰可见。",
          [
            {
              "type": "img",
              "src": "assets/yearbook-media/gesim-fig10.webp",
              "caption": "GE-Sim 2.0 图 10。按实体和生成环境的结果对照每种任务的试验。",
              "source": "https://arxiv.org/html/2605.27491v1#S4.F10"
            }
          ]
        ]
      ],
      "links": [
        [
          "discussion-simulation.html#ge-sim",
          "专题中的任务、实验条件与原始材料"
        ]
      ],
      "primary": {
        "date": "2026-05-26",
        "org": "智元 GE-Sim 2.0",
        "source": "https://arxiv.org/html/2605.27491v1",
        "lane": "a"
      },
      "cover": {
        "type": "img",
        "src": "assets/research-media/agibot/gesim-fig.webp",
        "caption": "GE-Sim 2.0 图 2。视觉和本体状态的两条预测分支。",
        "source": "https://arxiv.org/html/2605.27491v1"
      }
    },
    {
      "id": "annal-real-to-sim",
      "period": "",
      "lane": "i",
      "members": [
        "K94"
      ],
      "type": "阶段热点",
      "title": "World Labs 从现场影像重建训练场景",
      "lead": "7 月 28 日，World Labs 公布 real-to-sim-to-real 工作流，将实景重建、模拟训练和返回机器人的流程放在一起。本文以 PolaRiS 团队公开的实验布置图和评测录像为对照，说明从场景外观到可交互物体还需要哪些步骤。",
      "sections": [
        [
          "从相机记录到可交互场景",
          "重建的场景要提供机器人相机的视角，也要使物体对抓取、推动等动作产生响应。能从另一角度渲染桌面，尚不能决定接触后物体如何移动。以另一个公开了重建细节的项目 PolaRiS 为例，研究者把固定背景保留在重建图像中，再单独加入可以抓取和碰撞的物体。下图展示这一步的编辑界面。",
          [
            {
              "src": "assets/yearbook-media/real-to-sim-31-4.webp",
              "caption": "PolaRiS 的场景编辑器。研究者在重建的桌面上配置可交互物体，指定其位置与朝向。",
              "source": "https://arxiv.org/html/2512.16881v1",
              "type": "img"
            }
          ]
        ],
        [
          "真机测试检验什么",
          "在重建环境中获得策略，再将策略部署到真实机器人上，才有机会测量迁移收益。若要用同一环境给其他团队的策略排名，还要另设多策略、多初态的真机对照。",
          [
            {
              "src": "https://polaris-evals.github.io/assets/videos/cotrain/vention_episode_0_images_merged.mp4",
              "caption": "PolaRiS 工作台对照录像。研究者在相互对应的场景中比较操作结果。",
              "source": "https://polaris-evals.github.io/",
              "type": "video",
              "poster": "assets/yearbook-media/real-to-sim-pola-7.webp"
            }
          ]
        ]
      ],
      "links": [
        [
          "discussion-simulation.html#evaluation",
          "场景重建的评测协议"
        ],
        [
          "#read/annal-site-simulation",
          "10 月 · X2Real 的分层评测"
        ]
      ],
      "anchor": "K94",
      "cover": {
        "src": "assets/yearbook-media/real-to-sim-31-2.webp",
        "caption": "同期方法对照。PolaRiS 展示了如何在实景重建后复测机器人策略，图中为该团队的实验。",
        "source": "https://arxiv.org/html/2512.16881v1",
        "type": "img"
      }
    },
    {
      "id": "annal-supermimic",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "SuperMimic 在学习的动力学模型内训练 G1",
      "lead": "训练时，跟踪误差通过预测轨迹传回控制策略。部署时，G1 读取参考动作和本体观测，直接输出关节目标。",
      "sections": [
        [
          "从物理模拟器采集状态转移",
          "MuJoCo Warp 执行带噪声的动作，记录身体当前状态、动作和下一状态。研究者截取连续八步训练动力学模型；更新策略时固定动力学参数，沿 32 步预测轨迹求导。"
        ],
        [
          "图 5 · 计算速度与训练步数",
          "左图逐档改变并行环境数，比较每秒模拟步数。右图固定所学动力学，对比采样更新的 PPO-WM 和沿轨迹求导的策略更新。达到前者最佳训练回报时，后者约用了其 1/64 的模型模拟步数。这个分母是模型内的步数。",
          [
            {
              "type": "img",
              "src": "assets/wm-supermimic-fig5.webp",
              "caption": "SuperMimic 首版图 5。左图横轴是并行环境数，纵轴是每秒步数；右图横轴是累计想象步数，纵轴是训练回报。",
              "source": "https://arxiv.org/pdf/2610.28480v1"
            }
          ]
        ],
        [
          "G1 的林地翻滚",
          "足底摩擦和触地时刻在实物上会改变。原片记录 G1 的两次翻滚，能够观察触地后如何恢复姿态。论文未逐一给出各地面条件下的重复试验次数，无法从这一片段估计户外成功率。",
          [
            {
              "type": "video",
              "src": "https://supermimic.github.io/media/real/real_grove-roll-wide.mp4",
              "caption": "SuperMimic · G1 在林地上的真机翻滚。片中运行的是训练好的跟踪策略。",
              "source": "https://supermimic.github.io/",
              "poster": "assets/wm-g1.jpg"
            }
          ]
        ]
      ],
      "links": [
        [
          "discussion-world-models.html#supermimic",
          "动力学拟合、训练曲线与实体动作"
        ]
      ],
      "primary": {
        "date": "2026-10-20",
        "org": "SuperMimic 团队",
        "source": "https://arxiv.org/pdf/2610.28480v1",
        "lane": "a"
      },
      "cover": {
        "src": "https://supermimic.github.io/media/real/real_bay-wide.mp4",
        "caption": "SuperMimic 团队发布的海湾边真机运动片段。与文末的林地录像相比，机器人面对的支撑面不同。",
        "source": "https://supermimic.github.io/",
        "type": "video",
        "poster": "assets/yearbook-media/supermimic-sup-0.webp"
      }
    },
    {
      "id": "annal-ramp",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "GigaBrain-0.5M* 以未来状态和价值估计训练策略",
      "lead": "Giga 在同一骨干上比较了 RAMP 与 RECAP。比较对象涉及训练数据怎么取得、何时接管以及怎样更新策略。",
      "sections": [
        [
          "GigaBrain-0.5M* 的同骨干对照",
          "Giga 的 RAMP 结合机器人自主采样、人工接管及预测信号。原文图 15 在同一 GigaBrain-0.5 骨干上比较 RAMP 与 RECAP，包装和浓缩咖啡任务的真机成功率差约为 30 个百分点。这个对照覆盖完整训练过程，其中也包含采样和纠正数据的差异。",
          [
            {
              "type": "img",
              "src": "assets/yearbook-media/giga-fig15.webp",
              "caption": "GigaBrain-0.5M* 图 15。相同骨干上不同强化学习方法的操作结果。",
              "source": "https://arxiv.org/html/2602.12099v1#S4.F15"
            },
            {
              "src": "assets/yearbook-media/ramp-42-5.webp",
              "caption": "纸盒包装试次。箱盖的状态随双手动作改变，后续操作依赖前一步留下的折痕与开口。",
              "source": "https://arxiv.org/html/2602.12099v1",
              "type": "img"
            }
          ]
        ],
        [
          "自主采样与人工纠正",
          "机器人执行策略，遇到难以恢复的状态时，操作者可以接管。后续训练共同使用预测信号和这些轨迹。若要只量出未来状态预测的贡献，还需固定采样、接管和更新预算。",
          [
            {
              "type": "img",
              "src": "assets/world-models/giga-ramp.webp",
              "caption": "GigaBrain-0.5M* 图 2。下排记录人工接管和轨迹再训练在 RAMP 中的位置。",
              "source": "https://arxiv.org/html/2602.12099v1"
            }
          ]
        ]
      ],
      "links": [
        [
          "discussion-rl.html#ramp",
          "完整实验与出处"
        ]
      ],
      "primary": {
        "date": "2026-02-12",
        "org": "GigaBrain 团队",
        "source": "https://arxiv.org/html/2602.12099v1",
        "lane": "a"
      },
      "cover": {
        "src": "assets/yearbook-media/ramp-42-7.webp",
        "caption": "GigaBrain-0.5M* 的浓缩咖啡任务。抓取、移动和放置物品构成连续的操作阶段。",
        "source": "https://arxiv.org/html/2602.12099v1",
        "type": "img"
      }
    },
    {
      "id": "annal-entangle",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "Entangle 用指定路径检验人类视频示范",
      "lead": "团队于 11 月 21 日公开报告，以下计分采用 11 月 25 日第二版。问题是人能否通过一次示范同时指定目标与做法。",
      "sections": [
        [
          "11 月 · Entangle 区分取到杯子与沿指定路径取杯",
          "操作者从左侧开口接近杯子。机器人从右侧取到同一只杯子，最终物体正确，仍因走错路径扣 30 分。作者固定训练用的机器人动作，把配对视频替换为同一任务的另一段示范，再重新训练。六项真机任务各试十次，平均过程得分由 83.5 降到 41.3，指定通道避障从 62 分降到 8 分。这个对照检验的是训练时的人机轨迹配对；测试时给冻结的 GEN-1.5 一段新示范，则是另一种实验。",
          [
            {
              "src": "https://entangle-robotics.github.io/assets/obstacle-human-native.mp4",
              "caption": "人类示范从左侧开口接近杯子。机器人执行时还要复现进入方向。",
              "source": "https://entangle-robotics.github.io/",
              "type": "video",
              "poster": "assets/icl-study/obstacle-human.webp"
            },
            {
              "type": "video",
              "src": "https://entangle-robotics.github.io/assets/obstacle-robot-native.mp4",
              "caption": "Entangle 的真机取杯。评分同时考虑接近方向和沿途碰撞。",
              "source": "https://entangle-robotics.github.io/",
              "poster": "assets/icl-study/obstacle-robot.webp"
            }
          ]
        ],
        [
          "训练视频怎样和机器人动作配对",
          "研究者先记录机械臂执行，再让人对着回放重演动作，使两段录像保留目标、方向和接触顺序。数据涵盖 635 项任务、21,269 对记录，其中约 5,300 对来自真实重演。",
          [
            {
              "type": "img",
              "src": "assets/icl-study/pairfig.webp",
              "caption": "Entangle 图 2。左侧从机器人录像生成匹配的人类片段，下方按相同时刻并列两种执行。",
              "source": "https://arxiv.org/html/2611.28732v2#S3.F2"
            }
          ]
        ]
      ],
      "links": [
        [
          "discussion-icl.html#entangle",
          "完整实验与出处"
        ]
      ],
      "primary": {
        "date": "2026-11-21",
        "org": "Entangle 团队",
        "source": "https://arxiv.org/abs/2611.28732",
        "lane": "a"
      },
      "cover": {
        "src": "assets/yearbook-media/entangle-43-4.webp",
        "caption": "Entangle 的实体任务布置。目标、障碍物与可进入方向共同限定了运动路径。",
        "source": "https://arxiv.org/html/2611.28732",
        "type": "img"
      }
    },
    {
      "id": "annal-trex",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "T-Rex 在动作段执行中引入指尖反馈",
      "lead": "指腹接触纸面后，手指遮住了相机最需要观察的部位。T-Rex 在动作段尚未结束时读取新的触觉与力信号。",
      "sections": [
        [
          "6 月 · T-Rex 在翻页途中更新动作",
          "指尖遮住纸边后，腕部相机很难看出一页纸是否已经翘起。T-Rex 先生成 16 步动作，在第 0、4、8、12 步读取新的指腹形变与六轴力信息，修正余下动作。六项真机任务每项试 16 次。按完成阶段折成百分制，完整系统平均 65 分，关闭异步更新为 60 分，移除触觉输入为 42 分。分数包含未完成回合取得的进展。"
        ],
        [
          "读数进入策略的方式",
          "将十个指尖当前的六轴力数据直接拼入 π₀.₅ 的状态输入，在十二项任务上平均阶段分由 17 降到 6。作者另外控制了异步更新的开关；六项任务的 65 分与 60 分才是在相同触觉输入下比较更新时机的结果。",
          [
            {
              "src": "assets/research-media/nvidia/trex-architecture.webp",
              "caption": "T-Rex 的控制架构。动作段执行期间，指尖反馈仍可修正手部动作。",
              "source": "https://tactile-reactive-dexterous.github.io/",
              "type": "img"
            }
          ]
        ]
      ],
      "links": [
        [
          "discussion-tactile.html#tactile-trex",
          "完整实验与出处"
        ]
      ],
      "primary": {
        "date": "2026-06-15",
        "org": "T-Rex 团队",
        "source": "https://arxiv.org/html/2606.17055v1",
        "lane": "a"
      },
      "exhibit": {
        "src": "https://tactile-reactive-dexterous.github.io/figures/teaser_full.mp4",
        "type": "video",
        "caption": "T-Rex 真机演示，平台为 Dexmate Vega-1 与 Sharpa Wave 灵巧手。翻页任务依次记录指尖接触纸面、搓起纸边与翻过单页。",
        "source": "discussion-tactile.html#tactile-trex",
        "poster": "assets/research-media/nvidia/trex-flip-page.webp"
      },
      "cover": {
        "src": "assets/research-media/nvidia/trex-flip-page.webp",
        "caption": "T-Rex 翻页试验。指尖先压住纸面，搓起纸边后再将单页翻过。",
        "source": "https://tactile-reactive-dexterous.github.io/",
        "type": "img"
      }
    },
    {
      "id": "annal-rdt2",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "RDT2 用手持示范部署两款协作臂",
      "lead": "RDT2 以手持夹爪采集腕部画面和末端位姿。部署时要让记录中的工具轨迹对应到实体夹爪的运动。",
      "sections": [
        [
          "2026 年 2 月 · RDT2 将示范落到两款协作臂",
          "RDT2 团队用近百套手持 UMI，在一百多个家庭与办公场景采集了一万多小时示范。部署时，模型给出夹爪的笛卡尔位姿与开度，UR5e 用位姿伺服，Franka Research 3 用笛卡尔阻抗控制。基础模型在这两款臂上使用同一末端接口；工具中心点仍需标定，示范路径也要落在各自可达的工作空间。论文另列混入真机数据的后训练版本，两种配置的结果须分别读取。",
          [
            {
              "type": "img",
              "src": "assets/rdt2-umi.webp",
              "caption": "采集端 · 人手动开合夹爪。",
              "source": "https://arxiv.org/html/2602.03310v1"
            }
          ]
        ],
        [
          "不同机械臂如何执行同一条末端指令",
          "两款臂必须先统一工具中心点与相机外参。夹爪接近桌边时，即使位置可达，腕部仍要有转向余量。作者选择的协作臂和末端配置界定了实验适用范围；软件层面的统一位姿接口不能消除本体的行程限制。",
          [
            {
              "type": "img",
              "src": "assets/rdt2-deploy.webp",
              "caption": "执行端 · 机械臂装上对应的电动夹爪。",
              "source": "https://arxiv.org/html/2602.03310v1"
            },
            {
              "src": "https://rdt-robotics.github.io/rdt2/static/videos/zero-shot/franka-pick-146-203-4x.mp4",
              "caption": "Franka 上的零样本抓取。原片为四倍速，末端位姿由目标机械臂的控制系统执行。",
              "source": "https://rdt-robotics.github.io/rdt2/",
              "type": "video",
              "poster": "assets/yearbook-media/rdt2-rdt-23.webp"
            }
          ]
        ]
      ],
      "links": [
        [
          "discussion-arms.html",
          "完整实验与出处"
        ]
      ],
      "primary": {
        "date": "2026-02-03",
        "org": "RDT2 团队",
        "source": "https://arxiv.org/html/2602.03310v1",
        "lane": "a"
      },
      "cover": {
        "src": "assets/yearbook-media/rdt2-45-12.webp",
        "caption": "RDT2 图 15。作者展示的零样本任务涉及不同物体、抓取方向和工作台。",
        "source": "https://arxiv.org/html/2602.03310v1",
        "type": "img"
      }
    },
    {
      "id": "annal-hand-data",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "小米 Robotics-1 的手持示范与真机数据",
      "lead": "小米在 Robotics-1 中分别披露了手持采集和机器人数据的时长。数据量和目标机所需适配预算可以分开比较。",
      "sections": [
        [
          "不同来源的数据量",
          "智元在 2024 年 12 月公布百万级真机数据样本，以样本数描述数据规模。小米 Robotics-1 后来以小时报告采集量，包括超过 10 万小时 UMI 示范和超过 7,200 小时自采真机数据。其少量示范适配实验另计具体任务的真机用时。三种计量分别描述样本、总时长和下游训练预算。",
          [
            {
              "type": "img",
              "src": "assets/xm-umi-fig3.webp",
              "caption": "Xiaomi-Robotics-1，图 3。",
              "source": "https://arxiv.org/html/2607.15330v1#S2.F3"
            }
          ]
        ],
        [
          "示范时长与现场训练预算",
          "用手持夹爪取得的相机和末端轨迹，是跨场景训练的输入。到了目标机上还需检查夹爪坐标、延迟和工件初态。只有在同一目标任务上固定真机示范量，才能量出增加手持训练数据后的净收益。",
          [
            {
              "src": "https://robotics.xiaomi.com/robot-static-resource/xiaomi-robotics-1/pack_phone_1x.mp4",
              "caption": "小米团队发布的原速手机装盒录像。双臂需要将手机与包装盒对齐，并在放下时保持盒体稳定。",
              "source": "https://robotics.xiaomi.com/",
              "type": "video",
              "poster": "assets/yearbook-media/hand-data-vid-19.webp"
            }
          ]
        ]
      ],
      "links": [
        [
          "discussion-scaling.html#human",
          "完整实验与出处"
        ]
      ],
      "primary": {
        "date": "2026-07-16",
        "org": "小米 Robotics-1 团队",
        "source": "https://arxiv.org/html/2607.15330v1#S2.F3",
        "lane": "a"
      },
      "cover": {
        "src": "assets/yearbook-media/hand-data-46-4.webp",
        "caption": "Xiaomi-Robotics-1 图 4。后训练同时涉及手持采集装置、机械臂与移动操作平台。",
        "source": "https://arxiv.org/html/2607.15330v1",
        "type": "img"
      }
    },
    {
      "id": "annal-rlt",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "RL Token 在插接的关键阶段优化动作",
      "lead": "对已能完成的插接任务，评价控制器还可以测完成动作所用的时间。",
      "sections": [
        [
          "RL Token 的关键阶段控制",
          "2026 年 4 月公开的 RL Token 固定 VLA 权重，另训练读取 VLA 表征和参考动作的小型控制器。插网线时，基础策略本已能完成任务，改进主要体现在关键阶段的执行速度。论文所说的 5 分钟是该阶段累积的机器人数据，对应约 40 分钟实际操作时间。前作 RECAP 记录整项任务的吞吐量。RL Token 进一步把计时范围缩小到接触前后的关键动作，因而能分辨速度提升发生在哪个阶段。",
          [
            {
              "src": "assets/rl/recap.webp",
              "caption": "前作 RECAP 的纸盒组装实验。这里按单位时间内的合格数量计分，后文的网线插接则单独计时。",
              "source": "https://arxiv.org/html/2511.14759v1",
              "type": "img"
            }
          ]
        ],
        [
          "保持基础策略权重固定",
          "小型控制器接收压缩后的 VLA 表征及参考动作。基础策略与优化后的执行在相同工序中比较，稀有失误、单次接管和周期缩短需分别记录。",
          [
            {
              "type": "video",
              "src": "https://website.pi-asset.com/rlt/eth_comparison_compressed.mp4",
              "caption": "RL Token 作者的网线插接对照。基础策略已经能完成插接，图 5 的成功率变化很小，关键阶段的速度约为原来的三倍。",
              "source": "https://www.pi.website/research/rlt",
              "poster": "assets/yearbook-media/rlt-cable.webp"
            }
          ]
        ]
      ],
      "links": [
        [
          "discussion-rl.html#rlt",
          "完整实验与出处"
        ]
      ],
      "primary": {
        "date": "2026-04-24",
        "org": "RL Token 团队",
        "source": "https://arxiv.org/html/2604.23073v1",
        "lane": "a"
      },
      "cover": {
        "type": "img",
        "src": "assets/rl/rlt.webp",
        "caption": "RL Token 图 2。编码器把当前观测压缩为状态向量，小型控制器结合参考动作计算修正量。",
        "source": "https://arxiv.org/html/2604.23073v1"
      }
    },
    {
      "id": "annal-hil-serl",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "HIL-SERL 在精密装配中采集接管轨迹",
      "lead": "真机在线训练的成本除了策略执行，还有复位、成功判定和操作者在场时间。",
      "sections": [
        [
          "2024 年的前例 · HIL-SERL 如何判定装配是否成功",
          "内存条插接从 20 条示范起步。操作者可在失误前接管，腕部相机供分类器判断是否插好，脚本把工件恢复到下一个起点。论文所列的 1.5 小时包含机器人运行与脚本运动；初始示范、分类器训练和搭建实验平台另计。沿这套协议理解 RECAP，才能区分每轮新增的数据来自自主尝试、人工修正，还是复位过程。",
          [
            {
              "src": "https://hil-serl.github.io/static/videos/teasers/motherboard.mp4",
              "caption": "主板装配的真机录像。对准插槽、建立接触和插到底是三个可以分辨的阶段。",
              "source": "https://hil-serl.github.io/",
              "type": "video",
              "poster": "assets/yearbook-media/hil-serl-vid-7.webp"
            }
          ]
        ],
        [
          "训练曲线里的成功由谁完成",
          "作者以最近二十个训练回合平滑成功率、周期和接管率。训练回合允许人工介入，接管后的完成也可能记为成功，因此曲线需要与独立自主评测一起阅读。",
          [
            {
              "type": "img",
              "src": "assets/rl/hil.svg",
              "caption": "HIL-SERL 图 4。成功率、周期和接管率按最近 20 个训练回合平滑。训练过程中，人工接管可能使该回合成功，最终自主成绩另见表 1。",
              "source": "https://arxiv.org/html/2410.21845v1"
            }
          ]
        ]
      ],
      "links": [
        [
          "discussion-rl.html#hil",
          "完整实验与出处"
        ]
      ],
      "primary": {
        "date": "2024-10-29",
        "org": "HIL-SERL 团队",
        "source": "https://arxiv.org/html/2410.21845v1",
        "lane": "a"
      },
      "cover": {
        "src": "assets/yearbook-media/hil-serl-48-8.webp",
        "caption": "HIL-SERL 主板装配工位。内存、固态硬盘和连接线各有独立的插入位置。",
        "source": "https://arxiv.org/html/2410.21845v1",
        "type": "img"
      }
    },
    {
      "id": "annal-mtopt",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "MT-Opt 对真机轨迹做跨任务重标注",
      "lead": "一段动作记录可以满足多种任务判据。MT-Opt 用各任务的成功检测器重标历史轨迹，再研究哪些任务适合共享数据。",
      "sections": [
        [
          "MT-Opt 的任务重标注",
          "一次成功拿起胡萝卜可以同时满足“拿起胡萝卜”和“拿起任意物体”。2021 年的 MT-Opt 用各任务的成功检测器重新标注历史轨迹。在相同的任务重平衡采样条件下，全部任务共享轨迹时，十二项任务的平均成功率为 35%。将共享限定在技能相关的任务之间，平均值为 58%。",
          [
            {
              "src": "assets/yearbook-media/mtopt-49-3.webp",
              "caption": "MT-Opt 图 2。不同任务的成功判定器为同一段经验赋予不同标签，学习器再从共享数据中采样。",
              "source": "https://arxiv.org/html/2104.08212v1",
              "type": "img"
            }
          ]
        ],
        [
          "哪些任务能共享同一次抓取",
          "拿起胡萝卜同时满足一个特定类别任务和较宽的取物任务；用布盖住物体则有不同的终态判据。共享同一组相机图像，并不意味着每个任务都应得到正奖励。",
          [
            {
              "type": "img",
              "src": "assets/rl/mtopt.webp",
              "caption": "MT-Opt 图 8。上排为移出箱角并抓取胡萝卜，下排为以布覆盖物体。两种动作的终点由不同任务条件判定。",
              "source": "https://arxiv.org/html/2104.08212v1"
            },
            {
              "src": "assets/yearbook-media/mtopt-49-4.webp",
              "caption": "MT-Opt 图 6。抓取、推移和覆盖等任务共享一部分物体，但验收条件各异。",
              "source": "https://arxiv.org/html/2104.08212v1",
              "type": "img"
            }
          ]
        ]
      ],
      "links": [
        [
          "discussion-rl.html#mtopt",
          "完整实验与出处"
        ]
      ],
      "primary": {
        "date": "2021-04-16",
        "org": "MT-Opt 团队",
        "source": "https://arxiv.org/html/2104.08212v1",
        "lane": "a"
      },
      "cover": {
        "src": "assets/yearbook-media/mtopt-49-6.webp",
        "caption": "MT-Opt 消融实验使用的料箱。物体类别和目标位置共同决定一次抓取能为哪些任务提供样本。",
        "source": "https://arxiv.org/html/2104.08212v1",
        "type": "img"
      }
    },
    {
      "id": "annal-rdt1",
      "period": "",
      "lane": "a",
      "members": [
        "2410.07864"
      ],
      "type": "阶段热点",
      "title": "RDT-1B 的多机器人预训练与目标双臂实验",
      "lead": "研究团队用统一的动作表示容纳多个机器人的记录，再用目标双臂的真机示范训练精细操作。",
      "sections": [
        [
          "RDT-1B 的目标机实验",
          "继 Octo 和 OpenVLA 之后，RDT-1B 在 46 个数据集、逾 100 万条轨迹上预训练，再用目标双臂的 6,000 余条轨迹微调。面对未见过的杯子，从头训练的策略在 8 次洗杯试验中均未完成，预训练策略完成 4 次。这个对照测得的是目标机已有示范时，多源预训练带来的收益。",
          [
            {
              "src": "assets/rdt-tasks.webp",
              "caption": "RDT-1B 图 5。七项真机任务按阶段验收，倒水时还要区分拿起容器与实际倒入。",
              "source": "https://arxiv.org/html/2410.07864v1",
              "type": "img"
            }
          ]
        ],
        [
          "哪些动作维度对这台机器有效",
          "128 维表示可容纳关节、末端位姿和移动底盘。掩码标明每种本体使用哪些维度；训练时共享表示，评测时仍需在具体的双臂与夹爪上检验。",
          [
            {
              "type": "img",
              "src": "assets/rdt-framework.webp",
              "caption": "图 3 · 单臂末端位姿、双臂关节和移动底盘动作都编码进 128 维表示，掩码标记每种硬件具备的维度。",
              "source": "https://arxiv.org/html/2410.07864v1"
            }
          ]
        ]
      ],
      "links": [
        [
          "discussion-arms.html",
          "完整实验与出处"
        ]
      ],
      "anchor": "2410.07864",
      "cover": {
        "src": "assets/rdt-aloha.webp",
        "caption": "RDT-1B 图 2(a)。目标双臂平台上方和腕部的相机从不同角度记录操作。",
        "source": "https://arxiv.org/html/2410.07864v1",
        "type": "img"
      }
    },
    {
      "id": "annal-robin",
      "period": "",
      "lane": "i",
      "members": [
        "K97"
      ],
      "type": "阶段热点",
      "title": "Amazon 披露 Robin 包裹分拣机群的运行规模",
      "lead": "2022 年 Amazon Science 介绍 Robin 的吸取、扫码与分流工序，并披露机群日处理量。",
      "sections": [
        [
          "从吸取包裹到确定去向",
          "2022 年，Amazon Science 披露 Robin 使用视觉识别、吸取和扫码处理包裹。Kiva 搬运整座货架，Robin 直接操作单个包裹，公司报道的日处理量又按机群合计。同一企业的两代系统分别承担了库内运输与单件分拣。",
          [
            {
              "src": "assets/yearbook-media/robin-51-56.webp",
              "caption": "Robin 的感知测试画面。系统需要从重叠的包裹中识别单件物品，确定吸具可以落下的位置。",
              "source": "https://www.amazon.science/latest-news/robin-deals-with-a-world-where-things-are-changing-all-around-it",
              "type": "img"
            }
          ]
        ],
        [
          "从全机群披露到单机节拍",
          "Amazon 报道的日分拣量超过百万件，分母涵盖整支机群。要换算成一台机械臂的每小时有效处理量，还需要机群规模、开机时长、重抓次数和异常件转人工的数据。",
          [
            {
              "src": "assets/yearbook-media/robin-51-59.webp",
              "caption": "Robin 在分拣线上方作业。机械臂的等待时间也受传送带供料和下游分流影响。",
              "source": "https://www.amazon.science/latest-news/robin-deals-with-a-world-where-things-are-changing-all-around-it",
              "type": "img"
            }
          ]
        ]
      ],
      "links": [],
      "anchor": "K97",
      "cover": {
        "src": "assets/yearbook-media/robin-51-55.webp",
        "caption": "Amazon Science 公布的 Robin 分拣机械臂。腕部的吸具直接接触包裹。",
        "source": "https://www.amazon.science/latest-news/robin-deals-with-a-world-where-things-are-changing-all-around-it",
        "type": "img"
      }
    }
  ]
};
