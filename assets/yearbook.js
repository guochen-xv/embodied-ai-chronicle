window.YEARBOOK = {
  "tracks": [
    {
      "id": "vla",
      "name": "基础范式与 VLA",
      "short": "VLA 范式",
      "question": "从工业示教到端到端动作基础模型，机器人策略如何吸收语言、视觉与连续控制？",
      "discussions": [
        [
          "discussion-arms.html",
          "跨机械臂泛化与构型"
        ],
        [
          "discussion-scaling.html",
          "模型规模与真机成功率"
        ]
      ]
    },
    {
      "id": "data-scaling",
      "name": "数据、规模与本体",
      "short": "数据与规模",
      "question": "真机遥操太贵之后，手持示范、人类视频与预训练规模何时能真正换来真机成功率？",
      "discussions": [
        [
          "discussion-data.html",
          "机器人示范数据"
        ],
        [
          "discussion-scaling.html",
          "规模实验"
        ],
        [
          "discussion-arms.html",
          "跨机械臂泛化"
        ]
      ]
    },
    {
      "id": "world-models",
      "name": "World Model",
      "short": "世界模型",
      "question": "世界模型在机器人里到底用来做什么——生成数据、直接出动作、做子目标还是训动力学？",
      "discussions": [
        [
          "discussion-world-models.html",
          "机器人怎样用世界模型？"
        ]
      ]
    },
    {
      "id": "rl-rsi",
      "name": "RL 与 Physical RSI",
      "short": "RL 与 RSI",
      "question": "纯模仿学习撞墙后，机器人如何从真机试错、人工接管与多轮失败经验中持续变强？",
      "discussions": [
        [
          "discussion-rl.html",
          "强化学习与 VLA 后训练"
        ]
      ]
    },
    {
      "id": "icl",
      "name": "上下文学习 (ICL)",
      "short": "上下文学习",
      "question": "不更新权重或只给一次示范，机器人能学会目标、指定路径还是整道工序？",
      "discussions": [
        [
          "discussion-icl.html",
          "从一段示范中学习"
        ]
      ]
    },
    {
      "id": "agents",
      "name": "Agentic Robot",
      "short": "具身 Agent",
      "question": "从 SayCan 到 GPT-6 Astra，通用模型应该介入控制回路的哪一层？上层编排与底层策略如何分工？",
      "discussions": [
        [
          "discussion-agents.html",
          "GPT-6 Astra 前后的具身 Agent"
        ]
      ]
    },
    {
      "id": "tactile",
      "name": "触觉与接触控制",
      "short": "触觉控制",
      "question": "视觉被手遮挡或接触决定成败时，触觉信号怎样真正改写机器人的动作？",
      "discussions": [
        [
          "discussion-tactile.html",
          "触觉何时改变机器人的动作？"
        ]
      ]
    },
    {
      "id": "sim-deploy",
      "name": "仿真评测与现场",
      "short": "仿真与现场",
      "question": "仿真基准怎样对齐真机排名？把模型搬进工厂、门店与陌生住宅，真实瓶颈在哪里？",
      "discussions": [
        [
          "discussion-simulation.html",
          "仿真与操作基准"
        ],
        [
          "discussion-companies.html",
          "企业比较与部署记录"
        ]
      ]
    }
  ],
  "redirects": {
    "annal-robotwin": "annal-synthetic-demonstrations",
    "annal-robocasa": "annal-synthetic-demonstrations",
    "annal-libero-robustness": "annal-robodojo",
    "annal-polaris": "annal-site-simulation",
    "annal-ge-sim": "annal-site-simulation",
    "annal-simfoundry": "annal-site-simulation",
    "annal-real-to-sim": "annal-site-simulation"
  },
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
      "note": "2022 年，SayCan 用语言模型规划技能序列，RT-1 用多任务示范训练统一动作策略；至 2024 年底，π₀ 将 VLM 与连续动作流匹配结合。"
    },
    {
      "period": "2025 上半年",
      "until": "2025-07",
      "name": "开放世界 VLA 与合成示范",
      "note": "FAST、Helix 与 π₀.₅ 推进动作编码、快慢双系统与未见住宅泛化；GR00T N1、DreamGen 与 RoboTwin 2.0 探索仿真和生成视频扩充示范。"
    },
    {
      "period": "2025 下半年",
      "until": "2026",
      "name": "规模实验、真机 RL 与工业试点",
      "note": "GEN-0 检验预训练规模与真机成功率的关系，RECAP 用失败与接管轨迹更新策略；BMW 产线试点记录了连续作业时长与搬运件数。"
    },
    {
      "period": "2026 年 1–3 月",
      "until": "2026-04",
      "name": "WAM 浪潮与手持示范",
      "note": "1XWM、Cosmos Policy 与 DreamZero 推动世界动作模型爆发；RDT2 将手持示范部署到两款协作臂，GigaBrain-0.5M* 用未来状态与价值指导纠错。"
    },
    {
      "period": "2026 年 4–6 月",
      "until": "2026-07",
      "name": "连续作业、视觉子目标与在线修正",
      "note": "GEN-1 检验连续包装节拍，π₀.₇ 用视觉子目标引导复杂指令；RL Token 与 T-Rex 分别从强化学习与指尖触觉介入执行期动作修正。"
    },
    {
      "period": "2026 年 7–9 月",
      "until": "2026-10",
      "name": "ICL、Agentic Robot 与住宅实测",
      "note": "HOST、Skild S1 与 GEN-1.5 探索单次示范适配；Harness、Pigey 与 GPT-6 Astra 重塑具身 Agent 边界，ACT-2 与 Helix 2.5 进入陌生住宅做大样本检验。"
    },
    {
      "period": "2026 年 10–12 月",
      "until": "9999",
      "name": "虚实对齐、动力学模型与现场作业",
      "note": "X2Real 与 STRING 推动可执行世界与物理图式，SuperMimic 在可微动力学模型内训 G1；Astra 后低延迟开源 Agent、人类视频生成示范与商业化拐点（Pi API、Agility 上市、上海门店试点）同步接受实机检验。"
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
      "lead": "1954–1996 年奠定了现代工业机械臂的四块基石：从磁鼓记录位置的“示教回放”，到覆盖完整空间姿态的六轴构型，再到靠弹性机构和力控化解插装卡滞，最后引入相机实时闭环纠偏（视觉伺服）。",
      "links": [
        [
          "discussion-arms.html",
          "六轴构型与工作空间"
        ]
      ],
      "sections": [],
      "type": "里程碑",
      "tracks": [
        "vla",
        "tactile"
      ],
      "brief": [
        [
          "前序局限",
          "早期工业现场只能靠纯人工接近高温压铸件或重复焊接，机器缺乏可编程的位置记忆，也无法应对哪怕几毫米的装配偏差。"
        ],
        [
          "核心机制",
          "分四代演进：① 位置记录与示教回放（Unimate）；② 六轴自由度覆盖空间位置与姿态（KUKA FAMULUS）；③ 被动柔顺中心（RCC）与混合力/阻抗控制化解插装卡滞；④ 视觉伺服实时比对图像误差修正运动。"
        ],
        [
          "关键实证",
          "1961 年 Unimate 在通用汽车 Trenton 工厂投入热压铸件搬运，1969 年 Lordstown 产线规模部署车身点焊，1973 年六轴 FAMULUS 确立工业机械臂标准构型。"
        ],
        [
          "边界与未解问题",
          "这一代系统高度依赖刚性夹具、固定来料和人工预设规则——只要工件换位置、换形状或进入非结构化环境，整条示教程序就必须重新标定。"
        ]
      ]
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
      "lead": "2008 年 Universal Robots 推出轻量化协作臂 UR5，打破了传统工业机械臂必须装防护围栏、靠工程师写代码的门槛：产线工人可以直接手把手拖动机械臂记住几个点位，让小批量、勤换型的工厂也能用上机械臂。",
      "links": [
        [
          "discussion-arms.html",
          "机械臂构型与末端工具"
        ]
      ],
      "sections": [
        [
          "拖动示教：把编程门槛降到产线操作员手里",
          "丹麦塑料加工企业 Linatex 把 UR5 直接装在机床旁，彻底改变了小批量生产的换型方式。",
          [
            {
              "src": "assets/yearbook-media/cobots-ur3-6.webp",
              "caption": "丹麦 Linatex 的示教现场。操作者手扶腕部，另一只手操作示教器。",
              "source": "https://www.universal-robots.com/case-stories/linatex/",
              "type": "img"
            }
          ],
          [
            [
              "手把手录路点",
              "操作员直接拉着机械臂腕部经过取件、避让和放件位置，用示教器存下路点即可循环回放。"
            ],
            [
              "工具中心点（TCP）标定",
              "机械臂重复执行时，控制器必须准确知道“夹爪指尖实际碰工件的那个点”在哪里，否则换个夹具就会抓偏。"
            ]
          ]
        ],
        [
          "为什么换个夹爪，原来的轨迹就得重新验收？",
          "拖动示教看似简单，但只要物理条件微调，原路径就可能撞上夹具。",
          [
            {
              "src": "assets/yearbook-media/cobots-ur3-5.webp",
              "caption": "Linatex 的机床上下料工位。机械臂装在机床旁，操作员可以从同一侧接近设备。",
              "source": "https://www.universal-robots.com/case-stories/linatex/",
              "type": "img"
            }
          ],
          [
            [
              "换型重验清单",
              "换上更长夹爪后，哪怕法兰走完全一样的路线，指尖也可能扫到机台；必须重新标定 TCP，复核接近方向、转腕余量和工件位置。"
            ],
            [
              "向自主规划过渡",
              "2000 年的 RRT-Connect 解决已知障碍物下的自动避障路径搜索，2009 年示教学习综述则进一步追问：怎样把一次人工示范泛化到新的初始位置。"
            ]
          ]
        ],
        [
          "产业分化：UR 跑通商业化与 Rethink 的退场",
          "协作臂赛道在 2015–2018 年迅速分化，实用主义的轻量化上下料路线最终胜出。",
          [],
          [
            [
              "两家代表厂商的结局",
              "2015 年 Teradyne 收购 Universal Robots，使其成为协作臂行业标杆；另一家早期明星 Rethink Robotics 的美国公司于 2018 年停止运营，部分团队成员转入 UR。"
            ]
          ]
        ]
      ],
      "type": "里程碑",
      "cover": {
        "src": "assets/yearbook-media/cobots-1-11.webp",
        "caption": "2008 年的 UR5。六个转动关节串联，工具安装在腕部法兰上。",
        "source": "https://ifr.org/robot-history",
        "type": "img"
      },
      "tracks": [
        "vla",
        "data-scaling"
      ],
      "brief": [
        [
          "前序局限",
          "传统重型工业臂价格高、必须隔离在安全围栏内，每次换新工件都要专业工程师重新编程，中小批量产线根本用不起。"
        ],
        [
          "核心机制",
          "采用轻量化力矩感知关节，支持工人直接拖拽腕部记录取件、避让和放件路点（拖动示教），并结合工具中心点（TCP）标定重复执行。"
        ],
        [
          "关键实证",
          "丹麦塑料加工厂 Linatex 将 UR5 直接装在机床旁执行上下料，验证了小批量多换型场景的人机共融可行性；2015 年 Teradyne 收购 Universal Robots。"
        ],
        [
          "边界与未解问题",
          "拖动示教只记住了固定路点——只要换了更长的夹爪或工件位置挪动，就必须重新标定工具中心点并验收防碰撞余量，本质上仍缺乏对新初态的自主泛化。"
        ]
      ]
    },
    {
      "id": "annal-kiva",
      "anchor": "K96",
      "period": "",
      "title": "Amazon 与 Kiva 的货架到人拣选工序",
      "lane": "i",
      "members": [
        "K96"
      ],
      "lead": "2012 年 3 月，Amazon 收购 Kiva Systems，改写了现代电商仓储的底层逻辑：与其让机器人去学极难的“货架抓商品”，不如先绕开抓取难题，让移动机器人直接把整座货架搬到拣选员面前（货架到人），把仓库里最耗时的工人来回走路全干掉。",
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
          "货架到人：绕开抓取难题，先吃掉最耗时的“走路时间”",
          "面对琳琅满目的电商商品，2012 年的机器人远做不到通用抓取，Kiva 选择用系统工程绕道破局。",
          [
            {
              "src": "assets/yearbook-media/kiva-2-5.webp",
              "caption": "Amazon 在 2022 年回顾这套系统时公布的后续机型。货架下方的净空留给移动底盘。",
              "source": "https://www.aboutamazon.com/news/operations/10-years-of-amazon-robotics-how-robots-help-sort-packages-move-product-and-improve-safety",
              "type": "img"
            }
          ],
          [
            [
              "人不动、货架动",
              "移动机器人把目标货架自动运到固定工作站，工人留在站内专注识别和拿货，大幅压缩订单中的行走和找货时间。"
            ]
          ]
        ],
        [
          "新瓶颈在哪？多货架调度与工作站排队",
          "把人固定在工位后，仓库效率的决定权转移到了多机调度算法和人机节拍匹配上。",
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
          ],
          [
            [
              "排队的三道关",
              "同一张订单的商品往往分散在不同货架上：下一座货架能不能准时送到、工人找货位快不快、出站货架会不会堵住进站车，共同决定了工作站的等待时间；评估改造收益必须对比同一订单结构下的拣选工时与峰值吞吐。"
            ]
          ]
        ]
      ],
      "type": "里程碑",
      "cover": {
        "src": "assets/yearbook-media/kiva-1-19.webp",
        "caption": "Kiva 早期仓库照片。橙色移动底盘从货架下方进入。",
        "source": "https://ifr.org/robot-history",
        "type": "img"
      },
      "tracks": [
        "sim-deploy"
      ],
      "brief": [
        [
          "前序局限",
          "传统电商仓库里，拣选员每天绝大部分工时都浪费在漫长的货架通道间来回找货走路，而非真正的拣选动作。"
        ],
        [
          "核心机制",
          "用数百台低矮移动机器人（AMR）钻入货架底部顶起整座货架，按订单调度自动排队送到固定工作站，由拣选员原地识别并取出商品。"
        ],
        [
          "关键实证",
          "成为全球最早实现大规模商业闭环的移动机器人集群，证明在复杂操作尚未成熟前，通过“改流程、避难就易”也能先拿到巨大工业回报。"
        ],
        [
          "边界与未解问题",
          "整仓吞吐瓶颈从“人走路”转移到了“货架调度与工作站排队”；且具体的单件识别、抓握与防损仍完全依赖人类拣选员（直到十年后的 Robin 才切入单件抓取）。"
        ]
      ]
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
      "lead": "2012 年发表的 MuJoCo 是机器人领域最常用的物理引擎之一。它专门解决“多关节机械臂碰到物体后怎么受力、怎么动”的计算难题，让算法能在电脑里又快又稳地模拟推、抓、插接和行走。",
      "links": [
        [
          "discussion-simulation.html#transfer",
          "仿真训练与真机迁移"
        ],
        [
          "#read/annal-synthetic-grasp",
          "2017 年 · 合成数据与实体抓取"
        ]
      ],
      "sections": [
        [
          "怎么做到又快又稳？",
          "MuJoCo 把多关节运动和碰撞摩擦放进同一套连续优化里算，让控制算法可以在完全相同的初始条件下反复试错、求导。",
          [
            {
              "src": "https://mujoco.readthedocs.io/en/stable/_static/example.mp4",
              "caption": "MuJoCo 官方示例：七自由度机械臂末端悬挂柔性连接件与圆柱体，实时求解多体关节耦合与外力响应。",
              "source": "https://mujoco.readthedocs.io/en/stable/overview.html",
              "type": "video",
              "poster": "assets/yearbook-media/contact-sim-mj-2.webp"
            }
          ],
          [
            [
              "按关节直接算运动",
              "传统引擎先分别算每节连杆的位置再强行拼回去，容易散架；MuJoCo 直接在广义关节空间推进，天然保证机械臂不断节。"
            ],
            [
              "用“微弹性”换稳定",
              "真实刚体碰撞瞬间受力会突变、极难求解；MuJoCo 允许接触面有微小穿透（软接触），让力的变化连续平滑，兼顾算得快和可求导。"
            ]
          ]
        ],
        [
          "仿真算得稳，不代表真机一定行",
          "仿真里跑出平滑轨迹，不等于真机零件不会打滑或卡死。",
          [
            {
              "src": "assets/yearbook-media/contact-sim-mj2-8.webp",
              "caption": "MuJoCo 计算文档中的软接触与摩擦锥模型：摩擦锥近似方式直接改变接触区受力等值线与滑移临界边界。",
              "source": "https://mujoco.readthedocs.io/en/stable/computation/index.html",
              "type": "img"
            }
          ],
          [
            [
              "摩擦与打滑的现实差距",
              "在毫米级插销或五指转方块这类精细接触里，仿真和真实材质的一点摩擦误差，就可能让真机卡滞或滑脱，必须拿真机实测对账。"
            ]
          ]
        ]
      ],
      "type": "里程碑",
      "sources": [],
      "cover": {
        "src": "assets/yearbook-media/contact-sim-mj-1.webp",
        "caption": "MuJoCo 文档中的自由落体模型。绿色方块落到红色平面后，接触力开始改变它的运动。",
        "source": "https://mujoco.readthedocs.io/en/stable/overview.html",
        "type": "img"
      },
      "tracks": [
        "sim-deploy"
      ],
      "brief": [
        [
          "前序局限",
          "早期物理引擎算多关节碰撞时，要么容易穿模抖动，要么算得太慢，没法支撑强化学习所需的百万次试错。"
        ],
        [
          "核心机制",
          "直接按关节角度算运动（避免关节脱节），并允许接触面有极微小的弹性压缩，把复杂的碰撞力求解变成又快又平滑的数学优化问题。"
        ],
        [
          "关键实证",
          "2012 年发布、2021 年由 DeepMind 开源后，成为灵巧手操作、连续控制基准（DMControl）和精密装配研究最主流的仿真底座。"
        ],
        [
          "边界与未解问题",
          "为了算得稳而做的“软接触”简化，会和真实金属、橡胶的摩擦打滑有偏差；仿真里训好的策略上真机前，仍需域随机化或实测校准。"
        ]
      ]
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
      "lead": "2018 年 Google 的 QT-Opt 回答了一个直接的问题：不靠物理模拟器，能不能让机械臂纯靠在真机上试错，自己学会“边看边抓”？团队用 7 台机械臂连续试了约 60 万次，只告诉它最后抓没抓起来，它在未见物体上的抓取成功率达到了 96%。",
      "links": [
        [
          "discussion-rl.html#qt",
          "QT-Opt 与 MT-Opt 的真机协议"
        ]
      ],
      "sections": [
        [
          "QT-Opt 具体怎么跑？（4 步闭环）",
          "QT-Opt 把经典的 DQN 搬到了连续动作和真机视觉闭环上，用四步极简设计让机械臂自己悟出了前置拨动和防滑重试。",
          [
            {
              "type": "img",
              "src": "assets/rl/grasp.webp",
              "caption": "QT-Opt 图 1：七台机械臂在独立料箱中并行自监督采样，完成抓取判定后将物体放回料箱进入下一回合。",
              "source": "https://arxiv.org/html/1806.10293v1"
            },
            {
              "src": "assets/yearbook-media/real-grasp-4-20.webp",
              "caption": "QT-Opt 自动奖励判定机制：机械臂抬升并松爪后比对料箱前后图像差分，无需人工标注即可判定抓取成败。",
              "source": "https://arxiv.org/html/1806.10293v1",
              "type": "img"
            }
          ],
          [
            [
              "Q 网络只算一件事",
              "输入当前相机画面、夹爪状态和一个候选动作（往哪挪、怎么转、合不合爪），输出 0 到 1 的分数——即“做完这一小步，最后把东西抓起来的概率”。"
            ],
            [
              "撒点挑动作（CEM）+ 闭环重看",
              "机械臂动作是连续的，没法一个个枚举。每步先随机撒 64 个候选动作打分，挑前 6 名缩小范围再撒一轮，选最高分挪一小步，立刻重拍下一帧画面纠偏。"
            ],
            [
              "只看最终成败，不写中间规则",
              "全程不教它“靠近加分”。只在松爪后对比料箱前后照片，有东西落回去就记 1 分、否则 0 分，靠时序差分把最终成败往回传，逼它自己悟出“先把贴边小球拨出来再抓”。"
            ],
            [
              "离线打底 + 在线纠偏",
              "先用 58 万次旧数据离线训到 87%，再让模型亲自去抓 2.8 万次专门修自己的盲区，把成功率推到 96%。"
            ]
          ]
        ],
        [
          "为什么“抓完放回”96%，换成“清空料箱”掉到 76%？",
          "同一套策略在两种测试里差了 20 个百分点，点出了机器人评测的关键分水岭。",
          [
            {
              "src": "assets/yearbook-media/real-grasp-4-12.webp",
              "caption": "QT-Opt 清空料箱连续记录：易抓取物体被逐步移出后，剩余扁平、光滑与贴角物体主导后续回合。",
              "source": "https://arxiv.org/html/1806.10293v1",
              "type": "img"
            }
          ],
          [
            [
              "物体池会不会越来越难",
              "放回测试每次都把抓到的丢回箱里，难度不变；清空料箱会先拿走好抓的，越往后越剩扁平、光滑或卡在角落的物体，前 30 抓成功率随之降到 76%。"
            ],
            [
              "给工业落地的提醒",
              "把实验室抓取率换算成仓库效率时，必须看清测试条件里有没有这种“难题越积越多”的效应。"
            ]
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
      "type": "里程碑",
      "cover": {
        "src": "assets/yearbook-media/real-grasp-4-13.webp",
        "caption": "QT-Opt 的两组测试物品。物体的形状、材质和可夹持部位各异。",
        "source": "https://arxiv.org/html/1806.10293v1",
        "type": "img"
      },
      "tracks": [
        "rl-rsi",
        "data-scaling"
      ],
      "brief": [
        [
          "前序局限",
          "传统视觉抓取只拍一张照就闭眼伸手，物体一滚或一滑就抓空；而当时物理仿真还不够逼真，很难直接迁移到真机。"
        ],
        [
          "核心机制",
          "本质上是连续动作版的深度 Q 学习：网络看当前画面给候选动作打分（预测最终抓起来的把握），每步随机撒点挑最高分动作挪一小步、立刻重拍画面，全程只靠最后抓没抓起来的 0/1 结果反推每步好坏。"
        ],
        [
          "关键实证",
          "7 台真机先攒 58 万次历史数据离线训到 87%，再让策略亲自上机微调 2.8 万次，未见物体“抓完放回”成功率升至 96%；但“清空料箱”前 30 抓降至 76%。"
        ],
        [
          "边界与未解问题",
          "极度依赖多机并行与自动复位料箱；清箱实验说明，好抓的被拿走后，剩下的扁平、贴角硬骨头会越积越多，拉低持续成功率。"
        ]
      ]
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
      "type": "里程碑",
      "lead": "2022 年 Google 提出 SayCan，首次让大语言模型当机器人的“大脑”：语言模型负责想“接下来该干嘛”，底层技能评估“现在干不干得了”，两者相乘选出下一步。次年的 PaLM-E 则直接把相机画面喂进语言模型，让大脑自己看现场做规划。",
      "cover": {
        "src": "https://say-can.github.io/img/demo_sequence_compressed.mp4",
        "caption": "SayCan 按语言指令依次调用厨房操作技能。每次选择技能时，系统都重新估计当前状态下的可行性。",
        "source": "https://say-can.github.io/",
        "type": "video",
        "poster": "assets/agent-demo-say.webp"
      },
      "sections": [
        [
          "SayCan 怎么防止大模型“纸上谈兵”？",
          "面对“饮料洒了帮我擦一下”，语言模型会给“拿起海绵”打最高分，但此时海绵根本不在机械臂够得着的范围内。",
          [
            {
              "src": "assets/yearbook-media/saycan-tabletop.webp",
              "type": "img",
              "caption": "SayCan 开放的桌面仿真评测环境：用于检验长程组合指令下的技能排序与空间约束理解。",
              "source": "https://say-can.github.io/"
            }
          ],
          [
            [
              "两个分数相乘",
              "语言模型只管“干完哪步离目标更近”，技能价值函数只管“站在当前位置能不能干成”。海绵够不着时，“拿起海绵”的可行分接近 0，乘完自动落选，“先找海绵”排到第一。"
            ],
            [
              "每做完一步重新打分",
              "等机器人走到海绵旁边，画面变了，“拿起海绵”的可行分立刻升高，流程自然往下走。"
            ]
          ]
        ],
        [
          "101 条真机指令：想对了 84%，做成了 74%",
          "2022 年 8 月公布的 PaLM-SayCan 实验在真实办公厨房里测试了 101 条多步指令，把“想得对”和“做得成”拆开统计。",
          [
            {
              "type": "video",
              "src": "https://say-can.github.io/img/saycan_drawer_compressed_2.mp4",
              "caption": "PaLM-SayCan 真实厨房演示：按多步规划依次完成开抽屉取米饼、暂放、关抽屉与再次抓取。",
              "source": "https://say-can.github.io/#new-capability"
            }
          ],
          [
            [
              "拆开看规划和执行",
              "84% 说明大模型大多能拆出合理步骤，但最后只有 74% 完整成功——差出来的 10% 是底层抓取、开抽屉等动作失误造成的。"
            ],
            [
              "统计口径局限",
              "这两个总分还没细分到“到底是导航、开抽屉还是抓取最容易翻车”。"
            ]
          ]
        ],
        [
          "2023 年 3 月 · PaLM-E：让语言模型直接“看图规划”",
          "相比 SayCan 绕道给固定技能打分，PaLM-E 直接把图像和连续状态编成向量送进语言模型。",
          [],
          [
            [
              "图像直接进大模型",
              "模型根据任务和实时画面生成下一条子指令，底层执行完再回传新画面，开启了多模态具身规划路线。"
            ]
          ]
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
      ],
      "tracks": [
        "agents",
        "vla"
      ],
      "brief": [
        [
          "前序局限",
          "纯文本大模型懂常识，但看不见现场——你让它清理洒掉的饮料，它可能直接下令“拿起海绵”，却不知道海绵还在三米外。"
        ],
        [
          "核心机制",
          "SayCan 给每个候选技能算两个分：语言模型打“合不合逻辑”的分，技能价值函数打“现在能不能做成”的分，相乘最高者执行；PaLM-E 则直接把图像和状态编码塞进大模型，看图输出下一步指令。"
        ],
        [
          "关键实证",
          "2022 年 8 月 PaLM-SayCan 在真实厨房测了 101 条指令：84% 规划对了步骤，74% 最终在真机上完整做完。"
        ],
        [
          "边界与未解问题",
          "规划对（84%）到真正做成（74%）掉了 10 个百分点，说明底层执行仍是短板；且 SayCan 只能调用预先写好的技能库，库里没有的动作就做不了。"
        ]
      ],
      "compare": {
        "title": "SayCan 与 PaLM-E 规划方式对照",
        "columns": [
          "代表工作",
          "怎么看现场",
          "怎么选下一步",
          "最大优点",
          "核心短板"
        ],
        "rows": [
          [
            "SayCan (2022.04)",
            "靠每个技能自己的价值函数打可行分",
            "语言逻辑分 × 现场可行分，选乘积最高的技能",
            "不用重训大模型，就能把规划接到真机技能库",
            "只能选固定技能库里的动作，库外操作干不了"
          ],
          [
            "PaLM-E (2023.03)",
            "把相机画面和状态直接编码输进大模型",
            "大模型看完现场直接吐出下一条文字指令",
            "大脑能直接看见现场变化，支持开放重规划",
            "底层动作仍靠独立策略执行，高层和底层分开跑"
          ]
        ]
      }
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
      "lead": "2022–2023 年，Google 的 RT-1 和 RT-2 把机器人控制带进了“通用大模型”时代。RT-1 证明一个模型能同时学会 700 多种真机任务；RT-2 则把动作直接当成“文字词元”塞进互联网视觉语言大模型（VLM）里一起训，正式确立了 VLA（视觉—语言—动作）范式。",
      "links": [
        [
          "discussion-scaling.html#diversity",
          "规模实验 · 任务多样性与示范数量"
        ]
      ],
      "sections": [
        [
          "RT-1：用一套模型吃下 700 多种任务",
          "Google 团队用 13 台移动操作机器人在 17 个月里攒下约 13 万条真机示范，验证单一策略同时驾驭数百种日常操作的可行性。",
          [
            {
              "type": "video",
              "src": "https://robotics-transformer1.github.io/img/rt1_mosaic_comp.mp4",
              "poster": "assets/rt1.webp",
              "caption": "RT-1 多任务真机评测实录：单一策略根据不同自然语言指令连续输出机械臂、夹爪与移动底盘动作。",
              "source": "https://robotics-transformer1.github.io/"
            }
          ],
          [
            [
              "统一离散输出",
              "把末端怎么移、手腕怎么转、夹爪开多大统统切成离散编号，让一个 Transformer 以每秒 3 次的频率边看画面边吐动作，上一秒把东西碰歪了，下一秒立刻能看见。"
            ]
          ]
        ],
        [
          "关键实验：为什么“任务种类多”比“同任务堆量”更重要？",
          "RT-1 用几组对照实验，分清了“组合新指令”和“适应新环境”的难度差，并量化了数据多样性的价值。",
          [],
          [
            [
              "三种考场难度不同",
              "练过的任务 97%；练过的动作和物体重新搭配（53 项新组合）有 76%；但直接换一个新厨房背景就掉到 59%，说明适应新环境比组合新指令难得多。"
            ],
            [
              "表 7 消融结论",
              "砍掉 25% 的任务种类、但保留 97% 的总轨迹数后，新任务成功率从 76% 降到 67%，有干扰物时从 83% 骤降到 42%——证明光靠重复堆量救不了泛化，多样性才是硬道理。"
            ]
          ]
        ],
        [
          "2023 年 7 月 · RT-2：把动作变成“词”，确立 VLA 范式",
          "RT-2 直接把机械臂动作编成文本词元，放进互联网预训练的视觉语言大模型里联合训练。",
          [
            {
              "src": "assets/rt2.mp4",
              "caption": "RT-2 架构原理示意：将连续动作离散编码为 VLM 词元，与互联网图文任务共享自回归解码器。",
              "source": "https://robotics-transformer2.github.io/",
              "type": "video",
              "poster": "assets/rt2.webp"
            }
          ],
          [
            [
              "借互联网知识理解指令",
              "听到“拿起灭绝的动物”，模型能靠网页知识认出桌上的恐龙玩具并去抓；但论文明确指出，互联网只扩展了语义理解，真机能做出的物理动作仍受限于机器人示范数据。"
            ]
          ]
        ]
      ],
      "type": "里程碑",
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
      ],
      "tracks": [
        "vla"
      ],
      "brief": [
        [
          "前序局限",
          "以前抓东西、开抽屉、倒水要分别训不同的小模型，既不能举一反三，也听不懂没见过的物体名称和绕弯子的指令。"
        ],
        [
          "核心机制",
          "RT-1 用统一 Transformer 看最近几帧画面和指令，每秒 3 次输出离散动作；RT-2 更进一步，把机械臂动作编成一串数字文本，和互联网图文问答数据混在一起微调同一个 VLM。"
        ],
        [
          "关键实证",
          "RT-1 用 13 台机器 17 个月采的 13 万条数据，已见任务达 97%、新组合达 76%、换厨房背景降到 59%；表 7 消融显示，把训练任务种类砍掉四分之一（数据总量仍留 97%），干扰物场景成功率会从 83% 暴跌到 42%。"
        ],
        [
          "边界与未解问题",
          "每秒只更新 3 次且动作要离散分箱，做不了高频精细动作和叠衣服；RT-2 能靠互联网知识听懂新概念，但手头能做的物理动作依然超不出机器人训练数据的范围。"
        ]
      ],
      "compare": {
        "title": "RT-1 与 RT-2 核心做法对照",
        "columns": [
          "模型版本",
          "核心做法",
          "训练数据",
          "动作输出方式",
          "突破与边界"
        ],
        "rows": [
          [
            "RT-1 (2022.12)",
            "图像压缩 + 统一多任务 Transformer",
            "13 台机器 17 个月采约 13 万条真机数据（700+ 任务）",
            "离散动作编号，每秒 3 次闭环",
            "跑通一模多能，证明任务多样性最关键；换背景仍掉到 59%"
          ],
          [
            "RT-2 (2023.07)",
            "把动作编成文本词元，放进互联网 VLM 一起微调（VLA 起点）",
            "互联网图文问答语料 + RT-1 等真机轨迹混合训练",
            "由 VLM 直接自回归吐出动作文本词元",
            "能听懂“灭绝动物”对应恐龙玩具，但不增加新的物理动作技能"
          ]
        ]
      }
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
      "lead": "2023 年春，ACT 和 Diffusion Policy 几乎同时改写了模仿学习的做法：以前机器人每看一眼只猜“下一步怎么动”，现在改成一次预测“接下来一整段连续动作（动作块）”。这一改直接治好了长任务越走越偏和动作“取平均导致撞墙”两大顽疾。",
      "links": [
        [
          "discussion-rl.html#action",
          "动作序列与控制周期"
        ]
      ],
      "sections": [
        [
          "一次预测一段动作，治好“越走越偏”和“取平均撞墙”",
          "精细双臂操作要求两只手紧密配合（比如一手扶住电池盒，另一手对准插入），按段预测连续动作直接压缩了决策步数。",
          [
            {
              "src": "https://tonyzhaozh.github.io/aloha/resources/slot_battery.mp4",
              "caption": "ACT 真机双臂装电池：一侧夹爪稳定固定电池槽，另一侧完成电池姿态微调与推入。",
              "source": "https://tonyzhaozh.github.io/aloha/",
              "type": "video",
              "poster": "assets/yearbook-media/action-alo-2.webp"
            }
          ],
          [
            [
              "ACT（动作块 + 平滑融合）",
              "一次预测未来几十步，把几百步的长任务压缩成十几次决策，误差没机会越滚越大；把前后预测的重叠部分加权平均，动作丝滑不卡顿。"
            ],
            [
              "Diffusion Policy（扩散去噪）",
              "从随机噪声出发，盯着当前画面一步步“洗”出一条完整动作轨迹，既能精准表达“要么从左、要么从右”的多路径选择，又不用离散分箱。"
            ]
          ]
        ],
        [
          "一次执行几步？平滑和反应的拉锯战",
          "在夹爪刚碰到物体的瞬间，一次下发多少步动作、模型算一步要多久，决定了机器人来不来得及纠偏。",
          [
            {
              "src": "assets/dp.mp4",
              "caption": "Diffusion Policy 真机翻正杯子录像（原片标注四倍速）：展示连续非对称接触中的平滑动作序列生成。",
              "source": "https://diffusion-policy.cs.columbia.edu/",
              "type": "video",
              "poster": "assets/dp.webp"
            }
          ],
          [
            [
              "动作块长度的权衡",
              "夹爪刚碰上杯子时，如果一口气执行太长的旧动作块，就会盲目继续合拢；缩短每次执行的步数能更早看新画面纠偏，但扩散模型每算一次都要多步去噪，延迟成了瓶颈（这也直接催生了后来的 π₀ 流匹配）。"
            ]
          ]
        ],
        [
          "从论文走向企业研究：丰田研究院的采纳",
          "2023 年 9 月 19 日，丰田研究院（TRI）明确宣布用 Diffusion Policy 训练机器人技能，标志着扩散动作策略迅速进入企业级研究管线。",
          [
            {
              "src": "assets/toyota.webp",
              "caption": "丰田研究院于 2023 年 9 月公布的机器人示教与技能训练平台。",
              "source": "https://www.youtube.com/watch?v=w-CGSQAO5-Q",
              "type": "img"
            }
          ],
          [
            [
              "研究平台与量产的区别",
              "公告证明方法在企业研究环境的多类技能上跑通了；至于工业产线关心的长期节拍、停机维护与客户验收，仍需独立验证。"
            ]
          ]
        ]
      ],
      "type": "里程碑",
      "cover": {
        "src": "assets/yearbook-media/action-6-1.webp",
        "caption": "Diffusion Policy 图 2。研究者在两种机器人平台上测试了多项真实操作。",
        "source": "https://arxiv.org/html/2303.04137v1",
        "type": "img"
      },
      "tracks": [
        "vla"
      ],
      "brief": [
        [
          "前序局限",
          "一步步猜动作在精细双臂任务里很容易误差越滚越大；而且人类示范常有多种绕法（比如从左绕或从右绕），传统回归模型一取平均就会直直撞上去。"
        ],
        [
          "核心机制",
          "ACT 用变分自编码器 + Transformer 一次吐出未来几十步动作，再把相邻两次预测的重叠段做平滑平均；Diffusion Policy 把动作生成做成类似画图的“从噪声逐步去噪”，天然能学出多条不同路径，每次只执行前几步就重新看画面。"
        ],
        [
          "关键实证",
          "两者在双臂装电池、拉拉链、翻正杯子等精细真机任务上大幅超越单步模仿；2023 年 9 月，丰田研究院（TRI）公开宣布在技能训练平台上采用 Diffusion Policy。"
        ],
        [
          "边界与未解问题",
          "动作块一次执行太长，刚碰到物体时会来不及收手；执行太短又会频繁调用模型，扩散去噪多步计算带来的延迟会卡住控制频率。"
        ]
      ],
      "compare": {
        "title": "ACT 与 Diffusion Policy 动作块做法对照",
        "columns": [
          "代表方法",
          "怎么生成动作块",
          "怎么处理多种示范路径",
          "怎么闭环执行",
          "主要代价"
        ],
        "rows": [
          [
            "ACT (2023.04)",
            "CVAE + Transformer 一次吐出未来几十步",
            "靠 CVAE 隐变量吸收不同的示范风格",
            "每步都预测整段，把重叠部分加权平均平滑执行",
            "推理极快适合高频双臂，但表达复杂多路径不如扩散强"
          ],
          [
            "Diffusion Policy (2023.03)",
            "盯着画面从高斯噪声逐步去噪洗出动作序列",
            "原生学出多峰动作分布，不会把左右两条路平均成撞墙",
            "一次算长序列，只执行前几步就重看画面再算",
            "多步去噪算力开销大，限制了最高控制频率"
          ]
        ]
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
      "lead": "以前每个机器人实验室只在自家机械臂上采小数据集，策略换一台机器就废。2023 年 10 月，Google DeepMind 联合数十家机构推出 Open X-Embodiment，首次把不同机器人的轨迹统一成同一格式，并用 RT-1-X 证明：把别家机器人的数据混进来一起训，真能帮小数据实验室大幅提分。",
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
          "把别家机器人的数据混进来，真的能互帮互助吗？",
          "不同机械臂关节数、夹爪和视角千差万别，跨本体预训练最大的疑问是：别家机器的经验会不会反而把本地控制带偏？",
          [
            {
              "src": "assets/research-media/model/rtx-overview.webp",
              "caption": "RT-X 合作组的多平台实验。各实验室用自己的相机、末端工具和任务验收条件。",
              "source": "https://robotics-transformer-x.github.io/",
              "type": "img"
            }
          ],
          [
            [
              "小数据站点收益最明显",
              "在 5 个数据较少的实验室场景里，RT-1-X 比各站点只用本地数据训出的策略平均成功率高出约 50%，证明跨本体共享底层视觉与操作先验确实有效。"
            ],
            [
              "怎么读这 50% 增益",
              "它比的是同一个站点里“联合训练 vs. 仅本地训练”的相对提升，而不是把难度不同的各实验室绝对分数硬放一起比。"
            ]
          ]
        ],
        [
          "格式统一了，跨本体还有哪道墙没翻过去？",
          "Open X-Embodiment 打通了数据格式和联合训练，但物理层的硬件差异并没有消失。",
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
          ],
          [
            [
              "物理差异仍在",
              "每台机器的坐标系、控制频率、工作空间与相机安装位仍由各站点决定，模型必须靠足够样本去记住不同本体的映射。"
            ],
            [
              "未见新本体的边界",
              "实验主要证明“参与过预训练的本体能从中受益”；如果换到一台训练集从未见过的新构型或新夹爪，能否零样本接管仍需单独微调检验。"
            ]
          ]
        ]
      ],
      "type": "里程碑",
      "cover": {
        "src": "assets/yearbook-media/open-data-ox-6.webp",
        "caption": "Open X-Embodiment 的数据构成。不同机器人的轨迹数量和技能分布差异很大。",
        "source": "https://robotics-transformer-x.github.io/",
        "type": "img"
      },
      "tracks": [
        "data-scaling",
        "vla"
      ],
      "brief": [
        [
          "前序局限",
          "各实验室硬件构型、相机位置和动作格式互不兼容，数据分散成孤岛，单个实验室很难攒出足够泛化的训练规模。"
        ],
        [
          "核心机制",
          "把数十家机构、多种机械臂的真机示范统一对齐到同一数据格式与动作接口，用同一个策略模型（RT-X）做跨本体联合预训练。"
        ],
        [
          "关键实证",
          "在 5 个本地数据量较小的实验室场景里，跨本体联合训练的 RT-1-X 相比仅用本站数据训练的策略，平均成功率提高约 50%。"
        ],
        [
          "边界与未解问题",
          "数据格式统一不等于物理层统一——各站点的坐标系、控制频率与相机布局仍各异；收益验证的是“训练集见过的本体”，全新构型或新夹爪仍需目标机微调。"
        ]
      ]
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
      "lead": "每训完一个大模型都拉到真机上挨个复测耗时数周、根本跑不起，可普通仿真器里的分数又常和真机完全相反。2024 年 5 月的 SIMPLER 给出了务实解法：先用真机轨迹把模拟器的动作响应调准、再对齐背景视觉，虽然仿真绝对分还是偏低，但排出来的模型名次和真机相关性高达 0.973。",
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
          "#read/annal-libero",
          "2023 年 · LIBERO 的任务划分"
        ]
      ],
      "sections": [
        [
          "普通仿真器为什么排不准？控制响应和视觉外观两道关",
          "同样发一条末端位移指令，模拟臂和真机到达时间、超调量不一样，下一帧画面立刻岔开，误差越滚越大。",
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
          ],
          [
            [
              "先调动力学，再对齐画面",
              "SIMPLER 先拿真机轨迹做系统辨识，把虚拟臂的动作响应调得和真机一致，再用绿幕替换和纹理对齐缩小视觉落差，把仿真改造成可控的对照考场。"
            ]
          ]
        ],
        [
          "仿真分只有真机一半，为什么照样能精准挑模型？",
          "论文附录表 XI 揭示了仿真评测最核心的实用原则：筛模型看的是相对排序，而非绝对分一模一样。",
          [
            {
              "src": "assets/yearbook-media/benchmarks-8-5.webp",
              "caption": "视觉匹配实验。研究者对齐真实场景与仿真场景的背景、视角和物体位置。",
              "source": "https://arxiv.org/html/2405.05941v1",
              "type": "img"
            }
          ],
          [
            [
              "0.973 的排名相关性",
              "Google Robot 抓罐上某版 RT-1 真机 85.3%、仿真仅 41.0%，但把 5 个策略版本放在一起排座次，虚实相关系数高达 0.973——研发期完全够用它先筛掉弱模型。"
            ]
          ]
        ],
        [
          "校准不是一劳永逸：换硬件或柔性任务得重标",
          "SIMPLER 覆盖了 Google Robot 四组任务（抓罐、移物、开抽屉等）和 WidowX 四组桌面操作（放勺子、叠积木等）。",
          [],
          [
            [
              "跨任务族需重新抽检",
              "0.973 来自同一任务上多策略版本的横向对照；一旦换到易形变柔性物体或全新机械臂，仿真排名是否还准，必须重新拿真机抽样验收。"
            ]
          ]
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
      "type": "里程碑",
      "cover": {
        "src": "assets/yearbook-media/benchmarks-8-4.webp",
        "caption": "SIMPLER 比较真实手臂和两种仿真控制配置。在相同指令下，末端到达的位置会有偏差。",
        "source": "https://arxiv.org/html/2405.05941v1",
        "type": "img"
      },
      "tracks": [
        "sim-deploy"
      ],
      "brief": [
        [
          "前序局限",
          "普通仿真器和真机存在两大落差——控制延迟/超调不同导致轨迹岔开，画面背景光照不同导致视觉策略认不出物体，结果仿真榜单和真机表现南辕北辙。"
        ],
        [
          "核心机制",
          "两步校准仿真考场：① 在真机录参考轨迹做系统辨识，把虚拟臂动力学响应调到贴合真机；② 用绿幕替换与纹理对齐缩小背景与物体外观视觉落差。"
        ],
        [
          "关键实证",
          "在 Google Robot 抓罐任务上，某版 RT-1 真机 85.3%、校准仿真 41.0%（绝对分低一半），但 5 个策略版本的虚实 Pearson 排名相关系数高达 0.973。"
        ],
        [
          "边界与未解问题",
          "SIMPLER 证明“排准名次”比“绝对分相等”更实用，但校准不是一劳永逸——一旦换成接触更复杂的柔性物体或全新机械臂，仍需抽样用真机重新标定。"
        ]
      ]
    },
    {
      "id": "annal-demonstrations",
      "anchor": "2402.10329",
      "period": "2024 年 2–3 月",
      "title": "UMI 与 DROID：手持示范和真机数据",
      "lane": "a",
      "members": [
        "2402.10329",
        "2403.12945"
      ],
      "lead": "真机数据贵、采集慢，怎么低成本攒出跨场景示范？2024 年春出现两条代表路线：UMI 让人直接拿便携式手持夹爪随时随地采数据，再迁移到机械臂上；DROID 则反其道而行之，统一一套真机硬件标准，让 13 家机构在 564 个真实场景里采集 7.6 万条真机轨迹。",
      "links": [
        [
          "discussion-data.html",
          "数采专题 · 机器人示范数据"
        ],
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
          "UMI：手持夹爪采的数据，怎么让真机听懂？",
          "操作员直接用手持夹爪完成摆杯、投掷等动作，策略学习预测相对末端位姿和夹爪开合度，再部署到目标机械臂上。",
          [
            {
              "src": "https://umi-gripper.github.io/videos/task_cup_arrangement_1x_compressed.mp4",
              "caption": "UMI 团队的原速摆杯录像。腕部相机跟随夹爪靠近杯柄，机器人再把杯子移到目标位置。",
              "source": "https://umi-gripper.github.io/",
              "type": "video",
              "poster": "assets/yearbook-media/demonstrations-umi-7.webp"
            }
          ],
          [
            [
              "延迟补偿是迁移关键",
              "人手反应极快，而机械臂从拍照、推理到执行存在系统延迟。动态投掷实验中策略本身不变，仅取消延迟补偿，成功率就从 105/120 跌到 69/120。"
            ]
          ]
        ],
        [
          "DROID：把标准化真机推进 564 个真实场景",
          "为了保留机械臂真实状态同时打破单实验室背景局限，DROID 联合 13 家机构用同一套硬件配置走出实验室。",
          [
            {
              "type": "img",
              "src": "assets/yearbook-media/teaching-droidfig.webp",
              "caption": "DROID 图 1。移动桌承载机械臂与相机，操作者通过手柄控制末端运动。",
              "source": "https://arxiv.org/html/2403.12945v1"
            }
          ],
          [
            [
              "真机保真与搬运账单",
              "7.6 万条轨迹完整记录了机械臂执行后的真实本体状态，但背后对应的是大量设备运输、相机标定与环境复位的现场工程成本。"
            ]
          ]
        ]
      ],
      "type": "里程碑",
      "sources": [],
      "cover": {
        "src": "assets/yearbook-media/demonstrations-9-7.webp",
        "caption": "UMI 图 7。真机执行时，腕部相机随夹爪一起靠近杯子和衣物。",
        "source": "https://arxiv.org/html/2402.10329v1",
        "type": "img"
      },
      "tracks": [
        "data-scaling"
      ],
      "brief": [
        [
          "前序局限",
          "固定在实验室里的遥操作采集成本高、搬不动，导致训练数据背景单一，策略一换房间或桌子就失效。"
        ],
        [
          "核心机制",
          "UMI 用装有鱼眼相机和追踪器的便携夹爪记录人类腕部画面、末端轨迹与开合度，并靠延迟补偿对齐真机控制；DROID 则用统一规格的 Franka 移动推车在数百个真实场景直接采集真机轨迹。"
        ],
        [
          "关键实证",
          "UMI 在动态投掷实验中取消延迟补偿后，成功率从 105/120 骤降至 69/120，说明时序对齐是手持迁移命门；DROID 联合 13 家机构在 564 个场景采得约 7.6 万条真机轨迹。"
        ],
        [
          "边界与未解问题",
          "手持夹爪脱离了真机本体动力学，极易受动作延迟与视觉视角差影响；标准化真机采集虽然保真，但设备搬运、标定与现场复位成本依然高昂。"
        ]
      ],
      "compare": {
        "title": "UMI 与 DROID 跨场景采集路线对照",
        "columns": [
          "代表路线",
          "采集载体",
          "记录内容",
          "核心优势",
          "主要代价与瓶颈"
        ],
        "rows": [
          [
            "UMI (2024.02)",
            "便携式手持夹爪（配腕部相机与追踪）",
            "腕部画面、相对末端位姿与夹爪开合度",
            "摆脱真机束缚，随时随地低成本跨场景采数据",
            "不含真机动力学；高度依赖时序与延迟补偿对齐"
          ],
          [
            "DROID (2024.03)",
            "13 家机构统一规格的 Franka 真机平台",
            "564 个场景、约 7.6 万条含真机实际状态的轨迹",
            "数据直接包含机械臂真实执行状态，无跨载体失真",
            "设备搬运、现场标定与任务复位的人力时间成本高"
          ]
        ]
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
      "lead": "2024 年 10 月，Physical Intelligence 发布 π₀：把擅长“看图听话”的视觉语言模型（VLM）和擅长“高频精细动作”的流匹配专家拼在一起，用跨 7 种机器人的约 1 万小时数据预训练，首次用一套架构搞定了双臂叠衣服、清桌面、折纸盒等柔性长任务。",
      "brief": [
        [
          "前序局限",
          "RT-2 这类早期 VLA 把动作切成离散词元，每秒只能输出几次，做不了 50 Hz 的高频精细操作，面对一提就变形的软布料很容易失控。"
        ],
        [
          "核心机制",
          "大脑和手分工——预训练 VLM（PaliGemma）负责看多路相机和读指令，后面接一个独立的 3 亿参数“流匹配动作专家”，直接把噪声连续平滑地积分成 50 Hz 高频动作块。"
        ],
        [
          "关键实证",
          "用 7 种机器人、68 类任务、超 1 万小时数据预训练；微调后在真机叠衣、清桌、装盒等长任务上稳定闭环执行，并于 2025 年 2 月开源权重。"
        ],
        [
          "边界与未解问题",
          "长任务论文多按步骤分段打分，真机效果仍很吃相机视角、微调数据量和控制频率；纯模仿预训练还没解决陌生家庭泛化和边干边改错的问题。"
        ]
      ],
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
          "架构核心：为什么给 VLM 外挂一个“流匹配动作专家”？",
          "π₀ 用混合专家结构把“看懂指令”和“高频控手”拆开，奠定了此后两年主流 VLA 的标准设计。",
          [
            {
              "src": "assets/yearbook-media/pi-zero-10-4.webp",
              "caption": "π₀ 官方架构图：VLM 骨干编码多视角图像与语言指令，流匹配动作专家读取机器人本体状态并将高斯噪声连续积分成高频动作块。",
              "source": "https://arxiv.org/html/2410.24164v1",
              "type": "img"
            }
          ],
          [
            [
              "两套权重各干各的",
              "VLM 保留互联网学来的语义理解，动作专家专门算连续关节动作，只通过注意力读取 VLM 的理解结果，防止低层控制训练把大模型“训傻”。"
            ],
            [
              "流匹配生成高频动作",
              "不用离散分箱，像沿直线把噪声拉成平滑轨迹一样，直接输出 50 Hz 连续双臂动作块，推理也比早期扩散更快。"
            ],
            [
              "7 种机器人混在一起训",
              "把单臂、双臂、移动平台不同维度的动作统一补齐对齐，让不同硬件共享底层操作手感。"
            ]
          ]
        ],
        [
          "真机检验：为什么“叠衣服”最能看出实力？",
          "抓硬物体只要瞄准固定轮廓，而软布料每提一角都会塌陷变形，极度考验高频视觉闭环和双手配合。",
          [
            {
              "src": "assets/yearbook-media/pi-zero-10-13.webp",
              "caption": "π₀ 论文多阶段折衣序列：双臂夹爪持续依据实时视觉反馈调整抓点，完成展平、对折与叠放。",
              "source": "https://arxiv.org/html/2410.24164v1",
              "type": "img"
            },
            {
              "src": "https://www.youtube-nocookie.com/embed/Oa19cq_MxE0",
              "caption": "π₀ 官方真机演示：同一架构经预训练与微调后在双臂折衣、桌面清理与纸盒装配等任务上的连续闭环执行。",
              "source": "https://www.youtube.com/watch?v=Oa19cq_MxE0",
              "type": "embed"
            }
          ],
          [
            [
              "软布料逼出高频闭环",
              "双手必须高频重看画面、实时微调抓点，才能把衣服展平叠齐；读论文分数时要注意它采用的是分阶段进度分，而非简单的全对/全错。"
            ],
            [
              "预训练打底 + 微调冲刺",
              "预训练给了通用的鲁棒性和纠偏底子，但真正把叠衣做到高可靠，仍需高质量任务微调——这也引出了后来的 π₀.₅ 和 RECAP。"
            ]
          ]
        ],
        [
          "2025 年 2 月开源：成为全行业共同起跑线",
          "2025 年 2 月 4 日团队开放了 π₀ 和 π₀-FAST 的预训练权重与代码，让外部团队第一次能在自家机械臂上直接微调大模型。",
          [],
          [
            [
              "统一研究基线",
              "开源权重迅速成为此后强化学习、仿真校准（SimFoundry）和记忆编排（Pigey）研究的共同底座，大幅拉齐了各机构的对照基准。"
            ]
          ]
        ]
      ],
      "type": "里程碑",
      "cover": {
        "src": "assets/yearbook-media/pi-zero-10-6.webp",
        "caption": "π₀ 训练使用的多种机器人。单臂、双臂和移动平台的动作维度各不相同。",
        "source": "https://arxiv.org/html/2410.24164v1",
        "type": "img"
      },
      "tracks": [
        "vla"
      ]
    },
    {
      "id": "annal-synthetic-demonstrations",
      "anchor": "2503.14734",
      "period": "2025 年 3 月–2026 年 3 月",
      "title": "合成示范与双臂仿真：GR00T N1、RoboTwin 2.0 与 RoboCasa365",
      "lane": "a",
      "type": "里程碑",
      "tracks": [
        "sim-deploy",
        "data-scaling"
      ],
      "members": [
        "2503.14734",
        "K41"
      ],
      "lead": "2025 年 3 月到 2026 年 3 月，GR00T N1、RoboTwin 2.0 和 RoboCasa365 接连用物理仿真批量造双臂与厨房数据。三组实验给出了很清醒的答案：合成轨迹在缺背景变化时能救急，但质量参差或配比不当时，混进真机/人工数据反而会掉分。",
      "cover": {
        "src": "assets/yearbook-media/synthetic-demonstrations-groot-8.webp",
        "caption": "GR00T N1 图 8。团队在实体 GR-1 上测试双手操作，画面取自策略执行过程。",
        "source": "https://arxiv.org/html/2503.14734",
        "type": "img"
      },
      "sections": [
        [
          "DexMimicGen：双臂交接怎么对齐左右手节奏？",
          "单臂 MimicGen 只要跟着单个物体搬坐标，但双臂交接一旦各自挪位置，很容易出现“接的手还没到、递的手已经松开”。",
          [
            {
              "src": "https://dexmimicgen.github.io/resources/dp/transport.mp4",
              "caption": "DexMimicGen 的双臂搬运任务。递交物体时，两侧夹爪必须在同一段时间内到达交接位置。",
              "source": "https://dexmimicgen.github.io/",
              "type": "video",
              "poster": "assets/yearbook-media/synthetic-demonstrations-dexm-10.webp"
            }
          ],
          [
            [
              "同步约束 + 仿真筛错",
              "先把双臂示范按物体拆段，换新布局后分别变换坐标，在交接点强加同步或先后约束，最后跑一遍仿真删掉碰撞和掉落的失败回合，用 60 条示范扩出 2.1 万余条有效双臂轨迹。"
            ]
          ]
        ],
        [
          "GR00T N1 中的合成数据账怎么算？",
          "GR00T N1 在表 1 中明确列出了基于 DexMimicGen 的仿真数据生成器。",
          [
            {
              "src": "assets/yearbook-media/synthetic-demonstrations-groot-2.webp",
              "caption": "GR00T N1 图 1。训练材料包括真实机器人轨迹、合成数据、网络数据和人类视频。",
              "source": "https://arxiv.org/html/2503.14734",
              "type": "img"
            }
          ],
          [
            [
              "多源混训的归因边界",
              "仿真器能低成本同步吐出物体状态、相机画面和精确动作标签，但 GR00T N1 同时混入了大量其他语料，最终成绩不能全算在合成数据头上。"
            ]
          ]
        ],
        [
          "RoboTwin 2.0：杂乱桌面上从 9% 拉到 42%，但并非项项都涨",
          "作者从 50 项仿真任务里挑出 4 项搬到真机桌面，测试加 1,000 条随机化仿真示范到底管不管用。",
          [
            {
              "type": "video",
              "src": "https://robotwin-platform.github.io/RoboTwin2.0_video.mp4",
              "caption": "RoboTwin 2.0 作者的项目录像，包含双臂任务、示范生成与随机化场景。",
              "source": "https://arxiv.org/html/2506.18088v2",
              "poster": "assets/simulation-media/robotwin.webp"
            },
            {
              "src": "https://robotwin-platform.github.io/doc/tasks/task_video_clean/stack_bowls_two/aloha-agilex_world.mp4",
              "caption": "双臂叠碗的标准仿真场景。真机对照另行改变桌面背景和杂乱程度。",
              "source": "https://robotwin-platform.github.io/",
              "type": "video",
              "poster": "assets/simulation-media/tw-bowls.webp"
            }
          ],
          [
            [
              "补环境变化很有效",
              "只给 10 条干净真机示范时，搬到杂乱新桌面四项平均只有 9%；混入 1,000 条随机仿真示范后跃升到 42%。"
            ],
            [
              "干净桌面出现分化",
              "在熟悉干净桌面上，叠碗从 22% 涨到 64%，但按铃反而从 36% 降到 24%，说明合成数据也会引入负迁移。"
            ]
          ]
        ],
        [
          "RoboCasa365：加入合成轨迹反而掉分的负结果",
          "2026 年 3 月的 RoboCasa365 在 365 项厨房任务上做了严格消融，泼了一盆很重要的冷水。",
          [
            {
              "type": "img",
              "src": "assets/simulation-media/kitchen-real.webp",
              "caption": "RoboCasa365 原文图 6。作者按真机的三个相机视角重新渲染仿真训练数据，以减小从模拟厨房到实体厨房的视角变化。",
              "source": "https://arxiv.org/html/2603.04356v1"
            },
            {
              "type": "video",
              "src": "https://robocasa.ai/assets/videos/scene_collage.mp4",
              "poster": "assets/simulation-media/kitchen.webp",
              "caption": "RoboCasa 厨房资产与多场景仿真布局演示。",
              "source": "https://robocasa.ai/"
            }
          ],
          [
            [
              "质量参差拖累泛化",
              "表 4 固定下游只用 10% 目标数据：纯用 300 项人工示范预训练平均 40.0%，混入 60 项 MimicGen 合成轨迹后反而降到 35.9%，未见复合任务更从 32.3% 跌到 22.7%。"
            ]
          ]
        ]
      ],
      "sources": [
        [
          "2024-10",
          "DexMimicGen · 双臂交接与同步",
          "https://arxiv.org/abs/2410.24185v1"
        ],
        [
          "2025-06-22",
          "RoboTwin 2.0 · 50 项双臂任务与四项真机对照",
          "https://arxiv.org/html/2506.18088v2"
        ],
        [
          "2026-03-04",
          "RoboCasa365 · 2,500 个厨房与虚实混合配比",
          "https://arxiv.org/html/2603.04356v1"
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
        ],
        [
          "discussion-simulation.html#robotwin",
          "专题中的任务、实验条件与原始材料"
        ]
      ],
      "brief": [
        [
          "前序局限",
          "真机双臂遥操成本极高，单臂 MimicGen 搬到双臂时又容易出现左右手交接时序错位；更关键的是，大家一直不清楚合成轨迹混进训练集到底有没有副作用。"
        ],
        [
          "核心机制",
          "DexMimicGen 给双臂交接加上同步约束，用 60 条种子生成 2.1 万条有效双臂轨迹；RoboTwin 2.0 批量做视觉与布局随机化补足环境多样性；RoboCasa365 则在 365 项厨房任务里严格对比纯人工示范与混入合成轨迹的效果。"
        ],
        [
          "关键实证",
          "RoboTwin 2.0 在杂乱新桌面，10 条真机示范加 1,000 条随机仿真示范把 4 项平均成功率从 9% 拉到 42%（但干净桌面按铃反从 36% 降到 24%）；RoboCasa365 加入 MimicGen 轨迹后，10% 目标数据下平均成功率反从 40.0% 降至 35.9%（未见复合任务从 32.3% 跌至 22.7%）。"
        ],
        [
          "边界与未解问题",
          "合成数据不是越多越好：它能补背景与视角泛化，却受限于轨迹质量与采样配比，且现有实验尚未回答“同等经费花在合成还是直接采真机更划算”。"
        ]
      ],
      "compare": {
        "title": "三项大规模合成示范工作实证对照",
        "columns": [
          "代表工作",
          "合成怎么造",
          "真机 / 基准实证",
          "暴露的边界"
        ],
        "rows": [
          [
            "GR00T N1 / DexMimicGen (2025.03)",
            "双臂子段坐标变换 + 交接同步约束，60 条种子造 2.1 万条",
            "同步产出状态、画面与动作标签并入多源预训练",
            "混在其他语料中训练，无法单算合成轨迹的独立贡献"
          ],
          [
            "RoboTwin 2.0 (2025.06)",
            "50 项双臂仿真任务统一管线 + 强环境随机化",
            "杂乱新桌面：10 真机 9% → 加 1,000 仿真升至 42%",
            "单项表现分化（干净桌面叠碗 22%→64%，按铃反降 36%→24%）"
          ],
          [
            "RoboCasa365 (2026.03)",
            "365 项厨房任务并行提供人工遥操与 MimicGen 轨迹",
            "10% 目标数据：纯人工 40.0% → 混入合成反降至 35.9%",
            "未见复合任务大跌（32.3%→22.7%），合成轨迹质量参差拖累表现"
          ]
        ]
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
      "lead": "2025 年 7 月的上海世界人工智能大会（WAIC）成了国内具身智能从“走路跳舞”转向“上台干活”的分水岭：工业码垛、餐饮制饮、康复协同与触觉灵巧手成为主角。本年鉴按现场报道、展位资料与企业自述共核实归档 18 条具名记录。",
      "links": [
        [
          "atlas.html#waic-2025",
          "本届公司与产品目录"
        ]
      ],
      "sections": [
        [
          "两类展品难度天差地别：固定码垛 vs. 实时人机协同",
          "同场亮相的展品背后控制难度完全不同，不能一概而论。",
          [
            {
              "src": "assets/yearbook-media/waic-25-12-1.webp",
              "caption": "智平方 AlphaBot 展台。供料和操作设备沿机器人的工作范围布置。",
              "source": "https://www.cls.cn/detail/2097220",
              "type": "img"
            }
          ],
          [
            [
              "看任务语境分高下",
              "智平方展示的工业码垛来料和落点边界清晰，偏结构化节拍；傅利叶的康复系统必须实时顺应使用者的肢体发力与节奏，考的是实时交互柔顺控制。"
            ]
          ]
        ],
        [
          "展会资料分账：亲眼跑动 vs. 静态展位",
          "大型展会常有生态联展与宣传口径混杂，归档时必须把证据来源分清。",
          [
            {
              "src": "assets/yearbook-media/waic-25-12-2.webp",
              "caption": "傅利叶展台的 GR-3。现场报道将这台人形机器人和康复训练设备分别列出。",
              "source": "https://www.cls.cn/detail/2097220",
              "type": "img"
            }
          ],
          [
            [
              "逐条标明出处类型",
              "例如戴盟 Sparky 1 / Daimon One 亮相于华为生态展台（同时标注产品方与展台方），他山科技来自现场采访，银河通用可追至 B616 展位指南——下方列表全部按证据类型分账。"
            ]
          ]
        ],
        [
          "看懂展会 Demo 的标尺：递一次饮料 ≠ 能全天值守",
          "完整的饮品服务包含供杯、取物、递交与后台补料四个环节。",
          [
            {
              "src": "assets/yearbook-media/waic-25-12-5.webp",
              "caption": "普罗宇宙的螺丝锁付演示。屏幕上同步显示工件区域，台面限定了操作范围。",
              "source": "https://www.cls.cn/detail/2097220",
              "type": "img"
            }
          ],
          [
            [
              "别被单次高光剪辑误导",
              "围观拍到一次流畅递交，证明的是当下预设条件下的动作可行性；真要评估能不能替人值守，得看全天展期里后台人工补料、复位和遥操救场的频率。"
            ]
          ]
        ]
      ],
      "type": "阶段热点",
      "cover": {
        "src": "assets/yearbook-media/waic-25-12-4.webp",
        "caption": "2025 年 7 月，擎朗 XMAN-F1 在 WAIC 中央展区的小食店演示餐饮服务。科创板日报摄。",
        "source": "https://www.cls.cn/detail/2097220",
        "type": "img"
      },
      "tracks": [
        "sim-deploy",
        "tactile"
      ],
      "brief": [
        [
          "前序局限",
          "早年展会的人形机器人大多停留在行走、挥手或静态展示，缺少面向真实作业场景的动态操作检验。"
        ],
        [
          "核心机制",
          "展品分化为结构化工业码垛（智平方等）、人机力顺应康复协同（傅利叶等）以及指尖触觉传感器/灵巧手展示（戴盟、他山科技等）。"
        ],
        [
          "关键实证",
          "共核实归档 18 条具名参展记录，逐条区分“现场实拍运行”“展位目录”与“会后通稿”三种证据等级。"
        ],
        [
          "边界与未解问题",
          "展台拍到一次流畅“递饮料”只证明当前固定光照与摆放下的单次可行性，离全天无人值守还差后台人工补料、复位与遥操接管率的真实披露。"
        ]
      ]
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
      "lead": "2025 年 11 月，Generalist 用超过 27 万小时的预训练数据做了具身领域最受关注的规模实验（GEN-0）：当预训练数据从 17% 一路加到 100%，固定下游微调数据不变，真机盲测成功率真的跟着一路爬升，从 6% 涨到了 57%。",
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
          "核心实验：固定下游微调量，预训练越多真机越强吗？",
          "为了公平测预训练底座的价值，图 3 左侧把目标任务的微调数据锁死在 5.6 小时，只改变预训练数据规模。",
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
          ],
          [
            [
              "六档真机盲测曲线",
              "预训练占比从 17% 提到 100%，真机平均成功率从 6% 涨到 57%（中途在 33%→50% 从 18% 小跌到 15%），整体呈明显上升趋势。"
            ],
            [
              "微调预算的影响",
              "图右另用超 550 小时目标任务数据微调拿到 79%，读这两组数时要分清它们对应的是完全不同的下游数据预算。"
            ]
          ]
        ],
        [
          "离线误差曲线 vs. 真机成功率：不能直接画等号",
          "报告还画出了 16 组任务的下游动作预测误差随预训练轨迹数下降的平滑曲线。",
          [
            {
              "type": "img",
              "src": "assets/scaling/gen4.webp",
              "caption": "GEN-0 图 4。拟合目标为下游动作预测误差；将此曲线外推为真机成功率，还缺少两个指标之间经验证的映射。",
              "source": "https://generalistai.com/blog/gen-0"
            }
          ],
          [
            [
              "两把尺子各自管什么",
              "离线预测误差适合在训练期快速看趋势，但论文并未给出把误差值换算成真机合格率的公式——最终还是要靠固定微调预算的真机盲测说了算。"
            ]
          ]
        ],
        [
          "同期对照（智元 GO-1）：涨分靠的是“小时数”，还是“任务种类”？",
          "2025 年 7 月智元 GO-1 用等量数据做了一组对照：一边只集中采和考题相关的少数任务，另一边从所有任务里各抽 10% 拼成同样大小的数据集。",
          [
            {
              "type": "img",
              "src": "assets/scaling/go1.webp",
              "caption": "GO-1 图 4。四项任务为擦桌、叠短裤、倒水和做三明治。比较 10% Task 与 10% Episode 可以单独观察采样方式。",
              "source": "https://arxiv.org/html/2507.06219v1"
            }
          ],
          [
            [
              "多样性直接多拿约 0.10 分",
              "四项真机操作按步计分，覆盖更多任务的那组平均归一化得分高出约 0.10。这说明解读 GEN-0 的规模曲线时，仍需拆清“重复小时数”和“任务广度”各自的贡献。"
            ]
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
      "type": "里程碑",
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
      },
      "tracks": [
        "data-scaling",
        "vla"
      ],
      "brief": [
        [
          "前序局限",
          "大语言模型有清晰的 Scaling Law，但机器人领域一直缺少大样本真机盲测来验证“预训练数据堆到数十万小时，到底能不能换来真机成功率上涨”。"
        ],
        [
          "核心机制",
          "同时用两把尺子量规模效应：先在留出数据上测动作预测误差曲线，再把各档预训练模型固定用 5.6 小时目标任务数据微调后，上真机做盲测统计成功率。"
        ],
        [
          "关键实证",
          "固定 5.6 小时微调数据时，预训练数据占比从 17% → 33% → 50% → 67% → 83% → 100%，真机成功率依次为 6% → 18% → 15% → 28% → 45% → 57%；若把目标任务数据加到 550 小时以上，则达到 79%。"
        ],
        [
          "边界与未解问题",
          "离线预测误差下降不能直接换算成真机合格件数，且 33% 到 50% 之间出现小幅回落；同时，增加总小时数时很难分清收益来自“同任务堆量”还是“任务种类变多”。"
        ]
      ]
    },
    {
      "id": "annal-recap-training",
      "anchor": "2511.14759",
      "period": "",
      "title": "VLA 强化学习后训练浪潮：VLAC、π_RL、WMPO 与 RECAP",
      "lane": "a",
      "members": [
        "2511.14759",
        "K99"
      ],
      "lead": "2025 年 11 月，Physical Intelligence 提出 RECAP，让已经上岗的 VLA 在真实折衣、装盒、做咖啡中继续变强：把人工示范、机器人自己跑的轨迹和现场人工救场片段混在一起，靠价值模型打分挑出好动作，一轮轮更新策略，把折衣吞吐提高约 50%、装盒吞吐翻倍。",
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
          "两轮更新的真实轨迹：折衣稳步提速，装盒先降后翻倍",
          "报告同时看“成功率（达标比例）”和“吞吐量（每小时合格件数）”两个工业级指标。",
          [
            {
              "type": "img",
              "src": "assets/rl/recap.webp",
              "caption": "RECAP 图 9，纸盒组装子图。横轴区分初始策略与两次更新，纵轴统计单位时间内成功完成的数量。",
              "source": "https://arxiv.org/html/2511.14759v1"
            }
          ],
          [
            [
              "折衣先稳后快",
              "折衣任务成功率很快贴近上限，随后动作越来越干脆，两轮更新合计把每小时吞吐拉高约 50%。"
            ],
            [
              "装盒为什么第一轮反而降了？",
              "纸盒组装在第一轮更新后吞吐短暂下降，第二轮才冲到初始策略的约两倍——说明只看起点和终点会掩盖迭代中的真实退步风险。"
            ]
          ]
        ],
        [
          "一次人工接管带来的双重作用",
          "现场操作员出手纠偏，既救回了眼下这一把，又给下一轮训练补进了最稀缺的“从出错边缘拉回来”的样本。",
          [
            {
              "src": "assets/yearbook-media/recap-training-14-3.webp",
              "caption": "RECAP 论文中的咖啡制作、折衣和纸盒装配。各项任务的完成条件和耗时分别记录。",
              "source": "https://arxiv.org/html/2511.14759v1",
              "type": "img"
            },
            {
              "type": "img",
              "src": "assets/rl/dsrl-overview.jpg",
              "caption": "DSRL 架构对照：冻结原有扩散策略权重，仅训练轻量 RL 策略在噪声潜空间选择初始采样噪声以提升真机成功率。",
              "source": "https://diffusion-steering.github.io/"
            }
          ],
          [
            [
              "按轮留档的重要性",
              "正因为数据分布会随接管和策略变化不断漂移，成功率、返工次数和单件耗时必须逐轮分开记录。"
            ]
          ]
        ],
        [
          "同期对照 · DSRL：不改大模型权重，只挑“好噪声”",
          "与 RECAP 重训整张网络不同，2025 年 6 月的 DSRL 探索了一条完全不改主干参数的轻量后训练路子。",
          [
            {
              "type": "video",
              "src": "https://diffusion-steering.github.io/static/videos/pi0_toaster_base.mp4",
              "caption": "DSRL 真机对照 · 基础 π₀ 策略（5/20）：标准随机噪声下的烤面包机操作。",
              "source": "https://diffusion-steering.github.io/"
            },
            {
              "type": "video",
              "src": "https://diffusion-steering.github.io/static/videos/pi0_toaster_dsrl.mp4",
              "caption": "DSRL 真机对照 · 噪声空间导向（18/20）：冻结主干权重，仅用强化学习优化初始噪声。",
              "source": "https://diffusion-steering.github.io/"
            }
          ],
          [
            [
              "噪声空间选优",
              "扩散和流匹配策略每次都从随机噪声出发，DSRL 冻结 π₀ 权重，只训一个轻量 RL 控制器去选最容易成功的初始噪声，把烤面包机任务从 5/20 提到了 18/20。"
            ]
          ]
        ],
        [
          "同期三线突破：π_RL 流匹配梯度、VLAC 通用评价器与 WMPO 想象内 RL",
          "与 RECAP 的优势条件重训同期，2025 年下半年另有三条路线分别攻克了“流匹配策略梯度”、“去手工奖励”与“世界模型替代真机步数”。",
          [
            {
              "type": "img",
              "src": "assets/rl/pirl-framework.png",
              "caption": "π_RL（2025.10）：通过 Flow-Noise / Flow-SDE 将在线 PPO 推广到流匹配 VLA，并行仿真 LIBERO 升至 97.6%–98.3%。",
              "source": "https://arxiv.org/html/2510.25889v1"
            },
            {
              "type": "img",
              "src": "assets/rl/vlac-teaser.jpg",
              "caption": "VLAC（2025.09）：单一 InternVL 骨干交替输出稠密进度评价与动作，约 200 真机回合将四任务从 ~30% 提至 ~90%。",
              "source": "https://arxiv.org/html/2509.15937v1"
            },
            {
              "type": "img",
              "src": "assets/rl/stuck.webp",
              "caption": "WMPO（2025.11）：在视频世界模型中跑 RL 将 5mm 套杆从 53% 提至 70%，但附录暴露了实物卡住却被生成画面误判成功的接触幻觉。",
              "source": "https://arxiv.org/html/2511.09515v1#S10.F9"
            }
          ],
          [
            [
              "三条路线的互补与边界",
              "π_RL 在大规模并行仿真中展现极高上限但受限于真机采样代价；VLAC 摆脱了逐任务视觉分类器；WMPO 则提醒社区——在消除接触幻觉前，视频世界模型仍是真机步数的放大器而非替代品。"
            ]
          ]
        ]
      ],
      "sources": [
        [
          "2025-09",
          "VLAC · arXiv:2509.15937",
          "https://arxiv.org/html/2509.15937v1"
        ],
        [
          "2025-10",
          "π_RL · arXiv:2510.25889",
          "https://arxiv.org/html/2510.25889v1"
        ],
        [
          "2025-11",
          "WMPO · arXiv:2511.09515",
          "https://arxiv.org/html/2511.09515v1"
        ]
      ],
      "exhibit": {
        "src": "https://website.pi-asset.com/pi06star/intervention_example.mp4",
        "type": "video",
        "caption": "RECAP 采集过程中的人工接管。操作者纠正当前动作，纠正片段与自主执行记录共同用于下一轮训练。",
        "source": "https://www.pi.website/blog/pistar06",
        "section": 0,
        "poster": "assets/yearbook-media/recap-training-vid-8.webp"
      },
      "type": "里程碑",
      "cover": {
        "src": "assets/yearbook-media/recap-training-14-6.webp",
        "caption": "RECAP 图 5。双臂实验台旁列出了策略可见的相机视角。",
        "source": "https://arxiv.org/html/2511.14759v1",
        "type": "img"
      },
      "tracks": [
        "rl-rsi"
      ],
      "brief": [
        [
          "前序局限",
          "纯模仿学习训好的 VLA 上岗后，遇到卡壳或慢吞吞无法靠自己变快变稳；而传统真机在线强化学习又太危险、采样太慢。"
        ],
        [
          "核心机制",
          "构建价值模型评估每一步动作比平均水平好多少（优势值），把人工示范、自主执行轨迹和遥操作接管纠偏数据一起按优势条件更新整张 VLA 权重；同期对照 DSRL 则冻结大模型，只用 RL 在噪声空间挑更好的初始噪声。"
        ],
        [
          "关键实证",
          "折衣任务两轮更新使每小时合格吞吐提高约 50%；纸盒组装第一轮吞吐反降，第二轮升至初始策略的约 2 倍；同期 DSRL 冻结 π₀ 权重，将烤面包机任务从 5/20 提至 18/20。"
        ],
        [
          "边界与未解问题",
          "纸盒装配第一轮退步说明部署后迭代并非单调变好，必须逐轮记录成功率、返工和速度；重训整张大模型成本高，而冻结主干（DSRL）能调的上限又受限于原策略分布。"
        ]
      ],
      "compare": {
        "title": "RECAP 与 DSRL 真机后训练路线对照",
        "columns": [
          "代表方法",
          "是否改大模型权重",
          "核心更新机制",
          "关键真机成绩",
          "主要权衡"
        ],
        "rows": [
          [
            "RECAP (2025.11)",
            "按轮更新整张 VLA 权重",
            "价值模型算优势值，融合示范、自主试错与人工接管数据迭代更新",
            "折衣吞吐 +50%；纸盒组装两轮后吞吐约 2×",
            "能力上限高、能提速改错，但训练开销大且单轮可能出现波动"
          ],
          [
            "DSRL (2025.06)",
            "完全冻结 VLA / 扩散主干",
            "只用 RL 在潜空间挑选能触发高成功轨迹的初始噪声",
            "适配 π₀ 烤面包机任务：随机噪声 5/20 → 18/20",
            "轻量、不遗忘原能力，但无法学出基座分布之外的新动作"
          ]
        ]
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
      "lead": "2025 年 11 月，Figure 公布 Figure 02 在 BMW 美国工厂连续 11 个月的产线试点：机器人负责从料架取下汽车钣金件、转身并精准放进焊接定位夹具。这是业内极少数跑了近一年、累计处理数万件真实工业零件的人形机器人现场样本。",
      "brief": [
        [
          "前序局限",
          "绝大多数人形机器人演示只跑几分钟、抓轻物体、有人帮忙复位，缺少对工业高公差对准、多班次连续节拍和长期磨损的真实检验。"
        ],
        [
          "核心机制",
          "在固定焊装工位跑通单一闭环工序：抓取钣金件 → 调整姿态转身 → 精准卡入高公差焊接夹具，随后由产线自动焊接。"
        ],
        [
          "关键实证",
          "累计运行约 1,250 小时、搬运钣金件超 90,000 件（2026 年 2 月获 BMW 官方确认，所在产线对应约 30,000 辆整车）；项目目标是 37 秒一件、每班零人工接管。"
        ],
        [
          "边界与未解问题",
          "公开数字是 11 个月的累计总量，没公布每班次的节拍波动、接管率和废品率；长期抓锐利金属导致手指严重磨损，端效器寿命和换件停机成了真实瓶颈。"
        ]
      ],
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
          "产线成绩单怎么读？分清总量和单班表现",
          "汽车焊装上料对定位精度和节拍稳定性要求极严，看工业试点数字必须核对统计口径。",
          [
            {
              "src": "assets/bmw.mp4",
              "caption": "BMW Spartanburg 工厂现场：Figure 02 从料架取出钣金件，转向并精确定位至焊接夹具。",
              "source": "https://www.figure.ai/news/production-at-bmw",
              "type": "video",
              "poster": "assets/bmw.webp"
            }
          ],
          [
            [
              "分清两个口径",
              "机器人只负责把钣金件放进夹具；BMW 说的 30,000 辆是整条产线的汽车产量，机器人实际经手的是 90,000 多件钣金。"
            ],
            [
              "缺的是班次细节",
              "知道累计 1,250 小时和 9 万件，还看不出每一班是否稳定卡在 37 秒内、中间人工救过几次场、失败重抓占了多少时间。"
            ]
          ]
        ],
        [
          "跑久了才暴露的真问题：手部磨损与停机维护",
          "连续数月高频抓取金属零件，直接暴露了人形机器人灵巧手在工业现场的耐用性短板。",
          [
            {
              "src": "assets/yearbook-media/bmw-line-15-6.webp",
              "caption": "BMW 试点回顾中披露的 Figure 02 手部磨损特写：高频搬运钣金边缘导致的指面损耗成为工业连续运行的核心维护瓶颈。",
              "source": "https://www.figure.ai/news/production-at-bmw",
              "type": "img"
            }
          ],
          [
            [
              "工业耐久度短板",
              "反复抓带毛刺的金属钣金，灵巧手表面弹性体磨损极快；换指套和停机标定的时间，会直接吃掉整班有效产量。"
            ],
            [
              "倒逼下一代硬件",
              "这次现场磨损直接推动了后续德国试点以及 Figure 03 掌心相机、柔顺触觉指尖和快换结构的改版。"
            ]
          ]
        ]
      ],
      "type": "里程碑",
      "cover": {
        "src": "assets/yearbook-media/bmw-line-15-0.webp",
        "caption": "Figure 02 在 BMW 试点后留下的手部磨损。Figure 在回顾中将其列为硬件改进依据。",
        "source": "https://www.figure.ai/news/production-at-bmw",
        "type": "img"
      },
      "tracks": [
        "sim-deploy"
      ]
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
      "lead": "2026 年 4 月 Generalist 发布 GEN-1：把预训练数据推到 50 万小时以上，再用约 1 小时目标数据适配扫地机维护、折纸盒和手机装盒三项任务，在团队选定配置下将平均成功率从 64% 推到了约 99%，并放出连续折盒超 200 次、装积木超 1,800 次的长录像。",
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
          "50 万小时预训练 + 1 小时适配：64% 到 99% 怎么读？",
          "GEN-1 在扫地机器人维护、折纸盒和手机装盒三项任务上各用约 1 小时目标数据完成适配。",
          [],
          [
            [
              "整套系统的综合跃升",
              "平均成功率从 64% 涨到约 99%，因为新旧两代同时升级了预训练规模、后训练和推理方式，这组数字衡量的是整套系统的代际提升。"
            ]
          ]
        ],
        [
          "连续折衣 86 次、折盒 200+ 次、装积木 1,800+ 次",
          "团队额外放出长时长连续录像，完整保留了动作节奏与重复执行过程。",
          [
            {
              "src": "https://generalistai.com/assets/pages/blog/gen-1/assets/generalist-gen1-speed-phone-pack-1x.mp4",
              "caption": "GEN-1 的手机装盒测试，原速播放。包装盒和手机分别送到机械臂面前。",
              "source": "https://generalistai.com/blog/gen-1",
              "type": "video"
            }
          ],
          [
            [
              "分清连续录像与工厂班次产量",
              "这些次数分别来自各自独立任务，既不是上述三项评测的合并分母，也不能直接折算成包含人工补料、复位和停机检修的每班产量。"
            ]
          ]
        ],
        [
          "允许出错重试时，成功率和节拍怎么算？",
          "以折盒为例，第一次没把盒舌插进去并不等于整盒报废，机器人可以重新抓一次再压合。",
          [
            {
              "src": "https://generalistai.com/assets/pages/blog/gen-1/assets/generalist-gen1-vacuum-repair-50x.mp4",
              "caption": "扫地机器人维护演示，原片加速 50 倍。评估实际用时须采用报告中的原速计时。",
              "source": "https://generalistai.com/blog/gen-1",
              "type": "video"
            }
          ],
          [
            [
              "单次一次过 vs. 重试最终成",
              "允许重抓时，“最终成功率”和“一次通过率”分母不同；核对真实生产节拍时，必须把重试花掉的额外时间算进去。"
            ]
          ]
        ]
      ],
      "exhibit": {
        "src": "assets/research-media/model/gen1-three-tasks.webp",
        "type": "img",
        "caption": "三项任务在不同模型配置下的比较。按 Generalist 发布文图 1–3 重绘。",
        "source": "https://generalistai.com/blog/gen-1"
      },
      "type": "里程碑",
      "cover": {
        "type": "video",
        "src": "https://generalistai.com/assets/pages/blog/gen-1/assets/generalist-gen1-box-folding-handheld-1x.mp4",
        "caption": "GEN-1 原速折盒。两只夹爪依次压折纸板，纸盒成形后再将盒舌插入。",
        "source": "https://generalistai.com/blog/gen-1",
        "poster": "assets/company-films/gen-1-box.jpg"
      },
      "tracks": [
        "sim-deploy",
        "vla",
        "icl"
      ],
      "brief": [
        [
          "前序局限",
          "通用模型往往只能秀几段单次成功剪辑，缺少连续跑几十上百次、带出错重试的长时间运行记录。"
        ],
        [
          "核心机制",
          "基于逾 50 万小时多源预训练底座，针对每项具体任务用约 1 小时目标机器人数据做快速适配，并支持动作中断后的自主重抓恢复。"
        ],
        [
          "关键实证",
          "三项重点配置平均成功率由 64% 升至约 99%；另公布连续折 T 恤 86 次、折纸盒逾 200 次、装积木逾 1,800 次的连续录像。"
        ],
        [
          "边界与未解问题",
          "64%→99% 同时改了预训练、后训练与推理，测的是整套系统升级；长录像次数分属不同任务，不能直接当三项测试合并分母，也未计入补料、复位与停机工时。"
        ]
      ]
    },
    {
      "id": "annal-future-state",
      "anchor": "2604.15483",
      "period": "2026 年 3–11 月",
      "title": "预测留在训练期还是执行期？Fast-WAM、π₀.₇ 与星海图 G0.7",
      "lane": "a",
      "members": [
        "2604.15483",
        "K52"
      ],
      "lead": "听到“拿起最大盘子里的水果”这种绕弯子的长尾指令，直接从文字出关节动作的 VLA 经常抓错。2026 年 4 月 Physical Intelligence 的 π₀.₇ 在中间加了一步“先画目标图再动手”：高层先画出下一步该长什么样，底层对照图去干，把复杂指令真机成功率从 36% 拉到了 64%。",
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
        ],
        [
          "#read/annal-wam-wave",
          "2025 年 6 月–2026 年 2 月 · WAM 浪潮"
        ]
      ],
      "sections": [
        [
          "先画一张“目标图”，为什么复杂指令成功率几乎翻倍？",
          "视觉语言模型擅长推理“哪只盘子最大”，动作策略更擅长“把夹爪移到图上指定位置”，π₀.₇ 让两者各司其职。",
          [
            {
              "type": "img",
              "src": "assets/world-models/pi07-instructions.webp",
              "caption": "π₀.₇ 图 10。对照纯黄和黄底斜纹两根柱。左组是普通指令，右组是复杂指令。右图给出测试桌面。",
              "source": "https://arxiv.org/html/2604.15483v1#S8.F10"
            },
            {
              "type": "video",
              "src": "https://website.pi-asset.com/pi07/vis_HL_policy_GG_air_fryer.mp4",
              "caption": "π₀.₇ 空气炸锅自主执行演示：同步展示高层子任务、生成的视觉子目标与真机动作。",
              "source": "https://www.pi.website/research/pi07"
            }
          ],
          [
            [
              "图 10 同策略开关消融",
              "锁死同一底层动作策略只开关视觉子目标：简单指令本来就超 90%，看不出差别；一到复杂指令组，加上目标图直接把平均成功率从约 36% 拉到了约 64%。"
            ]
          ]
        ],
        [
          "双臂叠衣里，视觉子目标治好了什么毛病？",
          "软衣服没有固定形状，一句“把上衣折好”对应无数种折法和抓点。",
          [
            {
              "src": "https://website.pi-asset.com/pi07/ur5_shirt_folding_with_goal_overlay_labeled_compressed.mp4",
              "caption": "UR5e 自主叠衣。画面同时显示当前操作与模型生成的下一阶段目标。",
              "source": "https://www.pi.website/blog/pi07",
              "type": "video",
              "poster": "assets/yearbook-media/future-state-vid-6.webp"
            }
          ],
          [
            [
              "用像素草图消除多模态歧义",
              "高层先画出下一阶段衣服摊平或对折后的具体样子，等于用空间草图直接定死这一步该怎么折；代价是在线生图带来额外延迟，需靠异步刷新与底层节拍配合。"
            ]
          ]
        ],
        [
          "正面消融：Fast-WAM / GigaWorld-Policy（去像素部署）与星海图 G0.7（同权重快慢对比）",
          "2026 年世界模型最核心的工程争论是：测试时到底值不值得花几百毫秒到几秒去“画未来”？",
          [
            {
              "type": "img",
              "src": "assets/world-models/arch-fastwam.png",
              "caption": "Fast-WAM（2026.03）：训练期保留视频共训，部署时跳过未来帧生成直接解码动作，推理仅 190 毫秒。",
              "source": "https://yuantianyuan01.github.io/FastWAM/"
            },
            {
              "type": "img",
              "src": "assets/research-media/model/galaxea-fast-idm.webp",
              "caption": "星海图 G0.7（2026.11）：在同一套联合训练权重上并排对比快速直出路径与视频逆动力学路径的延迟与成功率。",
              "source": "https://arxiv.org/abs/2611.31822v1"
            }
          ],
          [
            [
              "两道工程裁决",
              "Fast-WAM 与 GigaWorld-Policy（真机 83% vs 去未来监督 60%，推理 189 ms）证明训练期视频监督的大部分收益可在部署时剥离像素生成保留；π₀.₇ 与 G0.7 则指出显式视觉子目标或视频推演更适合留给复杂指令与长尾高不确定性情形。"
            ]
          ]
        ]
      ],
      "sources": [
        [
          "2026-03",
          "Fast-WAM · arXiv:2603.16666",
          "https://arxiv.org/abs/2603.16666v1"
        ],
        [
          "2026-11",
          "星海图 G0.7 · arXiv:2611.31822",
          "https://arxiv.org/abs/2611.31822v1"
        ]
      ],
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
      },
      "tracks": [
        "world-models",
        "vla"
      ],
      "brief": [
        [
          "前序局限",
          "普通 VLA 一边要推理“哪个盘子最大”，一边要输出精准关节动作，遇到绕口指令或折衣这种有无数种叠法的任务容易犯迷糊。"
        ],
        [
          "核心机制",
          "把“想”和“动”用一张图隔开：高层图像生成模型先根据当前画面和指令画出下一步期望的视觉子目标图，底层动作策略再对照“现在画面”和“目标图”输出连续动作。"
        ],
        [
          "关键实证",
          "报告图 10 同模型开关消融：简单指令有无目标图都超 90%，而复杂长尾指令组加上视觉子目标后，真机平均成功率从约 36% 跳升至约 64%。"
        ],
        [
          "边界与未解问题",
          "在线生成目标图像会增加推理延迟，如何在不拖慢底层高频控制的前提下异步刷新规划图，是该路线的核心工程平衡点。"
        ]
      ]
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
      "lead": "一年后的 2026 年 7 月 WAIC，展台风向明显升级：单臂抓放退居二线，全场主角变成“移动底盘 + 机械臂”的多工序串联，以及普遍装上指尖触觉的手持 UMI 数采设备。本届共核实归档 54 条具名参展记录。",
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
          "从单动作走向多步工序流",
          "2026 年展台集体从单一抓放转向完整的多步作业串联。",
          [
            {
              "src": "assets/yearbook-media/waic-26-18-7.webp",
              "caption": "智元展台的茶艺演示。茶具的初始位置与操作顺序都能从现场布置中辨认。新华社记者方喆摄。",
              "source": "https://www.news.cn/photo/20260718/0e1550682c864824bbda0ab73cdb09f9/c.html",
              "type": "img"
            }
          ],
          [
            [
              "移动搬运 + 精细操作同场串联",
              "银河通用演示拆垛—搬运—码放串联，优艾智合展出移动机器人协同，乐聚搭建模拟产线，智元演示固定台面多步茶艺；展期验证的是流程连通性，真实节拍与停机率仍需产线验收。"
            ]
          ]
        ],
        [
          "触觉集体冲向数采端：把“手感”录进训练数据",
          "触觉不再只是玻璃柜里的单个传感器，而是直接长在了数采夹爪上。",
          [
            {
              "src": "assets/yearbook-media/waic-26-18-11.webp",
              "caption": "临界点 AGILINK 现场制作气球玩具。两只手要在气球形变时维持夹持。新华社记者方喆摄。",
              "source": "https://www.news.cn/photo/20260718/0e1550682c864824bbda0ab73cdb09f9/c.html",
              "type": "img"
            }
          ],
          [
            [
              "触觉 + UMI 成标配",
              "千觉用 XTac-UMI G1 与 VTLA 演示双臂折盒和耳机装配，戴盟推出水果装盒与笔袋收纳数采方案，华威科展出 UMI 触觉夹爪；临界点 AGILINK 现场做气球玩具则直观考验了易形变物体的持续接触控制。"
            ]
          ]
        ],
        [
          "多机协同最隐蔽的坑：两台设备的交接公差",
          "把移动底盘和机械臂拼在一起听起来简单，真正决定连续作业成败的往往是交接界面。",
          [],
          [
            [
              "停靠偏差会被机械臂放大",
              "底盘停靠差几厘米，机械臂末端就可能够不着或抓偏；长期无人值守的关键，在于上一工序的交付姿态能否稳定落在下一设备的容错窗口内。"
            ]
          ]
        ]
      ],
      "type": "阶段热点",
      "cover": {
        "src": "assets/yearbook-media/waic-26-18-10.webp",
        "caption": "2026 年 7 月 18 日，上海 WAIC 现场的物品分拣演示。新华社记者方喆摄。",
        "source": "https://www.news.cn/photo/20260718/0e1550682c864824bbda0ab73cdb09f9/c.html",
        "type": "img"
      },
      "tracks": [
        "sim-deploy",
        "tactile"
      ],
      "brief": [
        [
          "前序局限",
          "2025 年展台仍以单工位单动作演示和独立触觉元器件为主，尚未串起多机连续工序，也未把触觉深度接入数据采集端。"
        ],
        [
          "核心机制",
          "两大趋势合流：① 移动搬运与台面精细操作串成完整工序流（银河通用、优艾智合、乐聚、智元等）；② 触觉直接装进手持 UMI 采集端，同步录下“手感”（千觉、戴盟、华威科等）。"
        ],
        [
          "关键实证",
          "共核实归档 54 条具名参展记录（受可核实资料范围影响，不宜直接把 18→54 折算为参展商同比增幅）；临界点 AGILINK 现场制作气球玩具展示了易形变物体的持续接触控制。"
        ],
        [
          "边界与未解问题",
          "多机串联最容易被忽视的短板是“两台设备的交接公差”——移动底盘停靠偏几厘米，机械臂末端就可能直接抓空，长期无人值守取决于上一工序交付姿态能否稳定落入下一设备的容错窗口。"
        ]
      ]
    },
    {
      "id": "annal-one-demo",
      "anchor": "G15",
      "period": "2026 年 7–11 月",
      "title": "上下文学习浪潮：ICRT、HOST、Skild S1、GEN-1.5 与 Entangle",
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
      "lead": "能不能像教人一样，只给机器人看一遍示范、不重新训练权重，它就能照着把新任务做出来？2024 年的 ICRT 先在桌面抓碗上验证了思路；到 2026 年夏，HOST、Skild S1 和 GEN-1.5 集中把“上下文学习（ICL）”推向了单段人类视频、8 分钟长任务和 30 秒零梯度适配。",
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
          "#read/annal-one-demo",
          "11 月 · Entangle 的指定路径测试"
        ]
      ],
      "sections": [
        [
          "从看机器人示范（ICRT），到直接看人类视频（HOST）",
          "上下文学习的演进第一步，是把示范门槛从“必须遥操录一条机器人轨迹”降到“人随手拍一段视频”。",
          [
            {
              "src": "assets/icl-study/icrtfig.webp",
              "caption": "ICRT 图 3：以“把萝卜放进灰碗”说明上下文示范如何消除目标歧义。",
              "source": "https://arxiv.org/html/2408.15980v1#S4.F3",
              "type": "img"
            },
            {
              "type": "video",
              "src": "https://icrt.dev/videos/obspp1.mp4",
              "caption": "ICRT 真机取放演示：从随机抽取的一条上下文示范识别目标碗并完成操作。",
              "source": "https://icrt.dev/"
            }
          ],
          [
            [
              "ICRT 验证思路",
              "在 Franka 上随机给一条示范指定目标碗，六项取放平均得分 65.0%，大幅高于目标条件基线的 33.3%。"
            ],
            [
              "HOST 打通人类视频",
              "2026 年 7 月的 HOST 通过专门训练人类视频进度对齐与观测预测，让机器人直接看一段人类视频，平均 29 秒学会技能，测试集平均成功率达 62%。"
            ]
          ]
        ],
        [
          "Skild S1：4–8 分钟长任务的上下文学习",
          "2026 年 8 月 Skild S1 在十万小时预训练底座上，把上下文学习搬到了 4–8 分钟未见长任务。",
          [
            {
              "type": "video",
              "src": "https://assets.skild.ai/site/v1/blog/sb-812a99baf442e4fb5939/pancakes-prompt.mp4",
              "poster": "assets/icl-study/skprompt.webp",
              "caption": "Skild S1 长任务上下文输入：摊饼任务的单段示范。",
              "source": "https://www.skild.ai/blogs/s1"
            },
            {
              "type": "video",
              "src": "https://assets.skild.ai/site/v1/blog/sb-812a99baf442e4fb5939/pancakes.mp4",
              "poster": "assets/icl-study/skpan.webp",
              "caption": "Skild S1 真机执行：对照上方示范依次完成取锅铲、翻面等长程步骤。",
              "source": "https://www.skild.ai/blogs/s1"
            }
          ],
          [
            [
              "从 9% 跃升至 66%",
              "只给语言指令的累计步骤成功率仅 9%，塞入示范上下文后跃升到 66%，团队估算相当于省掉约 380 条长示范后训练；但要注意它按允许失败后人工恢复的“累计步骤”计分。"
            ]
          ]
        ],
        [
          "GEN-1.5：零梯度单示范（59%）vs. 少量微调（83%）",
          "2026 年 8 月 Generalist 在十项短任务上直接对比了“只看一遍不改权重”和“多看几遍顺手微调”。",
          [
            {
              "type": "video",
              "src": "https://generalistai.com/assets/pages/blog/gen-1.5/assets/videos/top_down_robot_unzip.mp4",
              "caption": "GEN-1.5 在真机上执行同一任务。",
              "source": "https://generalistai.com/blog/gen-1.5",
              "poster": "assets/icl-study/gen-robot.webp"
            }
          ],
          [
            [
              "两组对照的拆解",
              "每项任务只给 1 条 3–12 秒示范、权重完全不动，平均成功率 59%；改用约 50 条示范并做 10 步参数更新后升至 83%——由于同时增加了数据量和参数更新，两者的独立贡献无法在这组对照里拆开。"
            ]
          ]
        ],
        [
          "拿到杯子却走错路扣 30 分：配对一乱，手法立刻归零",
          "人类故意从左侧绕过障碍取杯，机器人图省事从右侧拿到同一只杯子，虽然结果一样，仍因没按指定路径扣 30 分。",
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
          ],
          [
            [
              "极具说服力的配对消融",
              "机器人动作标签一字不改，只把配对人类视频换成同任务的另一条录像重训，6 项真机平均过程分从 83.5 暴跌到 41.3，指定通道避障从 62 跌到 8——证明粗粒度“任务名对齐”只能教目标、教不出手法。"
            ]
          ]
        ],
        [
          "两万多对精确咬合的人机录像怎么采出来的？",
          "为了让人类视频和机器人轨迹在目标、接近方向和接触时序上完全对上，团队采用“先机后人重演 + 严格过滤”。",
          [
            {
              "type": "img",
              "src": "assets/icl-study/pairfig.webp",
              "caption": "Entangle 图 2。左侧从机器人录像生成匹配的人类片段，下方按相同时刻并列两种执行。",
              "source": "https://arxiv.org/html/2611.28732v2#S3.F2"
            }
          ],
          [
            [
              "635 项任务、21,269 对配对数据",
              "先录机械臂操作，再让人对着回放在原场景重演（约 5,300 对真人重演，其余合成并严筛时序偏差），并把同任务不同路线作为负样本强迫模型记住手法差异。"
            ]
          ]
        ],
        [
          "机制分叉 · 测试时快权重更新（TTT）：RoboTTT 与 WAM-TTT",
          "纯冻结权重的上下文窗口在步骤繁杂的新装配与未见家庭分布偏移下很快见顶，2026 年 7 月分叉出测试时快权重更新路线。",
          [
            {
              "type": "img",
              "src": "assets/research-media/nvidia/robottt-assembly.webp",
              "caption": "RoboTTT 图 5：8 小时同族电路数据后训练基础上，推理期以 30 Hz 将历史流式写入快权重，留出新电路组合单示范完整成功由 0/10 升至 6/10。",
              "source": "https://arxiv.org/html/2607.15275v1"
            }
          ],
          [
            [
              "用离线元训练换取现场秒级适配",
              "RoboTTT 在单卡 RTX 5090 上以恒定延迟流式写入长达 8,000 步历史；同期 WAM-TTT 经离线元训练后，在未见家庭 9 项任务主表上仅用 1 步快权重 SGD 将平均进度分由 32.5% 提至 46.2%（去掉前期元训练即跌至 9.0%）。"
            ]
          ]
        ],
        [
          "读懂 ICL 评测的两个关键问题",
          "各家都报“看一遍就会”，但仔细核对评测设计会发现两处常见误区。",
          [],
          [
            [
              "计分口径不同不能硬排座次",
              "ICRT 拿对物体就给半分，Skild S1 算允许人工恢复的累计步骤，GEN-1.5 算整项成败，三个百分比不能直接画等号。"
            ],
            [
              "学会了“选目标”还是学会了“怎么做”？",
              "要确认机器人不是只认出了目标物体、而是真照着示范手法在干，就得固定终点不变、只换路径或步骤顺序来考（详见同年 11 月的 Entangle 实验）。"
            ]
          ]
        ]
      ],
      "exhibit": {
        "src": "https://generalistai.com/assets/pages/blog/gen-1.5/assets/videos/top_down_human_unzip.mp4",
        "type": "video",
        "caption": "GEN-1.5 的输入示范。操作者用一侧手持夹爪固定笔袋，另一侧夹住拉环并拉开拉链。",
        "source": "https://generalistai.com/blog/gen-1.5",
        "section": 2,
        "poster": "assets/icl-study/gen-human.webp"
      },
      "type": "里程碑",
      "sources": [
        [
          "2026-07",
          "RoboTTT · arXiv:2607.15275",
          "https://arxiv.org/html/2607.15275v1"
        ],
        [
          "2026-07",
          "WAM-TTT · arXiv:2607.06988",
          "https://arxiv.org/html/2607.06988v1#S4.T1"
        ]
      ],
      "cover": {
        "src": "assets/icl-study/hostfig.webp",
        "caption": "同期的 HOST 研究使用人类示范视频。GEN-1.5 的笔袋实验另有手持夹爪的动作记录。",
        "source": "https://arxiv.org/html/2607.20033v1",
        "type": "img"
      },
      "tracks": [
        "icl"
      ],
      "brief": [
        [
          "前序局限",
          "传统 VLA 每换一个新任务或新做法，都得采几十上百条数据再微调模型权重，部署周期长、难以现场即教即会。"
        ],
        [
          "核心机制",
          "冻结模型参数，直接把 1 条示范（机器人轨迹或人类视频）塞进模型的上下文窗口作为提示词，让模型在推理时当场照猫画虎完成新任务。"
        ],
        [
          "关键实证",
          "ICRT 六项选碗平均得分 65.0%（基线 33.3%）；HOST 看单段人类视频平均 29 秒学成、成功率 62%；Skild S1 在 4–8 分钟长任务取得 66% 累计步骤成功率（纯语言仅 9%）；GEN-1.5 零梯度单示范达 59%（50 示范 + 10 步微调升至 83%）。"
        ],
        [
          "边界与未解问题",
          "各家计分口径差异极大（半步得分、允许人工救场的累计步骤、整项成功率）不能直接横向比；且很多“学新任务”只是选对了目标物体，未必真学会了示范里的具体手法。"
        ]
      ],
      "compare": {
        "title": "四项具身上下文学习（ICL）代表工作对照",
        "columns": [
          "代表工作",
          "给什么示范",
          "改不改权重",
          "真机成绩与计分口径",
          "需要注意的边界"
        ],
        "rows": [
          [
            "ICRT (2024)",
            "1 条 Franka 遥操示范",
            "不改权重",
            "6 项取放平均 65.0%（拿对得半分、放对得满分）",
            "主要消除目标碗歧义，得分口径不同于整项成功率"
          ],
          [
            "HOST (2026.07)",
            "1 段普通人类操作视频",
            "不改权重",
            "平均 29 秒获取技能，作者测试集平均成功率 62%",
            "依赖专门预训练的人类视频进度对齐与观测预测"
          ],
          [
            "Skild S1 (2026.08)",
            "4–8 分钟长任务示范上下文",
            "不改权重（对比约 380 条后训练）",
            "66% 累计步骤成功率（纯语言条件仅 9%）",
            "计分单位为允许失败后人工恢复的“累计步骤”"
          ],
          [
            "GEN-1.5 (2026.08)",
            "1 条 3–12 秒示范（对比 50 条）",
            "不改权重（对比 10 步微调）",
            "10 项短任务：零梯度单示范 59% → 50 条微调 83%",
            "后一组同时加了数据量又改了权重，两项效应未拆分"
          ]
        ]
      }
    },
    {
      "id": "annal-motion-agent",
      "anchor": "2609.24170",
      "period": "2026 年 9–12 月",
      "title": "GPT-6 Astra 前后的运动接口、真机评测与能力边界",
      "lane": "a",
      "members": [
        "2209.07753",
        "2310.11604",
        "K92",
        "2609.12541",
        "2609.24170"
      ],
      "lead": "2026 年 9 月起，研究界开始直接把相机画面和“末端往哪动”的接口交给 GPT-6 Astra 这类前沿通用大模型，不再局限于调用预写好的技能库。随后的 RoboDojo、Mecka WetLabs（538 次真机试验）与 InSync 系统摸清了它的真实能力边界：能靠推理做桌面编排，但精细接触和自我核验仍是硬伤。",
      "links": [
        [
          "discussion-agents.html#astra",
          "Astra 的仿真与真机协议"
        ],
        [
          "discussion-agents.html#pigey",
          "Pigey 的记忆任务与真机录像"
        ],
        [
          "discussion-agents.html#situated-learning",
          "具身 Agent 专题 · Situated Learning"
        ]
      ],
      "sections": [
        [
          "前置对照 · Pigey：给冻结 VLA 套上外部记忆与编排",
          "在 Astra 直接控末端之前，7 月的 Pigey 先验证了“大模型管记忆和步骤，冻结 π₀.₅ 管动手”的分工路线。",
          [],
          [
            [
              "同权重 5/5 vs. 0/5",
              "在“遮挡相机打乱桌面后复原”和“按演示顺序重放”两项真机测试中，Pigey 各成功 5/5，而单跑同一份 π₀.₅ 权重均为 0/5；不过系统同时加了记忆、规划、验证和重试，各模块贡献未拆分。"
            ]
          ]
        ],
        [
          "直接输出末端坐标：仿真 42 项任务下的能力断层",
          "9 月 21 日的《An Unexpected Robot Policy》在同一套 RGB 观测与离散末端目标接口下，给前沿通用模型做了 42 项任务、每项 50 次的大规模评测。",
          [
            {
              "type": "img",
              "src": "assets/agent-miss.webp",
              "caption": "RoboDojo 图 3(d)。三个相机视角记录了同一次仿真试验，夹爪错过传送带上的移动目标。",
              "source": "https://arxiv.org/html/2609.24170v1"
            }
          ],
          [
            [
              "跨代暴涨与精度天花板",
              "Astra 平均成功率达到 22.48%，远超 GPT-5.5 的 0.88%；但细看任务分布，堆方块能做到 40%，需要高精度对准的插管直接是 0%。"
            ]
          ]
        ],
        [
          "真机诊断与推理成本：RoboDojo 与 Robocurve",
          "把前沿大模型真拉到实体桌面跑，硬件安全与推理延迟立刻暴露出来。",
          [
            {
              "type": "video",
              "src": "https://media.luminis-sim.com/media/report/gpt-6-astra/robodojo-real/piper/stack_bowls/trial_8.mp4",
              "caption": "RoboDojo 真机叠碗。Piper 的第 8 次试验是保留的 33 次诊断记录中唯一完整成功的一次。",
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
          ],
          [
            [
              "怎么读 RoboDojo 的 1/33",
              "因设备受损提前终止，保留的 33 次诊断覆盖 12 项任务仅 1 次完整叠碗——因为停机打乱了抽样，1/33 适合当失败诊断记录，不能直接当总体成功率；同期 Robocurve 则同步对比了各模型的真机表现与推理开销。"
            ]
          ]
        ],
        [
          "年底三连击：Embo-Harness、Mecka WetLabs 与 InSync",
          "11–12 月的三项工作把“真机能力边界”“自报幻觉”和“规划纠偏训练”彻底查清了。",
          [
            {
              "src": "assets/agent-what-transfers.webp",
              "caption": "Embo-Harness 与同期研究共同追问：通用模型应参与控制回路的哪一层，哪些高频接触操作仍需本地程序或蒸馏后的学生策略接管？",
              "source": "https://arxiv.org/html/2611.31201v1",
              "type": "img"
            },
            {
              "type": "video",
              "src": "https://dravenalg.github.io/projects/Embo-Harness/assets/videos/draw-embo-v2-10x-sr-filter.mp4",
              "caption": "Embo-Harness 真机演示（10 倍速）：前沿模型直接编排多步末端运动并根据结果修订。",
              "source": "https://dravenalg.github.io/projects/Embo-Harness/"
            },
            {
              "type": "video",
              "src": "https://media.mecka.ai/wetlab-three-models/5a68f038b1650a3e3fe7ebd27cd8cad0ba4488692f68ce72fe3a8535b15f22c5/media/showcases/post-01.mp4",
              "caption": "Mecka WetLabs 三模型九任务真机合集（12 倍速）：展示 Astra 6.2、Fable 5.2 与 Qwen4 Max 在 YAM 双臂上的同场对照。",
              "source": "https://www.mecka.ai/blog/wetlab-three-models"
            },
            {
              "type": "img",
              "src": "assets/yearbook-media/arch-insync.jpg",
              "caption": "InSync 论文图 1 架构：将底层执行策略的走偏反馈按回合归因给高层视觉语言规划器进行 RL 对齐，同时给出跨策略零样本迁移结果。",
              "source": "https://arxiv.org/html/2612.04415v1"
            },
            {
              "type": "video",
              "src": "https://insync-robotics.github.io/static/video/cmp/real_camera_car.mp4?v=1202c",
              "caption": "InSync 双臂真机案例：根据底层 π₀.₅ 执行状态校验将相机与小车分放入指定颜色箱。",
              "source": "https://insync-robotics.github.io/"
            }
          ],
          [
            [
              "粗操作能跑，精细接触仍为 0",
              "Embo-Harness 真机叠块 4/5、装水果 3/5，但洗碟和插花仍是 0/5。"
            ],
            [
              "近两成自报完成是幻觉",
              "Mecka WetLabs 汇总两套 YAM 双臂 538 次真机试验：Astra 6.2 完整成功 83/180（46.1%），而它自己宣称“已完成”的 94 次里，人工核实成功的只有 76 次（80.9%）。"
            ],
            [
              "InSync 用执行偏差反训规划器",
              "12 月的 InSync 把冻结 π₀.₅ 执行走偏的信号回传到对应规划回合，把 EB-ALFRED 成功率从标准 GRPO 的 72.7% 提到了 83.7%。"
            ]
          ]
        ],
        [
          "Situated Learning（12 月 2 日）：无阶段标注归纳任务图与低调用闭环执行",
          "与冻结底层 VLA 的上层编排不同，Situated Learning 离线从无标注示范自动归纳 Situation 阶段契约图，直接组织阶段条件化 VLA 训练与目标相对几何控制，在线由 Situated Agent 执行分支选择与视觉—物理后置条件校验。RoboDojo 6 项仿真在线调用次数较 PyRUA-Lean（14.19 次）降低 72.0%，宏平均成功率从 15.3% 提至 27.3%；6 项接触密集型真机任务宏平均达 46%，高于 π₀.₅（28%）。",
          [
            {
              "type": "img",
              "src": "https://guochen-xv.github.io/walle-demo/paper-framework-v2.svg?v=drawing2-20261124",
              "caption": "Situated Learning 完整框架图：离线自动归纳 Situation 阶段契约图，在线执行异构技能编排与后置条件校验。",
              "source": "https://guochen-xv.github.io/walle-demo/"
            },
            {
              "type": "video",
              "src": "https://guochen-xv.github.io/walle-demo/media/demo.mp4",
              "poster": "https://guochen-xv.github.io/walle-demo/media/demo-poster.jpg",
              "caption": "Situated Learning 官方演示录像（第 2 分 16 秒起为逐任务实拍）。",
              "source": "https://guochen-xv.github.io/walle-demo/"
            }
          ],
          []
        ],
        [
          "Astra 后低延迟突围：本地固化程序（<19 ms）与仿真蒸馏开源小模型（<1 s）",
          "正因为 GPT-6 Astra 展现出零样本通用潜力却被“每轮 6–19 秒、单次评测动辄 1–2 小时”的延迟卡死，2026 年秋冬全行业集中转向把前沿模型移出高频回路。",
          [
            {
              "type": "img",
              "src": "assets/agent-pyrua-real-poster.webp",
              "caption": "PyRUA-REAL 与 Pixel Code Policy 将探索或示范离线固化为本地程序，CPU 单次策略调用压至 19 毫秒以内。",
              "source": "https://arxiv.org/html/2611.40331v1#S4.T2"
            }
          ],
          [
            [
              "三条低延迟突围路径",
              "① 减少在线轮数：PyRUA-Lean（17.0→8.7 次）与 SOLVE（154→36 次）；② 离线固化本地程序：Pixel Code Policy（CPU <19 ms，15 项真机均值 84.7% vs. π₀.₅ 41.7%）；③ 仿真蒸馏开源小模型：ZAP 将响应由 19 秒压至 6.2 秒，Fast-RUA 外包 3D 感知工具将单步调用压至 1 秒以内（Franka 五项真机 70% vs. Qwen3.8-27B 18%），Neso 则以无示范纯仿真 RL 训出 27B/4B 开源 Agent。"
            ]
          ]
        ]
      ],
      "type": "里程碑",
      "sources": [
        [
          "2026-07",
          "Pigey · 冻结动作策略的真机记忆测试",
          "https://arxiv.org/html/2607.21725v1"
        ],
        [
          "2026-11-21",
          "Mecka WetLabs · 三模型九任务 538 次双臂真机评测与完成判定",
          "https://www.mecka.ai/blog/wetlab-three-models"
        ],
        [
          "2026-11-23",
          "Embo-Harness · 通用前沿模型直接编排末端运动",
          "https://arxiv.org/html/2611.31201v1"
        ],
        [
          "2026-12-01",
          "InSync · 将底层策略走偏信号归因并训练高层规划器",
          "https://arxiv.org/html/2612.04415v1"
        ],
        [
          "2026-12-02",
          "Situated Learning · arXiv:2612.03264 原文",
          "https://arxiv.org/pdf/2612.03264"
        ],
        [
          "2026-12-02",
          "Situated Learning · 项目页与实机演示",
          "https://guochen-xv.github.io/walle-demo/"
        ],
        [
          "2026-11-30",
          "Pixel Code Policy · arXiv:2611.40331",
          "https://arxiv.org/html/2611.40331v1#S4.T2"
        ],
        [
          "2026-12-03",
          "Fast-RUA · arXiv:2612.06021",
          "https://arxiv.org/html/2612.06021v1#S4.T2"
        ],
        [
          "2026-12-01",
          "Neso · arXiv:2612.02557",
          "https://arxiv.org/html/2612.02557v1#S3.T3"
        ]
      ],
      "cover": {
        "src": "assets/astra.webp",
        "caption": "Robocurve 的双任务真机研究。其试验平台和后文 RoboDojo 的仿真任务集分别计分。",
        "source": "https://openai.robocurve.org/gpt-6-astra/",
        "type": "img"
      },
      "tracks": [
        "agents"
      ],
      "brief": [
        [
          "前序局限",
          "早期具身 Agent 只能调用写死的原子技能（如 Pigey 调用冻结 π₀.₅）；大家想知道：前沿通用大模型如果直接看图输出末端坐标，能不能直接当机器人策略用？"
        ],
        [
          "核心机制",
          "直接向 GPT-6 Astra 等通用模型开放相机画面与离散末端运动接口；后续 InSync 进一步把底层策略执行走偏的信号回传给规划器做归因微调。"
        ],
        [
          "关键实证",
          "仿真 42 项任务中 Astra 平均 22.48%（GPT-5.5 仅 0.88%），堆方块 40% 但插管 0%；Embo-Harness 真机叠块 4/5、洗碟与插花 0/5；Mecka WetLabs 汇总 538 次真机试验中 Astra 6.2 完整成功 83/180（46.1%），但模型自报成功里人工核实仅 76/94（80.9%）；InSync 将 EB-ALFRED 从 72.7% 提至 83.7%。"
        ],
        [
          "边界与未解问题",
          "通用大模型直接控末端仍跨不过毫米级接触精度这道坎（插管、洗碟、插花均为 0）；同时存在明显的“自报完成幻觉”，近两成自称做完的任务实际并未达标。"
        ]
      ],
      "compare": {
        "title": "GPT-6 Astra 前后五项评测与编排工作对照",
        "columns": [
          "代表工作",
          "测试环境与接口",
          "核心实证成绩",
          "揭示的瓶颈"
        ],
        "rows": [
          [
            "Pigey (2026.07)",
            "真机桌面 + 调用冻结 π₀.₅",
            "遮挡打乱复原与顺序重放各 5/5（单用 π₀.₅ 为 0/5）",
            "记忆、规划、验证与重试打包生效，未拆出单模块贡献"
          ],
          [
            "An Unexpected Robot Policy (2026.09)",
            "42 项仿真 × 50 回合，直接输出末端目标",
            "Astra 平均 22.48%（GPT-5.5 为 0.88%）；堆块 40%、插管 0%",
            "离散末端接口扛不住高精度接触任务"
          ],
          [
            "RoboDojo / Robocurve (2026.09)",
            "真机诊断与多模型推理开销对照",
            "RoboDojo 设备受损提前终止，保留 33 次诊断仅 1 次完整叠碗",
            "提前终止改变抽样，1/33 仅作诊断记录而非总体成功率"
          ],
          [
            "Embo-Harness / Mecka WetLabs (2026.11)",
            "真机直接编排 + 两套 YAM 双臂 538 次试验",
            "叠块 4/5、洗碟/插花 0/5；Astra 6.2 成功 83/180（46.1%）",
            "自报完成中仅 76/94（80.9%）真实成功，存在完成判定幻觉"
          ],
          [
            "InSync (2026.12)",
            "冻结 π₀.₅ 执行偏差反传规划器训练",
            "EB-ALFRED 仿真成功率：标准 GRPO 72.7% → 83.7%",
            "把执行走偏归因到规划回合，显著缓解“想做但做不到”"
          ]
        ]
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
      "lead": "2026 年秋，“递归自我改进（RSI）”成为具身智能最热的方向——机器人部署后能不能自己复盘失败、越干越强？拆开同期涌现的 RoboRSI、PyRUA-REAL、SmoothRL 和 EmbodiRSI 会发现，业内其实分成了两条路：一派把经验写成“技能程序”，另一派把纠错写回“模型参数”。",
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
          "两条分叉路：把经验写成“代码”，还是写回“权重”？",
          "2026 年 9–11 月密集发布的多项 RSI 工作，对“经验该怎么存”给出了两种截然不同的工程答案。",
          [
            {
              "src": "https://dagroup-pku.github.io/PyRUA-Lean/real/media/tic-1.mp4?v=15",
              "caption": "PyRUA-REAL 的井字棋回合。棋盘状态随每步落子变化，技能程序决定机器人下一步调用的操作。",
              "source": "https://dagroup-pku.github.io/PyRUA-Lean/real/",
              "type": "video",
              "poster": "assets/agent-pyrua-real-poster.webp"
            }
          ],
          [
            [
              "写进技能程序",
              "穹彻智能的 RoboRSI 让多个 Agent 迭代改写技能代码并设验证门；11 月的 PyRUA-REAL 同样把真机探索摸出的有效交互固化成可重复调用的程序。"
            ],
            [
              "写回策略参数",
              "星尘智能的 SmoothRL 则走权重更新路线，在异步动作块控制里只拿真机实际执行过的动作片段做强化学习更新。"
            ]
          ]
        ],
        [
          "EmbodiRSI 案例：仿真爬坡两轮后，真机到底涨了多少？",
          "9 月 30 日公开的 EmbodiRSI 在 3 个场景、14 个子任务上展示了“定位失败 → 仿真补课 → 真机适配”的完整闭环。",
          [
            {
              "src": "assets/yearbook-media/rsi-21-3.webp",
              "caption": "EmbodiRSI 图 2。监测器定位失败环节，系统在重建场景中生成恢复经验，供下一轮策略更新。",
              "source": "https://arxiv.org/html/2609.38905v1",
              "type": "img"
            }
          ],
          [
            [
              "拆开看仿真闭环与真机适配",
              "监测器找到失败环节后，在重建仿真里生成恢复轨迹，两轮迭代把模拟平均成功率从 50.4% 推到 83.5%；随后叠加少量真机轨迹做适配，两种配置在真机上分别测得 75.0% 和 83.1%。"
            ]
          ]
        ],
        [
          "检验真假“自我改进”的三道考题",
          "不管是改代码还是改权重，想确认多轮迭代真的产生了复利，必须先过三道关。",
          [
            {
              "src": "assets/yearbook-media/rsi-21-9.webp",
              "caption": "附录中的真机执行序列。各行对应不同适配条件下的示例回合。",
              "source": "https://arxiv.org/html/2609.38905v1",
              "type": "img"
            }
          ],
          [
            [
              "三关缺一不可",
              "① 下一轮测试有没有换新布局和初态（防背答案）；② 失败后的物理复位和坏样本过滤是不是靠人暗中帮忙；③ 移走历史记忆、切回旧快照做对照时，收益是否依然成立。"
            ]
          ]
        ]
      ],
      "type": "里程碑",
      "cover": {
        "src": "assets/yearbook-media/rsi-21-4.webp",
        "caption": "EmbodiRSI 图 3。上下两行分别是真机实验和对应的仿真场景。",
        "source": "https://arxiv.org/html/2609.38905v1",
        "type": "img"
      },
      "tracks": [
        "rl-rsi",
        "agents"
      ],
      "brief": [
        [
          "前序局限",
          "大多数机器人策略一部署就定型，遇到现场新失败只能等工程师人工收数据、离线重训，无法在运行中自动积累经验。"
        ],
        [
          "核心机制",
          "分为两条路线：① 程序记忆派（RoboRSI、PyRUA-REAL）冻结模型权重，把摸索出的有效交互固化成可复用的技能代码；② 参数更新派（SmoothRL、EmbodiRSI）把失败监测、仿真恢复轨迹或实际执行的动作片段写回策略权重。"
        ],
        [
          "关键实证",
          "EmbodiRSI 在 3 场景 14 子任务中，靠失败监测与重建仿真两轮迭代将模拟成功率从 50.4% 推至 83.5%，叠加少量真机适配后两种配置分别测得 75.0% 与 83.1%。"
        ],
        [
          "边界与未解问题",
          "要证明是真的“长本事”而非“背同一道题”，必须核验三关：下一轮是否换了新初态、失败复位和坏样本筛选有没有人暗中兜底、删掉本轮记忆换旧快照时收益是否仍在。"
        ]
      ],
      "compare": {
        "title": "2026 年具身递归自我改进（RSI）两条核心路线",
        "columns": [
          "技术路线",
          "代表工作",
          "经验存在哪",
          "怎么变强",
          "核心优势与风险"
        ],
        "rows": [
          [
            "技能程序固化派",
            "RoboRSI、PyRUA-REAL",
            "可复用的技能代码与验证库",
            "多 Agent 迭代改写技能代码并设验证门，固化有效交互",
            "不破坏底层权重、可解释性强；受限于代码抽象覆盖范围"
          ],
          [
            "策略参数更新派",
            "SmoothRL、EmbodiRSI",
            "神经网络策略参数",
            "用实际执行片段做异步 RL，或在重建仿真生成恢复轨迹微调权重",
            "能直接改低层连续控制；需防过拟合单场景或依赖人工复位"
          ]
        ]
      }
    },
    {
      "id": "annal-site-simulation",
      "anchor": "K63",
      "period": "2025 年 12 月–2026 年 10 月",
      "title": "Real-to-Sim 与闭环虚实对齐潮：PolaRiS、GE-Sim 2.0、World Labs 与 X2Real",
      "lane": "a",
      "type": "里程碑",
      "tracks": [
        "sim-deploy",
        "world-models"
      ],
      "members": [
        "K94",
        "K63",
        "K57"
      ],
      "lead": "策略上真机前能不能先在“1:1 还原现场的仿真器”里排好座次？2025 年底到 2026 年中，PolaRiS、GE-Sim 2.0、SimFoundry 和 World Labs 集中攻克 Real-to-Sim 闭环虚实对齐：不仅要把桌面拍得像，还要让物体真能被抓起来碰撞，更要核对模拟排名和真机到底对不对得上。",
      "cover": {
        "src": "assets/yearbook-media/site-simulation-x-6.webp",
        "caption": "X2Real 任务库中的微波炉操作场景。开门、放入物体与关闭炉门可以分别检查。",
        "source": "https://x2robot.com/pages/x2real_en/",
        "type": "img"
      },
      "sections": [
        [
          "PolaRiS：用短视频重建桌面，测出 0.90 虚实排名相关性",
          "拍一段短视频重建桌面外观只是第一步，要让策略能抓能推，还得补上物体的碰撞边界。",
          [
            {
              "src": "https://polaris-evals.github.io/reconstruction_input_videos/environment_scan.mp4",
              "caption": "研究者环绕桌面拍摄，记录固定背景和物体的相对位置。",
              "source": "https://polaris-evals.github.io/",
              "type": "video",
              "poster": "assets/yearbook-media/polaris-pola-1.webp"
            }
          ],
          [
            [
              "3DGS 外观 + 碰撞体",
              "用 3D Gaussian Splatting 还原相机看到的桌面细节，再单独给可移动物体装上碰撞几何，并在 DROID 上对每个候选策略实测 20 次真机核对排名。"
            ],
            [
              "留意微调前提",
              "论文在独立仿真环境里给候选策略做了少量虚实联合微调后，拿到约 0.90 的跨环境相关系数——记录结果时要标明是否做过这种画面适配。"
            ]
          ]
        ],
        [
          "GE-Sim 2.0 与 SimFoundry：为什么不能只看“平均成功率接近”？",
          "如果仿真错把真机失败判成成功、又把真机成功判成失败，两者的平均分可能看起来一模一样。",
          [
            {
              "type": "video",
              "src": "https://ge-sim-v2.github.io/assets/converted/capability_2_cross_view.mp4",
              "caption": "GE-Sim 2.0 的多视角生成示例。同一动作在各视角下的可见结果可与论文的逐回合成败检验对读。",
              "source": "https://arxiv.org/html/2605.27491v1",
              "poster": "assets/simulation-media/ge.webp"
            },
            {
              "src": "assets/yearbook-media/simfoundry-38-23.webp",
              "caption": "SimFoundry 附录图 E.1。重建时需把能活动的部件与静态背景分开，抽屉才可以沿轨道运动。",
              "source": "https://arxiv.org/html/2606.28276v1",
              "type": "img"
            },
            {
              "type": "video",
              "src": "https://research.nvidia.com/labs/gear/simfoundry/videos/real2sim/Store_Marker_real.mp4",
              "poster": "assets/simulation-media/marker-real.webp",
              "caption": "SimFoundry 真机对照 · 把笔收进抽屉（π₀.₅ 真机成功率 60%）。",
              "source": "https://research.nvidia.com/labs/gear/simfoundry/"
            },
            {
              "type": "video",
              "src": "https://research.nvidia.com/labs/gear/simfoundry/videos/real2sim/Store_Marker_sim.mp4",
              "poster": "assets/simulation-media/marker-sim.webp",
              "caption": "SimFoundry 重建仿真对照 · 同一策略在重建抽屉中执行（模拟成功率 20%）。",
              "source": "https://research.nvidia.com/labs/gear/simfoundry/"
            }
          ],
          [
            [
              "用混淆矩阵抓假成功",
              "智元 GE-Sim 2.0 同时生成多相机画面和状态跑闭环，并画出真机与模拟的逐回合交叉矩阵，让互相抵消的假成功与假失败无处遁形。"
            ],
            [
              "SimFoundry 的抽屉反差",
              "同一份 π₀.₅ 在重建场景里做“放笔入杯”虚实很接近，但一到需要接触轨道的“放笔入抽屉”，虚实差距立刻拉开。"
            ]
          ]
        ],
        [
          "World Labs：从“能换角度看”到“能伸手抓”还差哪一步？",
          "7 月 28 日 World Labs 公布 Real-to-Sim-to-Real 全流程，把实景重建、仿真训练和返回真机串成一条线。",
          [
            {
              "src": "assets/yearbook-media/real-to-sim-31-4.webp",
              "caption": "PolaRiS 的场景编辑器。研究者在重建的桌面上配置可交互物体，指定其位置与朝向。",
              "source": "https://arxiv.org/html/2512.16881v1",
              "type": "img"
            }
          ],
          [
            [
              "把背景和可抓物体拆开",
              "只靠渲染出逼真桌面还决定不了物体被碰后怎么动——必须把静态背景保留在重建画面里，再单独把可抓、可碰的物体加进物理引擎。"
            ]
          ]
        ],
        [
          "怎么读 44 个任务 0.84 的虚实相关系数？",
          "World Labs 在 44 个分层任务上报告了 0.84 的虚实相关性。",
          [
            {
              "src": "https://x2robot.com/pages/x2real_en/assets/media/hero.mp4",
              "caption": "自变量发布的 X2Real 评测录像。片中展示多种任务的桌面与相机布置。",
              "source": "https://www.x2robot.com/about",
              "type": "video",
              "poster": "assets/yearbook-media/site-simulation-22-3.webp"
            }
          ],
          [
            [
              "任务梯度决定区分度",
              "相关系数很吃被测策略和任务的搭配：如果全挑简单任务，大家全挤在满分附近，排名就测不出真实差距。"
            ]
          ]
        ],
        [
          "终极区分：给模型排座次 vs. 提前拦住单次失误",
          "买仿真评测工具前，要先想清楚自己到底拿它干什么。",
          [
            {
              "src": "assets/yearbook-media/site-simulation-x-8.webp",
              "caption": "按形状分拣。抓起物体后，策略还要选对容器，才能完成这一回合。",
              "source": "https://x2robot.com/pages/x2real_en/",
              "type": "img"
            }
          ],
          [
            [
              "两种用途门槛完全不同",
              "如果是挑下一轮该让哪个模型上机，看整体排名相关性（0.84–0.90）就够用；但如果要提前拦住某一次具体操作会不会砸锅，就必须把单回合初态和出错阶段完全对齐。"
            ]
          ]
        ]
      ],
      "sources": [
        [
          "2025-12-18",
          "PolaRiS · 重建桌面上的策略排名校准",
          "https://arxiv.org/html/2512.16881v1"
        ],
        [
          "2026-05-26",
          "GE-Sim 2.0 · 生成观测回流与回合误判核查",
          "https://arxiv.org/html/2605.27491v1"
        ],
        [
          "2026-06-26",
          "SimFoundry · 重建抽屉复测 π₀.₅ 与初态干预",
          "https://arxiv.org/html/2606.28276v1"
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
          "discussion-simulation.html#ge-sim",
          "专题中的任务、实验条件与原始材料"
        ],
        [
          "discussion-simulation.html#simfoundry",
          "原文附录与两项实测"
        ],
        [
          "discussion-simulation.html#polaris",
          "专题中的任务、实验条件与原始材料"
        ],
        [
          "discussion-world-models.html",
          "世界模型与生成式闭环评测"
        ]
      ],
      "brief": [
        [
          "前序局限",
          "纯手工建的仿真场景外观和真实桌面差太远，模型在仿真里排第一、上真机可能排倒数；而普通 3D 重建只能“换角度看”，物体碰上去不会动。"
        ],
        [
          "核心机制",
          "两条路径并行：① 几何重建派（PolaRiS、World Labs）用 3D Gaussian Splatting 还原实景外观，再单独给可动物体补碰撞几何；② 视频生成闭环派（GE-Sim 2.0）直接联合生成多视角未来画面与机器人状态送回策略。"
        ],
        [
          "关键实证",
          "PolaRiS 在 DROID 上每策略测 20 次真机，跨环境虚实排名相关系数约 0.90；World Labs 在 44 个分层任务报告虚实相关系数 0.84；GE-Sim 2.0 与 SimFoundry 用逐回合混淆矩阵暴露出“平均分接近但假成功/假失败互相抵消”的隐患。"
        ],
        [
          "边界与未解问题",
          "虚实排名相关系数高（如 0.84–0.90）只说明适合用来筛模型，不代表能在单次执行前精准拦下失败；且 PolaRiS 的高相关性包含少量仿真联合微调的影响。"
        ]
      ],
      "compare": {
        "title": "四项 Real-to-Sim 与闭环虚实对齐工作对照",
        "columns": [
          "代表工作",
          "环境怎么建",
          "虚实对齐实证",
          "核心提醒"
        ],
        "rows": [
          [
            "PolaRiS (2025.12)",
            "短视频 3DGS 重建外观 + 为可动物体配碰撞几何",
            "DROID 每策略 20 次真机对照，跨环境排名相关系数约 0.90",
            "候选策略做了少量仿真联合微调，适应本身会影响排名"
          ],
          [
            "GE-Sim 2.0 (2026.05)",
            "生成式闭环：同时预测多相机画面与机器人状态",
            "图 10 用逐回合真机/模拟成败矩阵检查假成功与假失败",
            "假成功与假失败在平均分里会抵消，必须看逐回合矩阵"
          ],
          [
            "SimFoundry (2026.06)",
            "分离活动部件与静态背景重建可拉抽屉场景",
            "同一 π₀.₅：放笔入杯虚实接近，放笔入抽屉虚实差距大",
            "不同任务对接触重建的敏感度差异极大"
          ],
          [
            "World Labs (2026.07)",
            "Real-to-Sim-to-Real 全流程重建交互训练场",
            "44 个分层任务报告虚实相关系数 0.84",
            "相关系数受任务难度分布影响，不能替代单回合故障拦截"
          ]
        ]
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
      "lead": "在单张 GPU 上同时跑几千个机器人环境训强化学习时，物理引擎算得慢往往拖垮整个研发周期。2026 年 11 月 Skild AI 与 NVIDIA 推出接入 Newton 引擎的刚体求解器 Steel，在同款高端显卡上把单步物理速度较 PhysX 平均拉快了 3.8 倍。",
      "lane": "i",
      "type": "阶段热点",
      "sections": [
        [
          "单张 Blackwell 显卡上，3.8 倍加速具体测了哪一段？",
          "双方在同一张 RTX PRO 6000 Blackwell 上做了透明的纯刚体步进吞吐对照。",
          [
            {
              "type": "video",
              "src": "https://assets.skild.ai/site/v1/blog/fp-1a8dae8895300d67965f/hydro-panda-compliant-grasp-v2.mp4",
              "caption": "Steel 团队的柔顺接触抓取演示。正文的吞吐比取自单独计时的刚体测试。",
              "source": "https://www.skild.ai/blogs/steel",
              "poster": "assets/simulation-media/steel.webp"
            }
          ],
          [
            [
              "20 项赢 19 项，均速 3.8×",
              "允许各自选最优并行批量，Steel 在 20 项单任务测试中 19 项胜过 PhysX（几何平均 3.8 倍），并原生支持同批混跑多种机器人构型与不同接触点数。"
            ]
          ]
        ],
        [
          "物理快了 3.8 倍，为什么训视觉策略不会直接快 3.8 倍？",
          "纯物理推进只是完整强化学习闭环中的一环。",
          [
            {
              "src": "https://assets.skild.ai/site/v1/blog/fp-1a8dae8895300d67965f/coupling-franka-cable.mp4",
              "caption": "Franka 搬运线缆。Steel 求解机械臂的刚体运动，线缆形变由另一套求解器计算。",
              "source": "https://www.skild.ai/blogs/steel",
              "type": "video",
              "poster": "assets/yearbook-media/parallel-simulation-23-3.webp"
            }
          ],
          [
            [
              "渲染与模型计算是另一道锁",
              "一旦接上多视角相机图像，光栅化/光追渲染、大策略前向推理、反向传播与复位都会占大头时间——端到端提速取决于整条链路能否同步加速。"
            ]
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
      },
      "tracks": [
        "sim-deploy"
      ],
      "brief": [
        [
          "前序局限",
          "大规模并行仿真训练中，传统刚体物理求解器在数千并行环境与异构接触下吞吐受限，拉长强化学习迭代周期。"
        ],
        [
          "核心机制",
          "将专用并行刚体求解器 Steel 接入 Newton 仿真引擎，支持在单批并行环境里混跑不同机器人构型与接触点数。"
        ],
        [
          "关键实证",
          "在单张 RTX PRO 6000 Blackwell 上各取最优批量对比 20 项单任务刚体测试，Steel 有 19 项快于 PhysX，吞吐比几何平均达 3.8 倍。"
        ],
        [
          "边界与未解问题",
          "物理步进快 3.8 倍不等于训练一个视觉策略快 3.8 倍——切到视觉任务后，多视角渲染、大模型前向/反向传播和环境重置会吃掉大量显存与时间。"
        ]
      ]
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
      "lead": "走出围栏工厂和实验室桌面，营业中的药房与便利店同时有来往顾客、紧挨的货架和五花八门的软硬商品。2026 年秋，银河通用在老百姓大药房推进协同拣货，智元则披露 6 台 G2 在上海便利店连续跑 24 小时、完成 1,730 项任务的真实门店记录。",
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
          "两类真实门店分工：药房拣货与便利店补货",
          "2026 年秋季两起国内头部门店试点，分别切入药房协同拣货（银河通用）与便利店全天作业（智元）。",
          [
            {
              "src": "assets/yearbook-media/store-pilot-24-21.webp",
              "caption": "G2 在货架前操作商品。一次取货只是整笔订单的一部分。",
              "source": "https://www.agibot.com/news/newsroom/post-134",
              "type": "img"
            }
          ],
          [
            [
              "门店真实复杂度",
              "便利店补货要自己扫货架找空缺、抓准对应商品上架并避开过道顾客；需注意目前公开资料尚未把门店动作逐条绑定到具体模型版本，线上基准分与门店考核相互独立。"
            ]
          ]
        ],
        [
          "6 台 G2、24 小时 1,730 项、4 台达标：怎么读这组数？",
          "智元 11 月 6 日披露的 24 小时实测，难得给出了多机并行部署的真实分层数据。",
          [
            {
              "src": "assets/yearbook-media/store-pilot-24-22.webp",
              "caption": "智元记录的台面清洁任务。门店统计中，这类作业与顾客互动分别计数。",
              "source": "https://www.agibot.com/news/newsroom/post-134",
              "type": "img"
            },
            {
              "type": "video",
              "src": "https://cms-tos.agibot.com/editorial/zh/home-exact-versions-20261119/631aa39644f88420-interaction-1.2-web.mp4",
              "caption": "智元机器人现场交互与取放演示片段。",
              "source": "https://www.agibot.com/"
            }
          ],
          [
            [
              "暴露单机稳定性差异",
              "同款 6 台 G2 跑完 24 小时共完成 1,730 项任务（含货架作业、台面清洁与互动），但只有 4 台达到单机考核标准，说明真实环境里软硬件一致性仍是硬门槛。"
            ]
          ]
        ],
        [
          "从“能跑 24 小时”到“门店愿意买单”的最后一笔账",
          "跑通 24 小时证明了开放商超连续运行可行，但商业复制看的是净人力账。",
          [
            {
              "type": "img",
              "src": "assets/shop.webp",
              "caption": "智元公布的货架作业现场。货架前的空间同时供机器人、店员与顾客通行。",
              "source": "https://www.agibot.com/news/newsroom/post-134"
            }
          ],
          [
            [
              "扣除隐性人工成本",
              "任务总数会随客流和拆分粒度剧烈波动；真正决定买单与否的，是把后台补料、倒伏商品扶正、异常件转人工和远程接管工时全扣掉后，到底净省了多少店员成本。"
            ]
          ]
        ]
      ],
      "type": "里程碑",
      "cover": {
        "src": "assets/yearbook-media/store-pilot-24-20.webp",
        "caption": "上海便利店试验现场。G2 面向货架作业，画面取自智元发布的试验记录。",
        "source": "https://www.agibot.com/news/newsroom/post-134",
        "type": "img"
      },
      "tracks": [
        "sim-deploy"
      ],
      "brief": [
        [
          "前序局限",
          "工厂和实验室环境高度可控，而真实零售门店既有行人穿行，又有海量不同包装的软硬商品，长期缺乏连续全天运行的真机实测数据。"
        ],
        [
          "核心机制",
          "银河通用聚焦药房人机协同拣货；智元 G2 在营业便利店内自主执行货架扫视补货、台面清洁与顾客互动，兼顾避障与多类商品抓取。"
        ],
        [
          "关键实证",
          "智元 2026 年 11 月 2–3 日 24 小时试验中，6 台 G2 合计完成 1,730 项任务，其中 4 台通过单机考核标准；银河通用 9 月披露在老百姓大药房门店落地协作拣货。"
        ],
        [
          "边界与未解问题",
          "6 台里只有 4 台达标，暴露了同款机型在真实门店里的单机稳定性差异；且 1,730 项总任务未扣除店员补料、倒伏商品扶正与远程接管的工时，净省多少人力仍待核账。"
        ]
      ]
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
      "lead": "插接口或翻书页时，相机顶多看清大概位置，真正知道“有没有碰上、有没有滑脱”的是指尖触觉。到 2026 年下半年，触觉信号已全面进入策略控制（3DTouch、N₀-VTLA、TipDex-VTLA）与手持数采硬件（Daimon-Infinity、XTac-UMI G1）。",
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
          "3DTouch：把触觉和 3D 几何一起喂给操作策略",
          "2026 年 11 月公开的 3DTouch 将指尖触觉与三维空间几何共同输入策略网络。",
          [
            {
              "src": "assets/yearbook-media/touch-25-2.webp",
              "caption": "3DTouch 图 2。触觉信号与手指所在的空间位置对齐，再进入动作预测。",
              "source": "https://arxiv.org/html/2611.23961v1",
              "type": "img"
            },
            {
              "type": "img",
              "src": "assets/research-media/touch/tip-1.webp",
              "caption": "TipDex-VTLA 模型架构：2 Hz 慢支路（VLM + 视觉可靠性估计 VASE）配合 30 Hz 快支路，由 TACE 比对预测触觉与实测触觉偏差并对缓存动作流做门控残差修正。",
              "source": "https://arxiv.org/html/2611.25683v1"
            }
          ],
          [
            [
              "完整配置领先 42 个百分点",
              "完整系统比对应 VLA 高 42 个百分点、比所比最强方案高 20 个百分点；读这组数时需留意它测的是整套配置，触觉单项净贡献需在锁死几何输入后消融。"
            ]
          ]
        ],
        [
          "视触觉长任务与弱光救场：N₀-VTLA 与 TipDex-VTLA",
          "2026 年下半年的多条视触觉路线从长程柔性操作和视觉失效两个方向验了真机。",
          [
            {
              "type": "video",
              "src": "https://research.neoteai.com/assets/n0-vtla-demo.mp4?v=202607260105",
              "poster": "assets/tactile-media/n0-vtla.webp",
              "caption": "N₀-VTLA 视触觉长任务真机演示合集（折毛巾、装包与折纸箱）。",
              "source": "https://research.neoteai.com/n0-vtla/"
            },
            {
              "type": "video",
              "src": "https://sez956.github.io/TipDex-VTLA/assets/lighting/grape-light-drop.mp4",
              "caption": "TipDex-VTLA 真机葡萄夹持试次：操作中途照明骤暗时，依靠 30 Hz 指端触觉校验完成抓取。",
              "source": "https://sez956.github.io/TipDex-VTLA/"
            }
          ],
          [
            [
              "长任务 + 暗光兜底",
              "7 月的 N₀-VTLA 联合训练触觉预测与离线策略，覆盖折毛巾、装包和折纸箱；11 月的 TipDex-VTLA 则在灯光骤暗相机失效时，靠 30 Hz 指端触觉校验稳住夹持。"
            ]
          ]
        ],
        [
          "带触觉的手持数采：从采集源头录下“手感”",
          "戴盟公开含触觉的 Daimon-Infinity 数据集，千觉的 XTac-UMI G1 则在同一手持夹爪上同步录腕部视野、夹爪开合与指尖触觉。",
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
          ],
          [
            [
              "时间对齐决定数据可用性",
              "录下触觉画面只是开始，训练时能不能真正用上一次接触，取决于指尖形变观测能否与当下末端动作精准同步。"
            ]
          ]
        ]
      ],
      "type": "里程碑",
      "sources": [],
      "cover": {
        "src": "assets/yearbook-media/touch-25-1.webp",
        "caption": "3DTouch 图 1。图中对照仅使用二维视觉的策略与加入三维位置和触觉的策略。",
        "source": "https://arxiv.org/html/2611.23961v1",
        "type": "img"
      },
      "tracks": [
        "tactile"
      ],
      "brief": [
        [
          "前序局限",
          "纯视觉策略在手指遮挡、光照骤暗或精细插接时成了“瞎子”，既看不清接触瞬间，也感知不到物体是否在指尖打滑。"
        ],
        [
          "核心机制",
          "三条线齐头并进：① 把触觉与 3D 几何一起喂给策略（3DTouch）；② 联合训练触觉预测或用 30 Hz 指端触觉在暗光下保夹持（N₀-VTLA、TipDex-VTLA）；③ 把触觉直接装进手持 UMI 采集端（XTac-UMI G1、Daimon-Infinity）。"
        ],
        [
          "关键实证",
          "3DTouch 完整系统真机成功率比对应 VLA 高 42 个百分点、比最强替代方案高 20 个百分点；TipDex-VTLA 在灯光骤暗视觉失效时靠 30 Hz 触觉维持夹持。"
        ],
        [
          "边界与未解问题",
          "3DTouch 对比的是完整配置，触觉自身的纯增益仍需固定 3D 几何后单独消融；手持触觉数据能否训出好策略，高度依赖形变信号与末端动作的毫秒级时间同步。"
        ]
      ]
    },
    {
      "id": "annal-robodojo",
      "primary": {
        "date": "2026-07-05",
        "org": "RoboDojo 团队",
        "source": "https://arxiv.org/html/2607.04434v1",
        "lane": "a"
      },
      "period": "2025 年 10 月–2026 年 7 月",
      "title": "基准鲁棒性与双臂实机评测：LIBERO-Plus 与 RoboDojo",
      "lane": "a",
      "type": "阶段热点",
      "tracks": [
        "sim-deploy"
      ],
      "members": [],
      "lead": "原版 LIBERO 等纯仿真榜单已被主流 VLA 刷到 95%–99%，早就分不出谁真强谁在背答案。2025 年底到 2026 年，LIBERO-Plus 和 RoboDojo 从两头重做考场：前者专门改视角、光照和布局打碎作弊捷径；后者把 42 项仿真题和 18 项双臂真机题装进同一套分层协议。",
      "cover": {
        "src": "assets/yearbook-media/robodojo-26-8.webp",
        "caption": "RoboDojo 图 2。仿真与真机录像按任务分组排列，叠碗可以在两边分别测试。",
        "source": "https://arxiv.org/html/2607.04434v1",
        "type": "img"
      },
      "sections": [
        [
          "LIBERO-Plus：镜头稍微一偏，95% 为什么瞬间跌破 30%？",
          "镜头一动，夹爪、把手和桌边在画面里的投影位置全变了——靠死记像素坐标的模型当场露馅。",
          [
            {
              "src": "https://sylvestf.github.io/LIBERO-plus/static/videos/case_study/light/2025_09_11-14_40_49--openvla_oft--episode=153--success=False--task=put_both_moka_pots_on_the_stove_light_11.mp4",
              "caption": "照明扰动下，OpenVLA-OFT 未能把两把摩卡壶都放上炉灶。",
              "source": "https://sylvestf.github.io/LIBERO-plus/",
              "type": "video",
              "poster": "assets/simulation-media/plus-light.webp"
            }
          ],
          [
            [
              "同策略前后对照追因",
              "LIBERO-Plus 完全兼容原版接口，改视角、布局或光照后不少 95% 模型直接跌破 30%，方便研究者逐步追查到底是在伸手、接触还是拉动哪一步掉链子。"
            ]
          ]
        ],
        [
          "RoboDojo 仿真 42 题：把“忘事”和“手抖”分开考",
          "在 Isaac Sim 里，42 项任务被拆成泛化、记忆、精细操作、长程操作和 8 项留出开放任务，共跑 2,100 回合。",
          [
            {
              "type": "video",
              "src": "https://robodojo-benchmark.com/doc/videos/tasks/imitate-sorting-sequence.mp4",
              "caption": "模仿分拣顺序 · 观察物品放入的先后，再按相同顺序分拣。",
              "source": "https://robodojo-benchmark.com/doc/sim-tasks/",
              "poster": "assets/simulation-media/dojo-sequence.webp"
            }
          ],
          [
            [
              "分维度归因",
              "比如复现分拣顺序考的是记不记得前面看过什么，插钥匙考的是末端对准精度——分开打分就能一眼看出策略是脑子忘了还是手抖偏了。"
            ]
          ]
        ],
        [
          "RoboDojo 真机 18 题：严格复位，但别跨硬件硬比均分",
          "ARX X5、Piper 和 Piper X 三款双臂各自承担 6 项真机任务、每项跑 10 次，每次换策略前评测员都按记录还原初始布局。",
          [],
          [
            [
              "锁死本体与任务再比较",
              "因为三款机器人考的题不一样，比模型必须固定同一台机和同一道题；直接拿三组平均分给硬件排高低，会把题目难度混进去。"
            ]
          ]
        ],
        [
          "叠碗为什么既报“阶段分”又报“整项成功率”？",
          "在 Piper 真机叠碗测试里，把两个碗叠进中央区域得 0.3 分，三个全叠稳才得 1 分。",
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
          ],
          [
            [
              "防被阶段分误导",
              "如果模型每次都只叠好两个就掉第三个，阶段分看起来有进步，但整项成功次数其实还是 0——两个数同时报，才看得出真实差距。"
            ]
          ]
        ]
      ],
      "sources": [
        [
          "2025-10-15",
          "LIBERO-Plus · 一万余个扰动实例复测",
          "https://arxiv.org/html/2510.13626v1"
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
        ],
        [
          "discussion-simulation.html#libero-robustness",
          "专题中的任务、实验条件与原始材料"
        ]
      ],
      "brief": [
        [
          "前序局限",
          "传统仿真基准相机固定、背景不变，模型靠死记像素位置就能刷到 95% 以上；而真机评测又常缺统一复位标准，不同硬件的分数没法直接比。"
        ],
        [
          "核心机制",
          "LIBERO-Plus 保持原接口不变，直接施加视角、布局、光照等扰动测真泛化；RoboDojo 在 Isaac Sim 按五大维度设 42 项任务（共 2,100 回合），并配 18 项分硬件严格复位的双臂真机评测。"
        ],
        [
          "关键实证",
          "LIBERO-Plus 中，原版约 95% 的模型仅微调视角或手臂初态就暴跌至 30% 以下；RoboDojo 覆盖 ARX X5、Piper、Piper X 三平台各 6 项真机任务（每项 10 次），并同步报告阶段分与整项成功率。"
        ],
        [
          "边界与未解问题",
          "RoboDojo 三款双臂各自测的任务不同，比较策略必须锁死同一本体和任务，不能直接拿三组均分给硬件排座次；叠碗任务中阶段分上涨也不等于整项成功率破零。"
        ]
      ],
      "compare": {
        "title": "LIBERO-Plus 与 RoboDojo 评测重构对照",
        "columns": [
          "基准名称",
          "核心痛点",
          "怎么考",
          "关键发现 / 规则"
        ],
        "rows": [
          [
            "LIBERO-Plus (2025.10)",
            "原版 LIBERO 刷到 95%+，分不清是不是靠固定机位走捷径",
            "保留原接口，系统扰动视角、物体布局、光照与手臂初态",
            "原版 ~95% 的模型改视角或初态后跌破 30%"
          ],
          [
            "RoboDojo (2026)",
            "仿真维度混杂、真机复位随意，难定位失败原因",
            "42 项分层仿真（2,100 回合）+ 3 款双臂共 18 项标准复位真机",
            "拆分泛化/记忆/精细/长程/开放，并同步报阶段分与整项成功率"
          ]
        ]
      }
    },
    {
      "id": "annal-dreamgen",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "DreamGen 从生成视频估计机器人动作",
      "lead": "用物理仿真器搭一个新厨房要花大量美术和建模人力，能不能直接让视频生成大模型“脑补”出机器人操作录像来训策略？2025 年 5 月 NVIDIA 提出的 DreamGen 跑通了“视频模型生成操作录像 → 逆动力学反推动作 → 训出真机策略”的流水线，让机器人学会了真机从未遥操过的新任务。",
      "sections": [
        [
          "视频只有像素没有关节角，怎么变成训练数据？",
          "与物理仿真器自带精确关节指令不同，视频大模型吐出来的只是一帧帧画面。",
          [
            {
              "type": "video",
              "src": "https://research.nvidia.com/labs/gear/videos/dreams_four_steps/method_preview.mp4",
              "caption": "DreamGen 作者的方法演示。先适配视频模型，再生成操作片段、补动作、训练策略；片中的生成视频处于数据制作阶段。",
              "source": "https://research.nvidia.com/labs/gear/dreamgen/",
              "poster": "assets/world-models/dg-poster.webp"
            }
          ],
          [
            [
              "生成录像 + 逆动力学反推",
              "先用少量机器人视频微调视频模型，让它根据初始照片和指令画出“打开笔记本”等操作录像；再靠逆动力学模型盯着前后两帧像素变化，把每步机器人动作反推出来凑成训练集。"
            ]
          ]
        ],
        [
          "画面里掀开了，真机就能掀开吗？像素与物理的落差",
          "生成视频看起来再逼真，到了硬碰硬的物理接触依然容易穿帮。",
          [
            {
              "src": "assets/yearbook-media/dreamgen-dn-7.webp",
              "caption": "DreamGen 图 5。作者将真机测试物品和逐项结果并列，红框标出比较范围。",
              "source": "https://arxiv.org/html/2505.12705v1",
              "type": "img"
            }
          ],
          [
            [
              "接触瞬间最易露馅",
              "视频里夹爪碰一下屏幕就自动弹开，真机却必须精准卡住边缘并施力克服铰链阻尼；最终合成数据管不管用，只能靠训出来的真机完成率说了算。"
            ]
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
      },
      "tracks": [
        "world-models",
        "data-scaling"
      ],
      "brief": [
        [
          "前序局限",
          "传统物理仿真建模太慢、资产有限；而互联网视频生成大模型虽然懂各种日常场景，但只输出像素画面、没有机器人关节动作标签。"
        ],
        [
          "核心机制",
          "先用少量机器人录像微调视频扩散模型，让它看图按指令生成新任务操作视频；再用独立的逆动力学模型（或潜动作模型）从相邻帧像素变化反推出每步动作，拼成合成训练集。"
        ],
        [
          "关键实证",
          "首次端到端跑通“纯视频生成造数据 → 反推动作 → 真机部署”，让机器人完成真机从未遥操过的“掀开笔记本电脑”等新任务。"
        ],
        [
          "边界与未解问题",
          "视频模型常在接触瞬间露馅（比如画面里轻轻一碰屏幕就顺滑弹开，现实中却需精准卡边并克服铰链阻尼），合成数据质量受限于物理常识与动作对齐精度。"
        ]
      ]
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
      "lead": "真机采数据慢、标坐标贵，能不能完全在电脑里合成图像训模型，直接零样本上真机？2017 年 3 月的两项奠基工作打开了 Sim2Real 大门：OpenAI 用“域随机化”靠胡乱贴图跑通真机视觉定位，UC Berkeley 的 Dex-Net 2.0 则用合成深度图加力学公式训出通用抓取评分器。",
      "sections": [
        [
          "域随机化：把仿真画得“花里胡哨”，为什么反而更像现实？",
          "追求照片级逼真总会漏掉细节，Tobin 等人反其道而行之，干脆把仿真画面彻底打乱。",
          [
            {
              "type": "img",
              "src": "assets/yearbook-media/synthetic-grasp-examples.webp",
              "source": "https://arxiv.org/html/1703.06907v1",
              "caption": "同一组几何物体在不同纹理和光照下的渲染样本。相邻画面的外观变化由模拟器生成。"
            }
          ],
          [
            [
              "只认几何、忽略皮肤",
              "剧烈随机化颜色、纹理、灯光和机位，让真实世界在神经网络眼里只是“无数种随机风格里的普通一种”，首次零微调跑通真机视觉定位（暂未考接触抓取）。"
            ]
          ]
        ],
        [
          "Dex-Net 2.0：用物理公式批量标抓点，直接上真机抓",
          "UC Berkeley 更进一步，把合成数据直接推进到实体夹爪抓取。",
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
          ],
          [
            [
              "合成深度图 + GQ-CNN",
              "从大量 3D 物体模型渲染深度图，用解析接触力学给海量候选抓点打质量分，训出 GQ-CNN 抓取评分器，把视觉、定位和接触打滑一起放进了真机验收。"
            ]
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
      },
      "tracks": [
        "sim-deploy",
        "data-scaling"
      ],
      "brief": [
        [
          "前序局限",
          "早期 Sim2Real 拼命把仿真渲染得像照片，但一点材质或光照差就能让视觉模型上真机失效；而靠真机穷举标抓点成本极高。"
        ],
        [
          "核心机制",
          "域随机化在仿真里剧烈打乱纹理、颜色、打光和机位，逼模型忽略表面干扰只抓几何本质；Dex-Net 2.0 用海量 3D 模型生成合成深度图并用解析接触力学给抓点打分，训练抓取质量网络 GQ-CNN。"
        ],
        [
          "关键实证",
          "域随机化首次不经真机微调就在真实相机上完成物体定位；Dex-Net 2.0 在实体平行夹爪上直接跑通高分抓取验收。"
        ],
        [
          "边界与未解问题",
          "2017 年域随机化只验证了纯视觉定位，尚未涉及接触动力学；Dex-Net 2.0 面向开环顶视平行夹爪抓取，未覆盖闭环重抓与复杂灵巧手操作。"
        ]
      ],
      "compare": {
        "title": "2017 年 Sim2Real 两大奠基路线对照",
        "columns": [
          "代表工作",
          "合成什么数据",
          "怎么跨过虚实鸿沟",
          "真机验证到哪一步"
        ],
        "rows": [
          [
            "域随机化 (OpenAI, 2017.03)",
            "剧烈随机纹理/颜色/光照的合成 RGB 图",
            "把现实当成“又一种随机皮肤”，逼网络只认几何",
            "零样本真机视觉定位（尚未考夹爪接触）"
          ],
          [
            "Dex-Net 2.0 (UC Berkeley, 2017.03)",
            "海量 3D 物体合成深度图 + 力学抓取质量分",
            "用深度图避开色彩纹理差，用解析力学标高分抓点",
            "实体平行夹爪闭环外抓取验收（含接触滑移）"
          ]
        ]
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
      "type": "里程碑",
      "title": "Shadow 手的在手旋转与动力学随机化",
      "lead": "让 24 个自由度的五指灵巧手在掌心翻方块、甚至单手拧魔方，手指每毫秒都在换支撑点，靠人写控制代码几乎不可能。2018–2019 年，OpenAI 在仿真里用大规模强化学习配合“自动域随机化”，零真机试错训练，直接把策略搬到了真实的 Shadow 灵巧手上。",
      "sections": [
        [
          "2018 年转方块：把仿真故意“弄乱”，逼出真机适应力",
          "五指在掌心翻方块时，必须不断松开几根手指换位，同时靠其余手指托稳重心——一点摩擦误差就会让方块滑落。",
          [
            {
              "src": "assets/yearbook-media/dexterity-35-6.webp",
              "caption": "2018 年论文图 4：训练阶段对同一仿真手施加大幅度材质、光照、背景及视角随机化以支撑视觉姿态估计迁移。",
              "source": "https://arxiv.org/html/1808.00177v1",
              "type": "img"
            },
            {
              "src": "https://www.youtube-nocookie.com/embed/jwSbzNHGflM",
              "caption": "OpenAI Dactyl 官方演示：仅在仿真中用域随机化训练的策略，零样本迁移到真机 Shadow 灵巧手上连续翻转方块。",
              "source": "https://www.youtube.com/watch?v=jwSbzNHGflM",
              "type": "embed"
            }
          ],
          [
            [
              "随机改物理参数",
              "训练时把摩擦、质量、阻尼、延迟和画面光照大范围随机打乱，并配上带记忆的循环网络（LSTM），让策略部署时能根据前几帧反应自动适应真机手感。"
            ],
            [
              "自发学会人类手法",
              "没写任何手指规则，策略自己练出了滑动、拨转和掌心托举等灵巧动作。"
            ]
          ]
        ],
        [
          "2019 年单手解魔方：难度随能力自动升级（ADR）",
          "相比刚体方块，单手拧魔方既要拧动单层，又要稳住其余各层不卡死、不脱手，对鲁棒性要求高出一个量级。",
          [
            {
              "src": "assets/yearbook-media/dexterity-35-5.webp",
              "caption": "2018 年方块实验的外部多目观测装置；次年的魔方任务在此基础上进一步引入单层扭转与多面约束。",
              "source": "https://arxiv.org/html/1808.00177v1",
              "type": "img"
            }
          ],
          [
            [
              "自动域随机化（ADR）",
              "不再靠人手动调参数范围——只要策略在当前难度达标，系统就自动加大物理和视觉干扰，像自动升难度的课程一样逼出更强鲁棒性。"
            ],
            [
              "抗干扰涌现与现实局限",
              "训出来的手甚至戴上橡胶手套或绑住手指也能继续拧，但完整解完魔方仍高度依赖打乱步数和硬件标定。"
            ]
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
      },
      "tracks": [
        "sim-deploy",
        "rl-rsi"
      ],
      "brief": [
        [
          "前序局限",
          "五指转物体需要高频交替松手与扶稳，接触点极其复杂，既写不出解析公式，也没法在真机上试错几十万次（手会先磨坏）。"
        ],
        [
          "核心机制",
          "在数千台机器的并行仿真里训循环神经网络策略：2018 年靠大范围随机改摩擦、重量和画面让策略练出抗造能力；2019 年升级为自动域随机化（ADR），策略一学会，系统就自动把物理扰动调得更难。"
        ],
        [
          "关键实证",
          "零真机训练直接迁移上机：2018 年完成带字母方块的连续翻面，2019 年实现单手连续拧动并还原真实魔方。"
        ],
        [
          "边界与未解问题",
          "全程靠外部多台相机看方块姿态，没有指尖触觉；魔方能否完整还原，仍很受初始打乱步数和机械手肌腱磨损影响。"
        ]
      ]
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
      "lead": "机器人学会一批桌面任务后，再学新任务能不能举一反三、同时不忘旧技能？2023 年发布的 LIBERO 用一套固定 Franka 仿真平台拆出空间、物体、目标和长程四个套件，成为此后两年几乎所有 VLA 论文（OpenVLA、π₀、SimpleVLA-RL 等）必跑的通用基准。",
      "sections": [
        [
          "四个套件各考什么？看清留出边界分数才可比",
          "LIBERO 把机器人迁移能力精准切成了四块，避免把不同维度的难度混成一锅粥。",
          [
            {
              "type": "video",
              "src": "https://robo-harness.github.io/k1/assets/videos/libero-bowl.mp4?v=annotated",
              "caption": "Spatial · 找到盘子与小烤碗之间的黑碗，把它放到盘上。K1 团队的仿真录像。",
              "source": "https://robo-harness.github.io/k1/",
              "poster": "assets/simulation-media/lib-bowl.webp"
            }
          ],
          [
            [
              "引用均分前的核对清单",
              "因为 Spatial、Object、Goal 和 LIBERO-Long 的难度差异很大，对比不同论文的 LIBERO 平均分时，必须确认各自用了哪些套件预训练、哪些任务严格留作测试。"
            ]
          ]
        ],
        [
          "为什么论文分数卷到 99%，真机依然难落地？",
          "原版 LIBERO 的高饱和度本身也给行业上了一课。",
          [
            {
              "src": "https://robo-harness.github.io/k1/assets/videos/libero-drawer.mp4?v=annotated",
              "caption": "K1 在 Goal 任务中打开中间抽屉。成功判据读取抽屉的最终状态。",
              "source": "https://robo-harness.github.io/k1/",
              "type": "video",
              "poster": "assets/simulation-media/lib-drawer.webp"
            }
          ],
          [
            [
              "固定机位与理想接触的局限",
              "原版相机视角固定、没有真实滑移摩擦、初态变化有限，且直接读取仿真内部精确坐标判成败，大模型很快能靠表层捷径刷到 95%–99%——这正是后来 LIBERO-Plus 引入视角与光照扰动的直接原因。"
            ]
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
      },
      "tracks": [
        "sim-deploy"
      ],
      "brief": [
        [
          "前序局限",
          "此前缺少把“空间变化”“换新物体”“换任务目标”和“长程组合”拆开独立评测的标准化操作基准。"
        ],
        [
          "核心机制",
          "在同一套单臂仿真平台上分设四个子套件（Spatial、Object、Goal、LIBERO-Long），默认每任务 50 条示范、测试 20 回合，靠仿真器内部精确状态谓词判成败。"
        ],
        [
          "关键实证",
          "成为 2024–2025 年 VLA 论文通用试金石；但到 2025 年主流大模型在原版四套件上普遍刷到 95%–99%，榜单趋于饱和。"
        ],
        [
          "边界与未解问题",
          "各套件难度悬殊，引用均分必须核对预训练与留出范围；且原版相机机位固定、无真实接触打滑，高分容易靠像素捷径刷出来（直接催生了扰动版 LIBERO-Plus）。"
        ]
      ],
      "compare": {
        "title": "LIBERO 四个核心测试套件分工",
        "columns": [
          "子套件",
          "固定什么",
          "变化什么",
          "重点考察能力"
        ],
        "rows": [
          [
            "LIBERO-Spatial",
            "物体种类与任务",
            "物体空间摆放关系",
            "空间位置泛化"
          ],
          [
            "LIBERO-Object",
            "动作技能与布局",
            "操作目标物体",
            "跨物体外观与形状泛化"
          ],
          [
            "LIBERO-Goal",
            "桌面物体与布局",
            "语言目标指令",
            "指令理解与目标切换"
          ],
          [
            "LIBERO-100 / Long",
            "90 项预训练底座",
            "10 项多步长程任务",
            "长程规划与技能组合"
          ]
        ]
      }
    },
    {
      "id": "annal-supermimic",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "里程碑",
      "title": "SuperMimic 在学习的动力学模型内训练 G1",
      "lead": "教人形机器人做高动态全身翻滚，传统 PPO 要在物理模拟器里盲目试错上亿步。2026 年的 SuperMimic 换了一条捷径：先拿模拟器数据学一个“能求导的神经网络物理引擎”，训练时直接顺着 32 步预测把误差反向求导传回策略，只用约 1/64 的模型模拟步数就追平 PPO，还搬上了宇树 G1 户外翻滚。",
      "sections": [
        [
          "学一个“能求导的物理模型”，为什么能省掉海量试错？",
          "PPO 像蒙着眼试错猜方向，而可微动力学模型直接把梯度方向指给策略看。",
          [],
          [
            [
              "两阶段解耦：训时求导、用时扔掉",
              "先在 MuJoCo Warp 采数据训出可微动力学模型，训练策略时在里面连推 32 步直接反向传播误差；上宇树 G1 真机时完全不带动力学模型，只靠本体状态和参考动作直接出关节目标。"
            ]
          ]
        ],
        [
          "1/64 模拟步数加速比，省的是哪一段账？",
          "论文图 5 在同一个所学动力学模型里直接对比采样更新（PPO-WM）和沿轨迹求导更新。",
          [
            {
              "type": "img",
              "src": "assets/wm-supermimic-fig5.webp",
              "caption": "SuperMimic 首版图 5。左图横轴是并行环境数，纵轴是每秒步数；右图横轴是累计想象步数，纵轴是训练回报。",
              "source": "https://arxiv.org/pdf/2610.28480v1"
            }
          ],
          [
            [
              "看清分母范围",
              "追平 PPO-WM 最佳回报确实只花了约 1/64 的模型内模拟步数，但前期在 MuJoCo Warp 里采数据拟合这个神经网络物理引擎的成本必须单独记账。"
            ]
          ]
        ],
        [
          "搬到户外林地和海湾翻滚：原片证明了什么、没证明什么？",
          "户外草地和海湾碎石的足底摩擦与冲击和室内平地差很远。",
          [
            {
              "type": "video",
              "src": "https://supermimic.github.io/media/real/real_grove-roll-wide.mp4",
              "caption": "SuperMimic · G1 在林地上的真机翻滚。片中运行的是训练好的跟踪策略。",
              "source": "https://supermimic.github.io/",
              "poster": "assets/wm-g1.jpg"
            }
          ],
          [
            [
              "可行性演示 vs. 统计可靠性",
              "G1 在户外连续翻滚起身的原片直观展示了策略的真实抗扰能力，但论文未公开各地面的多次重复试验成功率，单段视频不能直接当户外可靠性统计。"
            ]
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
      },
      "tracks": [
        "world-models",
        "rl-rsi"
      ],
      "brief": [
        [
          "前序局限",
          "标准无模型 RL（PPO）把物理引擎当黑箱，不知道动作改一点结果怎么变，只能靠海量随机采样猜梯度，步数开销极大。"
        ],
        [
          "核心机制",
          "先在 MuJoCo Warp 采带噪轨迹拟合出 8 步可微神经网络动力学模型，再冻结该模型、让策略在里面展开 32 步直接沿轨迹反向求导更新；真机部署时彻底甩掉动力学模型，只跑轻量跟踪策略。"
        ],
        [
          "关键实证",
          "在所学动力学模型内达到 PPO 最佳训练回报时，沿轨迹求导仅用约 1/64 的模拟步数；并放出宇树 G1 在户外林地与海湾连续翻滚起身的真机原片。"
        ],
        [
          "边界与未解问题",
          "1/64 统计的是所学模型内的推演步数，前期采数据拟合动力学模型的开销需另算；户外翻滚原片验证了抗扰动可行性，但论文未披露各户外地面的多次重复成功率。"
        ]
      ]
    },
    {
      "id": "annal-ramp",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "GigaBrain-0.5M* 以未来状态和价值估计训练策略",
      "lead": "真机强化学习如果只等最后才给 0/1 打分，长程任务里模型根本不知道中间哪一步做对了。2026 年 2 月极佳视界的 GigaBrain-0.5M*（RAMP）引入世界模型，一边预测下一步画面、一边估计当前离完成还有多远，在同一骨干上把包装和做咖啡的真机成功率比 RECAP 基线拉高了约 30 个百分点。",
      "sections": [
        [
          "加上世界模型预测后，比同骨干 RECAP 多赢了 30 个百分点",
          "RAMP 把世界模型对“下一帧长啥样”和“离完成还有多远”的判断直接塞进策略更新回路。",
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
          ],
          [
            [
              "同骨干硬碰硬对照",
              "图 15 在同一套 GigaBrain-0.5 骨干上跑 RECAP 基线对照，完整 RAMP 在纸盒包装和浓缩咖啡两项真机任务上高出约 30 个百分点，验证了整套闭环的综合收益。"
            ]
          ]
        ],
        [
          "未来预测和人工救场，各自贡献了多少？",
          "真机跌入死胡同时，操作员会接管拉回正轨，这些纠错轨迹和世界模型信号一起进入下一轮训练。",
          [
            {
              "type": "img",
              "src": "assets/world-models/giga-ramp.webp",
              "caption": "GigaBrain-0.5M* 图 2。下排记录人工接管和轨迹再训练在 RAMP 中的位置。",
              "source": "https://arxiv.org/html/2602.12099v1"
            }
          ],
          [
            [
              "单变量消融留白",
              "由于训练信号和采样过程同时变了，要精确算清“只加未来图像预测”值几个百分点，仍需在锁死接管数据和采样预算的条件下做单独消融。"
            ]
          ]
        ],
        [
          "后续演进 · GigaBrain-0.7 的 System 3 实时接入",
          "同一团队在 0.7 版把未来视觉子目标和任务价值进一步接进了实时执行回路（System 3）。",
          [
            {
              "type": "video",
              "src": "https://gigaapp.tos-cn-beijing.volces.com/gigaapp/images/static/portal/assets-images/images/blog/blog_v0.7/08.mp4",
              "caption": "GigaBrain-0.7 精细操作对照（基础策略）：未接入未来视觉子目标与价值信号时的失败片段。",
              "source": "https://gigaai.cc/"
            },
            {
              "type": "video",
              "src": "https://gigaapp.tos-cn-beijing.volces.com/gigaapp/images/static/portal/assets-images/images/blog/blog_v0.7/09.mp4",
              "caption": "GigaBrain-0.7 精细操作对照（加入 System 3）：向动作策略提供子目标图像与任务价值后的执行。",
              "source": "https://gigaai.cc/"
            }
          ],
          [
            [
              "版本口径区分",
              "下方两段精细操作对照视频来自 0.7 版发布，可直观对比加入 System 3 前后的动作差别，但不要把它和 0.5M* 论文图 15 的数据混为一谈。"
            ]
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
      },
      "tracks": [
        "world-models",
        "rl-rsi"
      ],
      "brief": [
        [
          "前序局限",
          "纯靠终局成败打分的真机 RL 在长程任务里信用分配太慢，难以判断中间每一步动作到底有没有推进进度。"
        ],
        [
          "核心机制",
          "在自主试错和人工纠错之外，接入世界模型输出“未来视觉状态”和“任务进度价值”喂给动作策略指导迭代更新；后续 0.7 版更将其发展为实时执行的 System 3。"
        ],
        [
          "关键实证",
          "论文图 15 在同一 GigaBrain-0.5 骨干上复现 RECAP 对照，完整 RAMP 流程在纸盒包装和浓缩咖啡真机任务上高出约 30 个百分点。"
        ],
        [
          "边界与未解问题",
          "完整流程同时改了世界模型信号和人工接管采样，单独剥离“预测未来图像”的净收益仍需单变量消融；且 0.7 版实机录像与 0.5M* 论文分属不同版本口径。"
        ]
      ]
    },
    {
      "id": "annal-trex",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "T-Rex 在动作段执行中引入指尖反馈",
      "lead": "灵巧手翻书页时，指腹一压上纸面就把相机挡得严严实实；而普通 VLA 一次吐 16 步动作块，中途发现纸没搓起来也改不了。2026 年 6 月的 T-Rex 让策略在播完动作块前，每 4 步读一次指尖形变和六轴力实时微调剩下动作，把 6 项真机精细任务从纯视觉的 42 分提到了 65 分。",
      "sections": [
        [
          "动作块播到一半发现纸没翘起：每 4 步用指尖力实时纠偏",
          "翻页时腕部相机被手指完全遮挡，看不出纸有没有被搓起，必须靠手感中途改动作。",
          [],
          [
            [
              "段内异步改写剩余动作",
              "仍一次生成 16 步动作块保平滑，但在第 0、4、8、12 步读指尖形变与六轴力动态改写余下步骤——6 项真机任务完整版 65 分，关掉段内更新 60 分，去触觉跌到 42 分。"
            ]
          ]
        ],
        [
          "避坑实证：为什么把触觉力直接拼进 VLA 反而暴跌？",
          "很多人直觉以为把传感器读数直接拼进 π₀.₅ 状态输入就能变强，作者实测结果恰恰相反。",
          [
            {
              "src": "assets/research-media/nvidia/trex-architecture.webp",
              "caption": "T-Rex 的控制架构。动作段执行期间，指尖反馈仍可修正手部动作。",
              "source": "https://tactile-reactive-dexterous.github.io/",
              "type": "img"
            }
          ],
          [
            [
              "高低频失配会毁掉视觉先验",
              "把十指六轴力直接拼进 π₀.₅ 输入后，12 项任务平均阶段分从 17 暴跌到 6——高频力信号与低频视觉表征失配干扰了预训练权重，证明 T-Rex 的解耦异步修正设计才是关键。"
            ]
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
      "cover": {
        "src": "https://tactile-reactive-dexterous.github.io/figures/teaser_full.mp4",
        "type": "video",
        "caption": "T-Rex 真机演示，平台为 Dexmate Vega-1 与 Sharpa Wave 灵巧手。翻页任务依次记录指尖接触纸面、搓起纸边与翻过单页。",
        "source": "discussion-tactile.html#tactile-trex",
        "poster": "assets/research-media/nvidia/trex-flip-page.webp"
      },
      "tracks": [
        "tactile"
      ],
      "brief": [
        [
          "前序局限",
          "精细接触时手指会挡住相机，且长动作块执行中途无法响应触觉变化；而如果粗暴把十指六轴力直接拼进 VLA 输入，高频力信号反而会把预训练视觉权重训崩。"
        ],
        [
          "核心机制",
          "保持 16 步动作块连贯性，但在第 0、4、8、12 步异步读取最新指尖形变与六轴力读数，通过解耦的段内修正模块实时改写尚未执行的剩余动作。"
        ],
        [
          "关键实证",
          "6 项真机精细接触任务（各测 16 次）百分制阶段分：完整系统 65 分，关闭段内异步更新降至 60 分，去掉触觉跌至 42 分；直接把力拼进 π₀.₅ 输入反使 12 项任务从 17 分暴跌至 6 分。"
        ],
        [
          "边界与未解问题",
          "证明了高频触觉必须与低频视觉先验解耦接入；但异步段内修正仍依赖高精度多维指尖力传感器与标定维护。"
        ]
      ]
    },
    {
      "id": "annal-rdt2",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "里程碑",
      "title": "RDT2 用手持示范部署两款协作臂",
      "lead": "如果用人手拿着便宜的 UMI 夹爪到处采数据，能不能训出一套不微调就直接上不同真机机械臂的零样本策略？2026 年 2 月 RDT2 用近百套 UMI 在百余个家庭与办公场景采了超 1 万小时数据，靠“只输出夹爪笛卡尔位姿和开度”，把同一模型零样本部署到了 UR5e 和 Franka Research 3 两款协作臂上。",
      "sections": [
        [
          "一万小时手持 UMI 数据，怎么零样本跨过两款机械臂？",
          "把本体差异下放给底层控制器，是 RDT2 实现跨协作臂零样本部署的关键。",
          [
            {
              "type": "img",
              "src": "assets/rdt2-umi.webp",
              "caption": "采集端 · 人手动开合夹爪。",
              "source": "https://arxiv.org/html/2602.03310v1"
            }
          ],
          [
            [
              "只输出末端位姿，底层各自跟踪",
              "模型只管预测夹爪相对笛卡尔位姿与开合度，UR5e 用位姿伺服跟踪、Franka Research 3 用笛卡尔阻抗跟踪；读论文时注意区分纯手持零样本版与混入真机数据的后训练版。"
            ]
          ]
        ],
        [
          "软件接口统一了，硬件上还有哪些绕不开的门槛？",
          "人手能轻松做出来的动作，机械臂不一定拐得过来。",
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
          ],
          [
            [
              "标定 + 奇异点两道坎",
              "部署前两款臂都必须精准标定 TCP 和腕部相机外参；同时人手腕翻转极其自由，如果示范路径贴近桌边或大角度扭转，机械臂极易触发关节限位或奇异点。"
            ]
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
      },
      "tracks": [
        "data-scaling"
      ],
      "brief": [
        [
          "前序局限",
          "真机遥操太贵且搬不出实验室；不同品牌机械臂运动学结构差异大，以往换一款机械臂就得重采数据重训。"
        ],
        [
          "核心机制",
          "用近百套便携 UMI 在百余真实场景采逾 1 万小时腕部数据；模型只预测夹爪相对笛卡尔位姿与开合度，把运动学差异交给 UR5e 位姿伺服和 Franka 阻抗控制器各自消化。"
        ],
        [
          "关键实证",
          "跑通同一基础模型零样本部署到 UR5e 和 Franka Research 3 两款不同协作臂（论文另列混入真机数据的微调版，两者成绩需分开读取）。"
        ],
        [
          "边界与未解问题",
          "统一软件末端接口不等于“随便换臂即插即用”：上机前仍需精准标定工具中心点（TCP）与腕部相机外参，且人手极其灵活的翻转路径常会撞上机械臂关节限位或奇异点。"
        ]
      ]
    },
    {
      "id": "annal-hand-data",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "小米 Robotics-1 的手持示范与真机数据",
      "lead": "2025–2026 年，各家竞相把操作数据推到“十万小时”量级，但水分和口径差异很大。小米 Robotics-1 明确把两本账拆开披露：超过 10 万小时便携 UMI 手持示范 + 超过 7,200 小时自采真机数据，直观展现了当前主流的“手持扩规模 + 真机保对齐”混合范式。",
      "sections": [
        [
          "百万样本、十万小时手持、七千小时真机：三本账怎么对？",
          "横向比较各家数据壁垒时，必须先统一计量单位和采集载体。",
          [
            {
              "type": "img",
              "src": "assets/xm-umi-fig3.webp",
              "caption": "Xiaomi-Robotics-1，图 3。",
              "source": "https://arxiv.org/html/2607.15330v1#S2.F3"
            }
          ],
          [
            [
              "三个完全不同的口径",
              "早期智元报“百万级真机样本”（轨迹条数），小米 Robotics-1 拆开报“10 万+ 小时手持 + 7,200+ 小时真机”（混合预训练时长），下游适配另算现场采集时长——三者绝不能混为一谈。"
            ]
          ]
        ],
        [
          "十万小时手持数据，能省掉目标机现场采数据吗？",
          "手持采集把跨场景成本压低了一个量级，但并非万能替代。",
          [
            {
              "src": "https://robotics.xiaomi.com/robot-static-resource/xiaomi-robotics-1/pack_phone_1x.mp4",
              "caption": "小米团队发布的原速手机装盒录像。双臂需要将手机与包装盒对齐，并在放下时保持盒体稳定。",
              "source": "https://robotics.xiaomi.com/",
              "type": "video",
              "poster": "assets/yearbook-media/hand-data-vid-19.webp"
            }
          ],
          [
            [
              "怎么科学算它的净价值",
              "在双臂装手机盒等接触敏感工序里，夹爪标定偏差与控制延迟依然存在；要衡量十万小时手持数据的真实回报，必须在同一任务上锁死真机微调时长，单独看预训练带来的提分。"
            ]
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
      },
      "tracks": [
        "data-scaling"
      ],
      "brief": [
        [
          "前序局限",
          "行业对外常只报一个笼统的“百万样本”或“十万小时”，不拆清多少是低成本手持采集、多少是真机遥操，导致横向对比极易失真。"
        ],
        [
          "核心机制",
          "采用双轨混合采集：用便携 UMI 手持夹爪低成本铺开百场景视觉与抓取先验，再用自采真机数据对齐机械臂真实动力学与接触控制。"
        ],
        [
          "关键实证",
          "小米 Robotics-1 明确拆分披露逾 10 万小时 UMI 手持示范与逾 7,200 小时真机数据，并在下游少量示范适配实验里另算目标任务的现场真机时长。"
        ],
        [
          "边界与未解问题",
          "手持夹爪能低成本补视觉泛化，但落到双臂装手机盒这类接触敏感工序时仍受标定和延迟制约；十万小时手持数据到底值多少净增量，必须在固定真机微调预算下单独消融。"
        ]
      ]
    },
    {
      "id": "annal-rlt",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "RL Token 在插接的关键阶段优化动作",
      "lead": "插网线、拧螺钉这类任务，通用 VLA 其实已经能做成功，但往往动作慢吞吞、在接触前反复犹豫。2026 年 4 月 Physical Intelligence 提出 RL Token：冻住十亿级 VLA 不动，把它的理解压缩成一个紧凑向量，外挂一个轻量在线 RL 快头专攻插接那几秒，直接把关键阶段速度提快了约三倍。",
      "sections": [
        [
          "为什么只切“接触关键阶段”来计时提速？",
          "伸手靠近和最后对孔插紧的难度天差地别，前作 RECAP 算整件每小时吞吐，RL Token 则精准切出最拖时间的插接片段。",
          [
            {
              "src": "assets/rl/recap.webp",
              "caption": "对照基准（前作 RECAP 图 9）：按整项任务计每小时合格件数；下文 RL Token 的网线插接则将计时收窄至接触关键阶段。",
              "source": "https://arxiv.org/html/2511.14759v1",
              "type": "img"
            }
          ],
          [
            [
              "核心收益是提速 3×，而非拉高成功率",
              "插网线中基础 VLA 本就几乎全能插进，RL Token 专门治它的“慢和犹豫”，把关键段速度拉快约三倍；注意文中 5 分钟有效数据已扣除复位，现场实际耗时约 40 分钟。"
            ]
          ]
        ],
        [
          "冻结大 VLA + 外挂快头：省了什么、又卡在哪？",
          "不动大模型权重，只训极小的外挂 actor/critic，兼顾安全和高频响应。",
          [
            {
              "type": "video",
              "src": "https://website.pi-asset.com/rlt/eth_comparison_compressed.mp4",
              "caption": "RL Token 作者的网线插接对照。基础策略已经能完成插接，图 5 的成功率变化很小，关键阶段的速度约为原来的三倍。",
              "source": "https://www.pi.website/research/rlt",
              "poster": "assets/yearbook-media/rlt-cable.webp"
            }
          ],
          [
            [
              "零遗忘的代价",
              "既省掉重训大模型的算力、又杜绝能力遗忘，还能高频响应接触变化；但短板在于依赖人工界定何时切入关键阶段，且前序抓取失误仍会拖累整单成功率。"
            ]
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
      },
      "tracks": [
        "rl-rsi"
      ],
      "brief": [
        [
          "前序局限",
          "通用 VLA 推理慢且在精细接触前容易犹豫；但如果为了提速去在线微调整张十亿级大模型，不仅算力吃不消，还极易把原本的通用能力训忘。"
        ],
        [
          "核心机制",
          "完全冻结大 VLA 权重，将其高层视觉语言表征压缩为一个紧凑向量（RL Token），外挂一个读取该向量、本体状态与参考动作的小型 actor/critic 快头，专门针对接触前后关键片段做在线 RL。"
        ],
        [
          "关键实证",
          "在基础 VLA 本就几乎都能插进的插网线任务上，仅用 5 分钟有效机器人交互数据（扣除复位，对应约 40 分钟现场操作），把插接关键阶段速度提高到原来的约 3 倍。"
        ],
        [
          "边界与未解问题",
          "系统依赖人工切换关键阶段与终局打分，且先前抓取或抬升阶段的失误仍会拉低完整流程的最终成功率；5 分钟纯数据背后对应约 40 分钟的现场复位时间。"
        ]
      ]
    },
    {
      "id": "annal-hil-serl",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "里程碑",
      "title": "HIL-SERL 在精密装配中采集接管轨迹",
      "lead": "真机强化学习以前动辄要试几十万次，根本进不了精密装配车间。2024 年的 HIL-SERL 给出一套极实用的“人机协同在线 RL”方案：先给 20 条示范打底，试错时机器人快出错就由人立刻接管拉回正轨，仅用 1.5 小时真机训练，就把插主板内存条的成功率从模仿学习的 29% 拉到了 100%。",
      "sections": [
        [
          "20 条示范 + 人工救场，怎么 1.5 小时学会毫米级插主板？",
          "把人放进探索回路，直接省掉了最危险、最浪费时间的盲目试错阶段。",
          [
            {
              "src": "https://hil-serl.github.io/static/videos/teasers/motherboard.mp4",
              "caption": "主板装配的真机录像。对准插槽、建立接触和插到底是三个可以分辨的阶段。",
              "source": "https://hil-serl.github.io/",
              "type": "video",
              "poster": "assets/yearbook-media/hil-serl-vid-7.webp"
            }
          ],
          [
            [
              "视觉 + 力反馈闭环",
              "策略同时读取双腕画面、末端运动和接触力反馈，从 20 条人工示范起步，快速跨过冷启动。"
            ],
            [
              "接管即教材",
              "一旦机器人偏位快要卡死，操作员立刻接管把它纠正回正轨，接管数据和自主数据一起喂给强化学习更新，双腕分类器自动判成功、脚本负责复位。"
            ],
            [
              "别漏算前期工程账",
              "1.5 小时是纯上机训练时间，搭专用夹具、给每个任务单独训视觉裁判以及专人值守的成本仍需另算。"
            ]
          ]
        ],
        [
          "避坑提醒：为什么训练曲线上的成功率不能直接当成绩？",
          "论文曲线按最近 20 个回合平滑画出了成功率、耗时和人工接管率。",
          [
            {
              "type": "img",
              "src": "assets/rl/hil.svg",
              "caption": "HIL-SERL 图 4。成功率、周期和接管率按最近 20 个训练回合平滑。训练过程中，人工接管可能使该回合成功，最终自主成绩另见表 1。",
              "source": "https://arxiv.org/html/2410.21845v1"
            }
          ],
          [
            [
              "把“人救的”和“自己做的”拆开",
              "在线训练时，操作员中途救回来的回合也会算成功，所以曲线上涨混杂了人的功劳。真本事必须看彻底去掉人工接管后的独立盲测——表 1 中 100 次随机初态测试做到了 100%。"
            ]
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
      },
      "tracks": [
        "rl-rsi"
      ],
      "brief": [
        [
          "前序局限",
          "精密插接公差只有毫米级，纯靠机器人盲目探索极易卡死或撞坏主板；而纯模仿学习只给 20 条示范成功率只有 29%。"
        ],
        [
          "核心机制",
          "策略同时看双腕相机、末端位姿和力反馈，从 20 条示范起步做样本高效在线 RL；试错时人随时接管救场，接管片段与自主片段一起进经验池更新，配合视觉分类器自动判成败、脚本自动复位。"
        ],
        [
          "关键实证",
          "仅 1.5 小时真机在线训练，主板内存条插接在去掉人工接管后的 100 次随机初态独立测试中达 100%（纯行为克隆 29%），单次耗时从 8.3 秒压到 4.8 秒。"
        ],
        [
          "边界与未解问题",
          "1.5 小时只算了机器人跑和复位的时间，没算前期搭工装、逐任务训成功分类器和专人紧盯接管的隐性成本；读训练曲线时还必须把“人救回来的成功”和“完全自主成功”分开看。"
        ]
      ]
    },
    {
      "id": "annal-mtopt",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "MT-Opt 对真机轨迹做跨任务重标注",
      "lead": "真机采一次数据太贵，能不能把机器人为了 A 任务录下的轨迹（甚至失败轨迹），重新贴个标签拿去训 B 任务？2021 年 Google 的 MT-Opt 把 QT-Opt 扩展到 12 项任务，证明了跨任务重标注能大幅提分，但也划出一条红线：如果不分技能相容性胡乱全量共享，成功率反而会腰斩。",
      "sections": [
        [
          "一条抓胡萝卜的录像，同时喂给多项任务能涨多少分？",
          "机器人成功抓起一根胡萝卜，这条轨迹既满足“抓胡萝卜”，也天然满足“抓任意物体”。",
          [
            {
              "src": "assets/yearbook-media/mtopt-49-3.webp",
              "caption": "MT-Opt 图 2。不同任务的成功判定器为同一段经验赋予不同标签，学习器再从共享数据中采样。",
              "source": "https://arxiv.org/html/2104.08212v1",
              "type": "img"
            }
          ],
          [
            [
              "跨任务重标注显著提分",
              "MT-Opt 给 12 项技能配齐成功检测器，把历史离线轨迹按相容性重新贴标签并平衡采样：相同离线数据上，抓取从 82% 涨到 89%，放置从 63% 猛涨到 85%。"
            ]
          ]
        ],
        [
          "表 2 硬红线：为什么“胡乱全量共享”反而腰斩？",
          "并不是把所有历史数据无脑混给所有任务就能躺赢。",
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
          ],
          [
            [
              "35% vs. 58% 的残酷对照",
              "在相同重平衡采样下，把所有轨迹无差别共享给全部 12 项任务平均成功率跌到 35%；严格限定只在技能相容的任务簇内共享后立刻跳升至 58%——证明盲目跨任务重标注会引入大量负监督。"
            ]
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
      },
      "tracks": [
        "rl-rsi"
      ],
      "brief": [
        [
          "前序局限",
          "单任务真机强化学习（如 QT-Opt）每加一个新任务就得重新采集数十万次真机试错，数据复用率极低。"
        ],
        [
          "核心机制",
          "为 12 项视觉操作技能分别配自动成功检测器，按技能相容性对历史离线轨迹做跨任务奖励重标注，并平衡各任务采样比例做多任务联合训练。"
        ],
        [
          "关键实证",
          "相同离线数据下，抓取从单任务 82% 升至 89%，放置从 63% 升至 85%；表 2 消融显示，无差别全量共享平均仅 35%，限定在技能相容簇内共享立刻跃升至 58%。"
        ],
        [
          "边界与未解问题",
          "共享同一组相机画面不等于能互相提供正向监督——像“抓取”和“用布盖物体”这种终态判据迥异的任务，硬塞在一起重标注反而会互相拖垮。"
        ]
      ]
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
      "lead": "早期通用模型大多只控单臂夹爪，但叠衣、倒水、洗杯都离不开双手配合。2024 年 10 月清华等团队推出十亿参数双臂扩散模型 RDT-1B：用一套 128 维统一动作槽位装下 46 个数据集、逾百万条异构机器人轨迹做预训练，再微调目标双臂，在未见杯子洗杯上把成功率从从零训的 0/8 提到了 4/8。",
      "sections": [
        [
          "百万条跨本体预训练，给目标双臂带来了多少净收益？",
          "继 Octo 和 OpenVLA 之后，RDT-1B 专门检验跨本体预训练对精细双臂操作到底管不管用。",
          [
            {
              "src": "assets/rdt-tasks.webp",
              "caption": "RDT-1B 图 5。七项真机任务按阶段验收，倒水时还要区分拿起容器与实际倒入。",
              "source": "https://arxiv.org/html/2410.07864v1",
              "type": "img"
            }
          ],
          [
            [
              "0/8 vs. 4/8 的未见物体对照",
              "同样用 6,000 余条目标双臂示范微调，遇到没见过的杯子时从零训练 0/8 全挂，而经多源预训练的 RDT-1B 做到 4/8，证明跨本体预训练确实能补足新物体泛化缺口。"
            ]
          ]
        ],
        [
          "128 维统一动作槽位：怎么把五花八门的机械臂塞进同一模型？",
          "不同硬件的自由度硬对齐容易丢物理信息。",
          [
            {
              "type": "img",
              "src": "assets/rdt-framework.webp",
              "caption": "图 3 · 单臂末端位姿、双臂关节和移动底盘动作都编码进 128 维表示，掩码标记每种硬件具备的维度。",
              "source": "https://arxiv.org/html/2410.07864v1"
            }
          ],
          [
            [
              "固定槽位 + 维度掩码",
              "把单臂位姿、双臂关节、底盘速度等物理量各自放进 128 维向量的固定槽位，训练时用掩码告诉模型当前机器有哪些维度——既保留物理语义，又实现跨本体共享参数。"
            ]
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
      },
      "tracks": [
        "data-scaling",
        "vla"
      ],
      "brief": [
        [
          "前序局限",
          "单臂末端位姿、双臂关节角和移动底盘自由度各不相同，跨本体预训练很难统一塞进同一个扩散模型里。"
        ],
        [
          "核心机制",
          "设计 128 维物理语义固定的统一动作空间，用掩码标出每种机器人实际拥有的维度，把 46 个数据集逾百万条轨迹装进 1B 扩散 Transformer 联合预训练，再在目标双臂上用 6,000 余条示范微调。"
        ],
        [
          "关键实证",
          "在目标双臂已有 6,000 余条示范的前提下，面对未见杯子的洗杯盲测，从零训练的策略 0/8 全败，经过百万轨迹预训练的 RDT-1B 做到 4/8。"
        ],
        [
          "边界与未解问题",
          "128 维统一表示解决了参数共享，但不等于零样本跨本体迁移——落到具体双臂和夹爪上仍需数千条目标机示范微调。"
        ]
      ]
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
      "lead": "Kiva 解决了“把货架搬到人面前”，但仓库里更费人工的一步是把成堆异形包裹逐件抓起来分拣。2022 年 Amazon 公开的 Robin 机械臂机群证明：在高度标准化的仓储分流场景里，视觉识别加定制真空吸盘已经跨过实验室，跑出了日均百万级包裹的常态化生产。",
      "sections": [
        [
          "从“搬货架（Kiva）”到“抓单个包裹（Robin）”",
          "Amazon 相隔十年的两代仓储系统，恰好勾勒出工业自动化从“场内搬运”切入“单件操作”的演进路线。",
          [
            {
              "src": "assets/yearbook-media/robin-51-56.webp",
              "caption": "Robin 的感知测试画面。系统需要从重叠的包裹中识别单件物品，确定吸具可以落下的位置。",
              "source": "https://www.amazon.science/latest-news/robin-deals-with-a-world-where-things-are-changing-all-around-it",
              "type": "img"
            }
          ],
          [
            [
              "视觉 + 真空吸盘吃下高频单件",
              "Robin 用视觉算法在重叠包裹堆中定位平整可吸表面，吸盘抓起后完成扫码与投递，把原本纯靠人手的分流环节搬上了机械臂。"
            ]
          ]
        ],
        [
          "读懂“日分拣百万件”背后要核对的三笔账",
          "整支机群日处理过百万件证明了长期商业可用，但评估单工位经济学还得往下拆一层。",
          [
            {
              "src": "assets/yearbook-media/robin-51-59.webp",
              "caption": "Robin 在分拣线上方作业。机械臂的等待时间也受传送带供料和下游分流影响。",
              "source": "https://www.amazon.science/latest-news/robin-deals-with-a-world-where-things-are-changing-all-around-it",
              "type": "img"
            }
          ],
          [
            [
              "单机真实指标",
              "核心看三项：单台臂每小时实际有效件数、面对软塑料袋或异形件时的重抓率、以及真空吸盘实在吸不起来、必须转人工兜底的异常件占比。"
            ]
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
      },
      "tracks": [
        "sim-deploy"
      ],
      "brief": [
        [
          "前序局限",
          "Kiva 避开了单件抓握，所有拿取和分拣仍靠人工；面对传送带上杂乱重叠、大小材质各异的快递包裹，单件自动化分拣一直是仓储最后一块硬骨头。"
        ],
        [
          "核心机制",
          "在分拣线上方架设工业机械臂与定制真空吸盘，靠视觉算法从包裹堆里挑出好吸的单件，吸起后扫码识别去向，直接放到对应的移动分拣车上。"
        ],
        [
          "关键实证",
          "Amazon 披露 Robin 全球部署机群已实现日均分拣超过 100 万件包裹的常态化商业运行。"
        ],
        [
          "边界与未解问题",
          "“日百万件”是全球整支机群的总量，算单台机械臂真实回本周期时，仍要看单机每小时有效节拍、软包/异形件的重抓率，以及吸不起来的异常包裹转人工的比例。"
        ]
      ]
    },
    {
      "id": "annal-vla-2025",
      "anchor": "2504.16054",
      "period": "2025 年 1–4 月",
      "title": "FAST、Helix 与 π₀.₅：动作编码、快慢双系统与开放世界泛化",
      "lane": "a",
      "type": "里程碑",
      "tracks": [
        "vla"
      ],
      "members": [
        "2501.09747",
        "K33",
        "K40",
        "2504.16054",
        "2506.07339"
      ],
      "lead": "π₀ 跑通流匹配动作专家后，2025 年上半年 VLA 架构立刻沿三条线全面分化：FAST 研究怎么把高频动作压缩成词元让自回归模型也能预测；Figure Helix 和 Google Gemini Robotics 把“慢思考”和“快动手”拆成双系统；π₀.₅ 则靠多源数据与高层子任务拆解，把评测场搬进了陌生住宅。",
      "cover": {
        "src": "assets/company-films/pi.jpg",
        "caption": "Physical Intelligence 在 π₀ 之后陆续发布 FAST 动作编码、开源代码与面向未见住宅的 π₀.₅。",
        "source": "https://arxiv.org/abs/2504.16054v1",
        "type": "img"
      },
      "sections": [
        [
          "2025 年 1 月 · FAST：把高频连续动作“压缩打包”给自回归模型",
          "直接把 50 Hz 连续动作一帧帧离散化，词元序列会爆炸且动作发抖。",
          [
            {
              "type": "img",
              "src": "assets/yearbook-media/arch-fast.jpg",
              "caption": "FAST 论文图 2：利用离散余弦变换（DCT）压缩高频连续动作轨迹，对比逐维离散化在 2–20 Hz 控制频率下的性能衰减。",
              "source": "https://arxiv.org/html/2501.09747v1"
            }
          ],
          [
            [
              "频域压缩编码",
              "FAST 先把一整段高频动作块转到频域压缩再量化，让自回归视觉语言模型也能高效输出平滑高频动作，和流匹配形成了 VLA 动作头的两大主流方案。"
            ]
          ]
        ],
        [
          "2025 年 2–3 月 · Helix 与 Gemini Robotics：慢思考 + 快动手双系统",
          "与其逼一个大模型同时又想得深又动得快，不如把大脑和小脑拆开异步跑。",
          [
            {
              "type": "video",
              "src": "https://videos.ctfassets.net/qx5k8y1u9drj/2a4YQTPs9dnzYKWZQ6c2ni/78812ae00c3232d684e6e5e7ef748a36/VLA_Full_Quality_MASTER_21925A.mp4",
              "poster": "assets/demo-hel2.jpg",
              "caption": "Helix 真机演示：两台 Figure 02 共用同一套上肢策略协同整理桌面物品。",
              "source": "https://www.figure.ai/news/helix"
            }
          ],
          [
            [
              "快慢分层协同",
              "Figure 的 Helix 让低频 VLM 负责理解语义和目标，实时调节高频上肢动作策略，跑通了两台 Figure 02 共用同一策略协同收拾物品；同期 Google DeepMind 的 Gemini Robotics 与 Robotics-ER 也将空间推理与直接控制分开评测。"
            ]
          ]
        ],
        [
          "2025 年 4 月 · π₀.₅：先用语言拆子任务，走进陌生住宅",
          "在实验室学会“收拾厨房”，进了陌生人家依然需要先找台面、认出陌生杂物再一步步拆解。",
          [
            {
              "type": "img",
              "src": "assets/yearbook-media/arch-pi05.jpg",
              "caption": "π₀.₅ 论文图 3 模型总览：预训练阶段联合语言子任务、离散动作、开放词表描述与边界框多源监督；推理阶段先输出高层子任务再由 300M 动作专家生成连续动作。",
              "source": "https://arxiv.org/html/2504.16054v1"
            }
          ],
          [
            [
              "异构数据共训 + 分层推理",
              "π₀.₅ 把多本体操作示范和互联网图文、目标检测以及高层语言子任务混在一起训，推理时先说出当前该做的子步骤再驱动底层流匹配动作，并在 6 月进一步研究了实时流匹配执行以压低延迟与衔接卡顿。"
            ]
          ]
        ]
      ],
      "sources": [
        [
          "2025-01-16",
          "FAST · 高频机器人动作的频域压缩与离散化",
          "https://arxiv.org/abs/2501.09747v1"
        ],
        [
          "2025-02-20",
          "Figure Helix · 慢速语义模型调节高速动作策略",
          "https://www.figure.ai/news/helix"
        ],
        [
          "2025-03-12",
          "Google DeepMind · Gemini Robotics 与 Robotics-ER",
          "https://deepmind.google/blog/gemini-robotics-brings-ai-into-the-physical-world/"
        ],
        [
          "2025-04-22",
          "π₀.₅ · 多源共训与陌生住宅开放世界泛化",
          "https://arxiv.org/abs/2504.16054v1"
        ]
      ],
      "links": [
        [
          "companies/pi.html",
          "Physical Intelligence 企业专题"
        ],
        [
          "companies/fig.html",
          "Figure 企业专题"
        ],
        [
          "discussion-scaling.html",
          "从动作预测到陌生住宅的整项成功率"
        ],
        [
          "#read/annal-pi-zero",
          "2024 年 10 月 · π₀ 首次发布"
        ]
      ],
      "brief": [
        [
          "前序局限",
          "初代 π₀ 虽跑通了连续动作流匹配，但仍面临三大痛点：自回归路线处理高频动作序列太长、单一大模型难以兼顾深度推理与高频控制、以及跨进全新陌生住宅时泛化不足。"
        ],
        [
          "核心机制",
          "三条路线各自破局：① FAST 用频域压缩把高频动作块编成紧凑词元；② Helix / Gemini Robotics 用低频 VLM 负责理解与规划、高频小策略专管动作控制；③ π₀.₅ 把多机器人数据与网络图文、目标检测和语言子任务拆解一起共训。"
        ],
        [
          "关键实证",
          "FAST 让自回归模型首次能处理高频连续动作；Helix 实现两台 Figure 02 共用同一上肢策略协同整理杂物；π₀.₅ 在从未见过的真实住宅里完成完整移动厨房与卧室整理流程。"
        ],
        [
          "边界与未解问题",
          "压缩动作词元、快慢双系统分层和层次语义共训各有取舍——如何在不拖慢底层实时响应的前提下保持开放世界长程纠错，仍是后续 VLA 演进的主战场。"
        ]
      ],
      "compare": {
        "title": "2025 上半年 VLA 三大架构分化路线对照",
        "columns": [
          "代表工作",
          "解决什么痛点",
          "核心机制",
          "标志性验证"
        ],
        "rows": [
          [
            "FAST (2025.01)",
            "自回归模型逐帧预测高频动作序列太长、不平滑",
            "对高频动作块做频域压缩与量化编码，大幅缩短词元长度",
            "让自回归 VLA 重新具备高频连续操作能力，与流匹配形成双轨对照"
          ],
          [
            "Helix / Gemini Robotics (2025.02–03)",
            "单一模型同时做深度语义理解和高速控制互相拖累",
            "快慢双系统解耦：慢 VLM 理解任务与空间，快策略高频输出动作",
            "两台 Figure 02 用同一套上肢策略协同整理杂物；Gemini 区分空间推理与控制"
          ],
          [
            "π₀.₅ (2025.04)",
            "实验室学会的技能进了陌生住宅就认不出环境、不会拆步骤",
            "多机器人数据 + 网络图文/检测 + 高层语言子任务协同训练",
            "在完全未见过的真实住宅里完成完整移动整理流程"
          ]
        ]
      }
    },
    {
      "id": "annal-wam-wave",
      "anchor": "2602.15922",
      "period": "2025 年 4 月–2026 年 3 月",
      "title": "World Action Model 浪潮：UWM、Motus、V-JEPA 2-AC、1XWM、Cosmos Policy 与 DreamZero",
      "lane": "a",
      "type": "里程碑",
      "tracks": [
        "world-models"
      ],
      "members": [
        "2601.16163",
        "2602.15922"
      ],
      "lead": "2025 年中到 2026 年初，世界模型不再只用来离线造训练数据（如 DreamGen），而是直接进了机器人的控制大脑：既然模型能预测“我动一下，世界会怎么变”，那具体该怎么把这种预测变成动作？业内集中分化出了四条路线。",
      "brief": [
        [
          "前序局限",
          "纯模仿学习的 VLA 并不懂物理因果，遇到没见过的物体或长程交互容易抓瞎；而早期视频世界模型只负责离线生成画面，算得太慢，没法实时控真机。"
        ],
        [
          "核心机制",
          "分化出四种用法：① 在抽象特征空间里规划（V-JEPA 2-AC）；② 先生成未来视频再用逆模型反推动作（1XWM）；③ 把动作和打分塞进视频扩散里一起算（Cosmos Policy）；④ 用 14B 视频大模型同时生成未来画面和动作（DreamZero）。"
        ],
        [
          "关键实证",
          "V-JEPA 2-AC 加两张中间目标图，跨实验室取放达 80%（杯）/ 65%（盒）；1XWM 挑 8 段最好视频把抽纸从 30% 提至 45%；Cosmos Policy 预测打分把困难任务进度从 59.5 提至 72.0；DreamZero 跨本体泛化超 VLA 两倍且跑出 7 Hz 闭环。"
        ],
        [
          "边界与未解问题",
          "画未来视频既耗时又容易出“物理幻觉”（比如 1XWM 误以为纸盒会跟着纸巾一起飞起来，直接带偏真机）；学界核心争论变成了：预测未来到底该留在训练和评测时用，还是放进实时控制里？"
        ]
      ],
      "compare": {
        "title": "四类世界模型控制路线对照",
        "columns": [
          "代表工作",
          "在哪预测未来",
          "怎么变成动作",
          "真机成绩",
          "核心代价与坑"
        ],
        "rows": [
          [
            "V-JEPA 2-AC",
            "抽象视觉特征空间",
            "推演动作后的特征，挑离目标图最近的执行",
            "Franka 双实验室取放（加 2 张中间图）：杯 80%、盒 65%",
            "必须给目标图片，没法直接听复杂长文字指令"
          ],
          [
            "1XWM",
            "像素视频空间",
            "先画几段未来视频，再用逆动力学模型倒推动作",
            "NEO 真机抽纸：单次 30%，8 选 1 升至 45%",
            "视频一旦画错物理规律，会直接把真机动作带偏"
          ],
          [
            "Cosmos Policy",
            "视频扩散潜帧空间",
            "把状态、动作块和价值打分打包进视频潜帧一起去噪择优",
            "困难初态两项任务平均进度：直接做 59.5 → 预测打分 72.0",
            "多候选推演增加测试时的算力和延迟"
          ],
          [
            "DreamZero / DreamDojo",
            "视频—动作联合空间",
            "14B 视频模型同步生成画面和动作 / 给定动作生成考场画面",
            "DreamZero 跨本体泛化超 VLA 基线 2×，跑出 7 Hz 闭环",
            "模型体量巨大，极度依赖键值缓存和推理加速"
          ]
        ]
      },
      "cover": {
        "src": "assets/wm-jepa-planning.webp",
        "caption": "V-JEPA 2 图 7。候选动作在隐表征空间中展开，规划器按与目标图像表征的距离选择动作。",
        "source": "https://arxiv.org/html/2506.09985v1#S4.F7",
        "type": "img"
      },
      "sections": [
        [
          "2025 年 4–12 月 · 统一架构破局：UWM（独立时间步）与 Motus（MoT 三专家隐动作）",
          "把视频生成与动作预测融进同一模型，是 WAM 摆脱两阶段串联误差的关键一步。",
          [
            {
              "type": "img",
              "src": "assets/world-models/arch-uwm.png",
              "caption": "UWM：为动作与未来观测分配独立扩散时间步，单一变换器即可混合无动作视频并切换四种模式。",
              "source": "https://weirdlabuw.github.io/uwm/"
            },
            {
              "type": "img",
              "src": "https://motus-robotics.github.io/assets/motus/png/block.png",
              "caption": "Motus（2025.12）：Mixture-of-Transformers 耦合理解、视频与动作三专家，结合光流隐动作统一五类范式。",
              "source": "https://motus-robotics.github.io/motus"
            }
          ],
          [
            [
              "无动作视频的自然入口",
              "UWM（2025.04）将纯视频样本的动作噪声步置为完全加噪即可共训；Motus（2025.12）进一步用光流提取像素级隐动作，耦合 Qwen3-VL、Wan2.2 与动作专家，并在 2026 年初引出 LingBot-VA、Rhoda DVA 等实时异步闭环探索。"
            ]
          ]
        ],
        [
          "2025 年 6 月 · V-JEPA 2-AC：不画像素，在特征空间里挑动作",
          "画高清视频太费算力且充满无关背景细节，V-JEPA 2-AC 直接在抽象视觉特征里推演动作后果。",
          [],
          [
            [
              "跳过画图直接算特征",
              "给定当前画面和候选动作，模型在隐特征空间里预测下一步状态，选离目标图片特征最近的那组动作交给 Franka 执行。"
            ],
            [
              "跨实验室真机结果",
              "在两个不同实验室的 Franka 机械臂上，单步抓杯/盒平均为 65% / 25%；提供两张中间过程目标图后，完整取放升至 80% / 65%。"
            ]
          ]
        ],
        [
          "2026 年 1 月 · 1XWM 与 Cosmos Policy：看预测视频选动作",
          "这两项同期工作都基于视频大模型，但一个选择“先画视频再反推”，另一个选择“把动作和打分一起去噪”。",
          [
            {
              "src": "assets/world-models/neo-wm.webp",
              "caption": "1XWM 抽纸对照：左侧为世界模型预测视频，右侧为 NEO 真机执行相应逆动力学动作的相机记录。",
              "source": "https://www.1x.tech/discover/1x-world-model",
              "type": "img"
            },
            {
              "type": "img",
              "src": "assets/yearbook-media/arch-cosmos-policy.jpg",
              "caption": "Cosmos Policy 架构：将本体状态、动作块与价值 V(s′) 作为潜帧直接注入视频扩散模型序列，在同一去噪过程中联合建模状态转移与动作价值。",
              "source": "https://arxiv.org/html/2601.16163v1"
            },
            {
              "type": "video",
              "src": "https://research.nvidia.com/labs/cosmos-lab/cosmos-policy/assets/cosmos_policy_aloha_put_candy_in_bag.mp4",
              "caption": "Cosmos Policy 真机 ALOHA 装袋演示：先预测动作后果与价值，再选择候选动作执行。",
              "source": "https://arxiv.org/abs/2601.16163v1"
            }
          ],
          [
            [
              "1XWM（先画视频再反推）",
              "先让视频模型想象动作后的画面，再用逆动力学模型倒推 NEO 关节怎么动。从 8 段候选视频里挑最好的能把抽纸成功率从 30% 提至 45%，但一旦视频画错物理（比如纸盒跟着纸巾飘起来），真机就会跟着做错。"
            ],
            [
              "Cosmos Policy（把动作和打分一起去噪）",
              "把机器人状态、动作块和价值打分打包成潜帧塞进视频扩散模型一起算，在困难初始条件下把平均任务进度从直接执行的 59.5 提到了 72.0。"
            ]
          ]
        ],
        [
          "2026 年 2 月 · DreamZero 与 DreamDojo：同步生动作，还是当虚拟考场？",
          "2026 年初的两项工作分别把视频大模型推向实时闭环控制（DreamZero）和上机前虚拟评测（DreamDojo）。",
          [
            {
              "type": "img",
              "src": "assets/yearbook-media/arch-dreamzero.jpg",
              "caption": "DreamZero 论文图 4 架构：训练期用联合视频动作扩散变换器同步流匹配视频与动作；推理期借助键值缓存自回归流采样实现闭环异步真机执行。",
              "source": "https://arxiv.org/html/2602.15922v1"
            },
            {
              "src": "assets/research-media/nvidia/dreamzero-transfer.webp",
              "caption": "DreamZero 利用视频先验进行跨本体零样本与少样本泛化测试。",
              "source": "https://arxiv.org/abs/2602.15922v1",
              "type": "img"
            },
            {
              "type": "video",
              "src": "https://dreamdojo-world.github.io/gr1/gr1_0055_pred.mp4",
              "poster": "assets/world-models/dojo-movie.webp",
              "caption": "DreamDojo 动作条件视频世界模型：给定傅利叶 GR-1 动作后生成后续相机观测。",
              "source": "https://dreamdojo-world.github.io/"
            }
          ],
          [
            [
              "DreamZero（14B 模型同步出画面和动作）",
              "直接改造 14B 视频大模型，同时流匹配预测未来画面和机器人动作，跨本体泛化超过多种 VLA 基线两倍，靠键值缓存优化跑到了 7 Hz 闭环。"
            ],
            [
              "DreamDojo 与核心分歧",
              "DreamDojo 专门做“输入候选动作、生成后续画面”的虚拟考场，让策略上机前先模拟测试。两者的对比直接引出了后续 Fast-WAM 的核心争论：测试时到底该不该花算力画未来？"
            ]
          ]
        ]
      ],
      "sources": [
        [
          "2025-06-11",
          "V-JEPA 2-AC · 表征空间动作条件规划与 Franka 真机对照",
          "https://arxiv.org/html/2506.09985v1"
        ],
        [
          "2026-01-12",
          "1XWM · 预测视频与逆动力学推断 NEO 动作",
          "https://www.1x.tech/discover/1x-world-model"
        ],
        [
          "2026-01-22",
          "Cosmos Policy · 视频模型微调动作、状态与价值预测",
          "https://arxiv.org/abs/2601.16163v1"
        ],
        [
          "2026-02-17",
          "DreamZero · World Action Models are Zero-shot Policies",
          "https://arxiv.org/abs/2602.15922v1"
        ],
        [
          "2025-04",
          "UWM · arXiv:2504.02792",
          "https://weirdlabuw.github.io/uwm/"
        ],
        [
          "2025-12",
          "Motus · arXiv:2512.13030",
          "https://motus-robotics.github.io/motus"
        ]
      ],
      "links": [
        [
          "discussion-world-models.html",
          "机器人怎样用世界模型？"
        ],
        [
          "#read/annal-dreamgen",
          "2025 年 5 月 · DreamGen 从生成视频估计动作"
        ],
        [
          "#read/annal-future-state",
          "2026 年 4 月 · π₀.₇ 的视觉子目标"
        ],
        [
          "#read/annal-supermimic",
          "2026 年 10 月 · SuperMimic 可微动力学模型"
        ]
      ]
    },
    {
      "id": "annal-agent-harness",
      "primary": {
        "id": "P-agent-harness",
        "date": "2026-07-23",
        "org": "Harness VLA ／ Pigey ／ BridgeVLA++",
        "title": "记忆与上层编排：Harness VLA、Pigey 与 BridgeVLA++",
        "source": "https://arxiv.org/html/2607.21725v1"
      },
      "period": "2026 年 7–8 月",
      "title": "记忆与上层编排：Harness VLA、Pigey 与 BridgeVLA++",
      "lane": "a",
      "type": "阶段热点",
      "tracks": [
        "agents"
      ],
      "members": [
        "2207.05608",
        "2209.07753",
        "2307.05973"
      ],
      "lead": "当底层 VLA 已经能做精细接触操作，2026 年夏天研究界开始追问一个架构大题：如果不改底层 VLA 的权重，只在外面套一层管记忆、校验和重试的“上层编排框架（Harness）”，还是把历史记忆直接塞进策略内部，哪种更管用？",
      "cover": {
        "src": "assets/agent-pigey-before.webp",
        "caption": "Pigey 真机记忆任务：遮挡前记录桌面玩偶位置，打乱后由上层编排调用冻结的 π₀.₅ 逐件复原。",
        "source": "https://arxiv.org/html/2607.21725v1#S12.F9",
        "type": "img"
      },
      "sections": [
        [
          "Harness VLA：把冻结的 VLA 当成“可反复重调的接触模块”",
          "指令一改或物体挪了位，普通 VLA 往往不知道什么时候该撤回来重新接近。",
          [
            {
              "type": "img",
              "src": "assets/yearbook-media/arch-harness-vla.jpg",
              "caption": "Harness VLA 论文图 1 系统架构：上层规划代理调用冻结的 VLA 原语与解析运动原语，并在任务专属记忆与全局启发式记忆中持续沉淀经验。",
              "source": "https://arxiv.org/html/2607.08448v1"
            },
            {
              "type": "video",
              "src": "https://harnessvla.github.io/videos/introduction/real_world_video.mp4",
              "caption": "Harness VLA 真机演示：冻结底层 VLA 权重，由上层编排处理重定向与重试。",
              "source": "https://harnessvla.github.io/"
            }
          ],
          [
            [
              "指令重解释本身就值大钱",
              "外层 Agent 管重定位、调接近位姿并记失败摘要；在 LIBERO-Pro Goal 重定向测试中，哪怕关掉任务专属记忆，仅靠外层重解释和编排就拿到 79.0%（Cap-X 仅 16.8%）。"
            ]
          ]
        ],
        [
          "Pigey：同一份 π₀.₅ 权重，加不加外层记忆差出 0/5 到 5/5",
          "Pigey 把长任务拆成子目标喂给冻结的 π₀.₅，每做一步都看画面核对成没成。",
          [
            {
              "src": "assets/agent-pigey-restored.webp",
              "caption": "Pigey 图 9 复原结果。当目标位置被另一只玩偶占用时，上层先调度移开占位物体，再放回目标玩偶。",
              "source": "https://arxiv.org/html/2607.21725v1#S12.F9",
              "type": "img"
            },
            {
              "type": "video",
              "src": "https://lianegalanti.github.io/Pigey/static/videos/mem.mp4?v=2",
              "poster": "assets/agent-pigey-shuffled.webp",
              "caption": "Pigey 真机记忆任务录像：上层保存遮挡前的桌面布局，再调度冻结的 π₀.₅ 逐件复原。",
              "source": "https://lianegalanti.github.io/Pigey/"
            }
          ],
          [
            [
              "干干净净的同权重对照",
              "在“遮挡相机打乱桌面再复原”和“按人演示顺序重放”两项真机测试（各 5 次）里，Pigey 全中（5/5），单跑同一份 π₀.₅ 全挂（0/5），把外层记忆和校验的价值划得一清二楚。"
            ]
          ]
        ],
        [
          "BridgeVLA++：不靠外挂，把历史直接写进策略脑子里",
          "与 Pigey 相反，BridgeVLA++ 选择在策略内部同时编码持续空间布局和过往交互。",
          [
            {
              "type": "img",
              "src": "assets/yearbook-media/arch-bridgevla-plus.jpg",
              "caption": "BridgeVLA++ 架构总览：以 2D 热图重塑上采样并投影为 3D 动作，在策略内部统一空间与历史交互表征，对照外部规划器路线。",
              "source": "https://bridgevla-plus.github.io/"
            },
            {
              "type": "video",
              "src": "https://bridgevla-plus.github.io/static/videos/sim/rmbench/observe_and_pick_up/trial_1.mp4",
              "caption": "BridgeVLA++ 在 RMBench 的观察后抓取演示：将历史观测编码进动作策略内部。",
              "source": "https://bridgevla-plus.github.io/"
            }
          ],
          [
            [
              "内化派 vs. 外挂派",
              "回到长得差不多的场景时，不需要外部规划器发号施令就能调出先前记忆——这也正式拉开了后续“记忆该内化进权重还是留在外层 Harness”的长期争论。"
            ]
          ]
        ]
      ],
      "sources": [
        [
          "2026-07-09",
          "Harness VLA · 冻结 VLA 权重与上层重定向规则积累",
          "https://arxiv.org/html/2607.08448v1"
        ],
        [
          "2026-07-23",
          "Pigey · 同权重 π₀.₅ 真机记忆与上层编排对照",
          "https://arxiv.org/html/2607.21725v1"
        ],
        [
          "2026-08-05",
          "BridgeVLA++ · 在策略内部编码空间布局与交互历史",
          "https://arxiv.org/abs/2608.05042v1"
        ]
      ],
      "links": [
        [
          "discussion-agents.html",
          "GPT-6 Astra 前后的具身 Agent 研究"
        ],
        [
          "#read/annal-saycan",
          "2022 年 4 月 · SayCan 与早期规划接口"
        ],
        [
          "#read/annal-motion-agent",
          "2026 年 9–12 月 · GPT-6 Astra 的运动接口与能力边界"
        ]
      ],
      "brief": [
        [
          "前序局限",
          "纯端到端 VLA 通常只看当前一两帧画面，一旦指令半路改了、物体被遮挡挪动或要记前面发生过的顺序，单靠 VLA 权重直接失灵。"
        ],
        [
          "核心机制",
          "两条路线正面对照：① 外挂编排派（Harness VLA、Pigey）冻结底层 VLA，由外层 Agent 管重定位、子目标拆解、记忆和失败重试；② 内部记忆派（BridgeVLA++）把空间布局和交互历史直接编码进 VLA 内部权重。"
        ],
        [
          "关键实证",
          "Harness VLA 在指令重定向下即便关掉任务记忆仍达 79.0%（Cap-X 为 16.8%）；Pigey 在两项真机记忆测试上做到 5/5，而单跑同一份 π₀.₅ 权重均为 0/5。"
        ],
        [
          "边界与未解问题",
          "外挂编排立竿见影、不用重训大模型，但受限于模块间通信延迟和接口粒度；内化记忆跑得更顺滑，却要花大代价重训策略——这场“内化 vs. 外挂”之争一直延续到 GPT-6 Astra 时代。"
        ]
      ],
      "compare": {
        "title": "外挂编排 vs. 内部记忆三条代表路线对照",
        "columns": [
          "代表工作",
          "记忆与编排放在哪",
          "改不改 VLA 权重",
          "核心实证 / 特点"
        ],
        "rows": [
          [
            "Harness VLA (2026.07)",
            "外层 Agent 编排（重定位 + 失败摘要 + 规则）",
            "完全冻结",
            "指令重定向下关掉专属记忆仍达 79.0%（Cap-X 16.8%）"
          ],
          [
            "Pigey (2026.07)",
            "外层子目标拆解 + 实时视觉验证与重试",
            "完全冻结（π₀.₅）",
            "遮挡复原与顺序重放真机均 5/5（单跑同权重 π₀.₅ 为 0/5）"
          ],
          [
            "BridgeVLA++ (2026.08)",
            "直接编码进 VLA 内部（空间布局 + 交互历史）",
            "端到端联合训练",
            "回到相似场景时无需外部规划器即可直接利用历史观测"
          ]
        ]
      }
    },
    {
      "id": "annal-tactile-wam",
      "primary": {
        "id": "P-tactile-wam",
        "date": "2026-09-20",
        "org": "AnyTouch 2 ／ TacPAC ／ ForeTac-VLA ／ TacDyn-WAM",
        "title": "触觉预测与跨传感器迁移：AnyTouch 2、TacPAC、ForeTac-VLA 与 TacDyn-WAM",
        "source": "https://arxiv.org/html/2609.20980v1"
      },
      "period": "2026 年 2–10 月",
      "title": "触觉预测与跨传感器迁移：AnyTouch 2、TacPAC、ForeTac-VLA 与 TacDyn-WAM",
      "lane": "a",
      "type": "阶段热点",
      "tracks": [
        "tactile",
        "world-models"
      ],
      "members": [
        "2410.24090"
      ],
      "lead": "把当前触觉画面喂给机器人只是第一步。2026 年触觉研究迈出了更关键的两步：一是在真机上直接换掉胶垫甚至换掉传感器品牌，测表征能不能真跨硬件迁移（AnyTouch 2）；二是让策略像世界模型一样提前“预测下一秒手感会怎么变”，在动作执行中途毫秒级纠偏（TacPAC、ForeTac-VLA、TacDyn-WAM）。",
      "cover": {
        "type": "video",
        "src": "https://gewu-lab.github.io/AnyTouch2/asset/usb_success_demo.mp4",
        "poster": "assets/tactile-media/anytouch2-1.webp",
        "caption": "AnyTouch 2 在 Piper 机械臂上的 USB 插接成功试次（4 倍速）。",
        "source": "https://gewu-lab.github.io/AnyTouch2/"
      },
      "sections": [
        [
          "AnyTouch 2：换胶垫扛得住，换传感器型号还差一截",
          "触觉传感器用久了胶垫会磨花，不同实验室用的传感器品牌也不一样，AnyTouch 2 直接在 Piper 真机插 USB 上做了硬核换装测试。",
          [],
          [
            [
              "换耗材 vs. 换硬件",
              "只换一块新 GelSight Mini 胶垫时，USB 插接稳在 30%、抓易碎薄片从 80% 微调到 75%；但把 DIGIT 训好的策略直接换装到 GelSight Mini 上，成功率会从 35% 掉到 15%（反向 30%→15%，虽仍远高于基线 T3 的 5%）。"
            ]
          ]
        ],
        [
          "TacPAC 与 ForeTac-VLA：提前预测下一秒手感，30 毫秒级修动作",
          "这两项 9 月的工作证明，把触觉当“预测信号”用，比被动拼接当前触觉帧强得多。",
          [
            {
              "type": "img",
              "src": "assets/yearbook-media/arch-tacpac.jpg",
              "caption": "TacPAC 论文图 2 架构：阶段 1 由视频与动作专家联合预测未来视觉/触觉并生成计划动作；阶段 2 复用触觉动作键值缓存，由触觉专家读取异步实测触觉高频输出增量修正动作。",
              "source": "https://arxiv.org/html/2609.05266v1"
            },
            {
              "type": "video",
              "src": "https://logosintelligencelab.github.io/TacPAC/assets/videos/tacpac-demo-narrated-en.mp4",
              "poster": "assets/tactile-media/tacpac.webp",
              "caption": "TacPAC 真机演示：在动作段执行期利用实时触觉帧与缓存预测做 30.4 ms 快速纠偏。",
              "source": "https://logosintelligencelab.github.io/TacPAC/"
            },
            {
              "type": "img",
              "src": "assets/yearbook-media/arch-foretac-vla.jpg",
              "caption": "ForeTac-VLA 论文图 1 架构：视觉、语言与触觉 token 经双向交叉注意力融合后，由未来触觉预测模块预测 t+5 至 t+20 步的未来触觉并送入 VLM 与动作专家。",
              "source": "https://foretac-vla.github.io/"
            },
            {
              "type": "video",
              "src": "https://foretac-vla.github.io/assets/hero/cap-unscrewing.mp4",
              "poster": "assets/tactile-media/foretac.webp",
              "caption": "ForeTac-VLA 真机拧瓶盖演示：动作分支读取预测的未来触觉状态以防止滑移。",
              "source": "https://foretac-vla.github.io/"
            }
          ],
          [
            [
              "TacPAC 缓存纠偏快 20 倍",
              "生成动作块时顺手缓存预期的接触手感，执行中一旦实测手感跑偏，直接用偏差微调剩下没跑完的动作——5 项真机平均从纯视觉 22% 飙到 64%（插接 35%→80%），单次修正只要 30.4 ms（重算整段要 628.6 ms）。"
            ],
            [
              "ForeTac-VLA 前瞻触觉",
              "直接让模型预测未来几步触觉供动作分支读取，在 4 项真机任务（各测 20 次）里，平均成功率从只看当前触觉的 68.75% 跃升到 95%。"
            ]
          ]
        ],
        [
          "TacDyn-WAM：在触觉空间里搭“接触世界模型”",
          "10 月的 TacDyn-WAM 在专门学出的触觉表征空间 TacRep 上预测多步接触变化，并做了干净的消融实验。",
          [
            {
              "type": "img",
              "src": "assets/yearbook-media/arch-tacdyn-wam.jpg",
              "caption": "TacDyn-WAM 论文图 1 架构：Qwen3-VL-2B、视觉潜变量专家与隐式触觉动力学专家（TacRep）组成异构视触觉世界模型，并设独立当前触觉记忆支路供消融对照。",
              "source": "https://arxiv.org/html/2610.00638v1"
            },
            {
              "type": "video",
              "src": "https://enyi-bean.github.io/TacDyn-WAM-Page/assets/videos/real_robot_demo.mp4",
              "poster": "assets/tactile-media/tacdyn.webp",
              "caption": "TacDyn-WAM 真机任务合集：在触觉特征空间预测接触动态变化。",
              "source": "https://enyi-bean.github.io/TacDyn-WAM-Page/"
            }
          ],
          [
            [
              "仿真消融 + 真机边界",
              "UniVTAC 8 项仿真完整版 81.5%，拿掉触觉世界模型掉到 67.9%，拿掉当前触觉记忆掉到 71.3%；5 项真机微调加额外预训练从 71% 涨到 85%，但任务分化明显（白板擦拭 20/20，拧杯盖仅 11/20）。"
            ]
          ]
        ]
      ],
      "sources": [
        [
          "2026-02-10",
          "AnyTouch 2 · 跨传感器与更换胶垫的 USB 插接对照",
          "https://arxiv.org/html/2602.09617v1"
        ],
        [
          "2026-09-06",
          "TacPAC · 动作段缓存与 30.4 ms 执行期触觉纠偏",
          "https://arxiv.org/html/2609.05266v1"
        ],
        [
          "2026-09-20",
          "ForeTac-VLA · 双向交叉注意力预测未来触觉",
          "https://arxiv.org/html/2609.20980v1"
        ],
        [
          "2026-10-01",
          "TacDyn-WAM · 触觉特征空间世界模型与消融实验",
          "https://arxiv.org/html/2610.00638v1"
        ]
      ],
      "links": [
        [
          "discussion-tactile.html",
          "触觉何时改变机器人的动作？"
        ],
        [
          "#read/annal-trex",
          "2026 年 6 月 · T-Rex 动作段内指尖反馈"
        ],
        [
          "#read/annal-touch",
          "2026 年 11 月 · 3DTouch 与带触觉的手持示范"
        ]
      ],
      "brief": [
        [
          "前序局限",
          "以前触觉模型一换传感器或胶垫老化就得重训，且只能事后被动反应；而在插接、抓薄片等精细任务里，等滑脱了再重新算一整段动作已经来不及了。"
        ],
        [
          "核心机制",
          "AnyTouch 2 用多模态预训练冻住统一触觉编码器测换装迁移；TacPAC、ForeTac-VLA 与 TacDyn-WAM 则在动作执行中预测未来触觉特征，用实测手感与预测手感的偏差实时修动作。"
        ],
        [
          "关键实证",
          "AnyTouch 2 换 GelSight Mini 胶垫插 USB 稳在 30%，但跨传感器型号从 35% 跌到 15%；TacPAC 用缓存预测纠偏把 5 项真机平均成功率从纯视觉 22% 拉到 64%（单次修正仅 30.4 ms vs. 重算 628.6 ms）；ForeTac-VLA 把 4 项真机从 68.75% 提至 95%；TacDyn-WAM 仿真 81.5%、真机 85%。"
        ],
        [
          "边界与未解问题",
          "“换耗材（胶垫）”已基本扛得住，但“跨品牌换传感器硬件”仍有明显掉分（35%→15%）；高旋转摩擦任务（如拧杯盖 11/20）依然是触觉世界模型的硬骨头。"
        ]
      ],
      "compare": {
        "title": "2026 年四项前沿触觉迁移与触觉预测工作对照",
        "columns": [
          "代表工作",
          "核心机制",
          "真机 / 仿真成绩",
          "关键看点"
        ],
        "rows": [
          [
            "AnyTouch 2 (2026.02)",
            "冻结跨传感器触觉编码器，真机换胶垫 / 换传感器实测",
            "换胶垫 USB 插接稳在 30%；DIGIT ↔ GelSight 跨型号 35%→15%",
            "清楚区分了“换耗材”与“换硬件型号”的迁移难度"
          ],
          [
            "TacPAC (2026.09)",
            "缓存预测接触表征，实测触觉有偏差时只修剩余动作",
            "5 项真机平均：纯视觉 22% → 64%（插接 35%→80%）",
            "单次缓存纠偏仅 30.4 ms，比整段重算（628.6 ms）快 20 倍"
          ],
          [
            "ForeTac-VLA (2026.09)",
            "前向预测未来几步触觉信号喂给动作分支",
            "4 项真机（各 20 次）：仅拼当前触觉 68.75% → 95%",
            "证明“提前想好下一秒手感”远强于只看当前帧"
          ],
          [
            "TacDyn-WAM (2026.10)",
            "在触觉特征空间 TacRep 建多步接触世界模型",
            "UniVTAC 仿真 81.5%（去世界模型 67.9%）；真机预训练 71%→85%",
            "白板擦拭 20/20，但拧杯盖仅 11/20 仍暴露复杂旋拧难点"
          ]
        ]
      }
    },
    {
      "id": "annal-human-video-gen",
      "primary": {
        "id": "P-human-video-gen",
        "date": "2026-11-05",
        "org": "RoboEdit ／ EgoMatrix ／ RoboTryOn ／ DexEngine",
        "title": "从人类视频生成机器人示范：EgoMatrix、RoboTryOn 与 DexEngine",
        "source": "https://arxiv.org/html/2611.05163v1"
      },
      "period": "2026 年 10–11 月",
      "title": "从人类视频生成机器人示范：EgoMatrix、RoboTryOn 与 DexEngine",
      "lane": "a",
      "type": "阶段热点",
      "tracks": [
        "data-scaling",
        "world-models"
      ],
      "members": [],
      "lead": "如果既不用昂贵的真机遥操、也不必人手配一套手持夹爪，能不能直接把普通人随手拍的操作视频，批量变成带动作标签的机器人训练数据？2026 年秋，EgoMatrix、RoboTryOn 和 DexEngine 沿着“先物理重定向”和“先视频换手”两条路线交出了首批真机答卷。",
      "cover": {
        "src": "assets/collection-media/robotryon.webp",
        "caption": "RoboTryOn 图 1。以目标机器人参考图和人手骨架生成机器人操作视频，再由带深度信息的逆动力学模型补全动作标签。",
        "source": "https://arxiv.org/html/2611.05163v1#S3.F1",
        "type": "img"
      },
      "sections": [
        [
          "两条路线的本质分歧：先画机器人视频，还是先算物理动作？",
          "把人手视频变成机器人数据，核心抉择在于先保证“画面像”，还是先保证“动作不穿模、能落地”。",
          [
            {
              "type": "video",
              "src": "https://roboedit.github.io/static/videos/decoder-wall.mp4",
              "poster": "assets/collection-media/roboedit.webp",
              "caption": "RoboEdit 官方演示：将人类视频转换为目标机器人画面并恢复三维手部状态。",
              "source": "https://roboedit.github.io/"
            },
            {
              "type": "img",
              "src": "assets/yearbook-media/arch-egomatrix.jpg",
              "caption": "EgoMatrix 论文图 2 流水线：从单目第一视角人类视频做接触感知手物重建，经关键点重定向与强化学习求出可执行动作后再渲染合成机器人示范。",
              "source": "https://arxiv.org/html/2610.18822v1"
            },
            {
              "type": "video",
              "src": "https://spikew726.github.io/EgoMatrix/assets/workstation-plates/synthesized.mp4",
              "poster": "assets/collection-media/egomatrix.webp",
              "caption": "EgoMatrix 合成机器人观测：先在仿真中求得物理可执行轨迹再同步渲染。",
              "source": "https://spikew726.github.io/EgoMatrix/"
            }
          ],
          [
            [
              "视频换手派（Mitty / RoboEdit）",
              "直接用视频模型把人手片段改成目标机械臂画面；RoboEdit 第 5 版进一步通过 3D 重建与物理修正造了约 17.4 万对配对视频，用于恢复逐帧 3D 机械手状态。"
            ],
            [
              "物理重定向派（EgoMatrix）",
              "先从单目第一视角视频重建手和物体的接触，在仿真里靠重定向与强化学习算出机械臂真能执行的动作，再同步渲染画面，端到端仿真迁移成功率达 54.84%（对照最高 14.52%）。"
            ]
          ]
        ],
        [
          "真机留出任务实测：RoboTryOn 与 DexEngine",
          "11 月的两项工作直接把合成示范放进真机留出任务里验成色。",
          [
            {
              "type": "video",
              "src": "https://wongyun-yu.github.io/dexengine/assets/real/pnp.mp4",
              "caption": "DexEngine 真机取放演示：使用物理仿真修正后的人类示范轨迹辅助训练。",
              "source": "https://wongyun-yu.github.io/dexengine/"
            }
          ],
          [
            [
              "RoboTryOn 大幅拉升零真机任务",
              "在 7 项只拍了人类录像的留出真机任务上（每项测 28 次），加入合成数据后 OpenArm 平均从 3.1% 飙到 73.0%，RB-Y1 从 1.0% 涨到 46.9%（训练同时混有其他任务的真机遥操数据）。"
            ],
            [
              "DexEngine 物理修正破零",
              "先映射进可达空间再做物理仿真修正，在 3 项留出摆放位置任务上把 GR00T 平均成功率从 0% 拉到了 27%（每条件 5 次）。"
            ]
          ]
        ]
      ],
      "sources": [
        [
          "2026-08-21",
          "RoboEdit v5 · 17.4 万对视频与三维机械手状态恢复",
          "https://arxiv.org/html/2608.18948v5"
        ],
        [
          "2026-10-21",
          "EgoMatrix · 先求物理可行动作再渲染机器人观测",
          "https://arxiv.org/html/2610.18822v1"
        ],
        [
          "2026-11-05",
          "RoboTryOn · 人类录像合成留出任务真机对照",
          "https://arxiv.org/html/2611.05163v1"
        ],
        [
          "2026-11-26",
          "DexEngine · 物理仿真修正人类示范轨迹的真机检验",
          "https://arxiv.org/html/2611.33579v1"
        ]
      ],
      "links": [
        [
          "discussion-data.html",
          "机器人示范数据：从遥操作到人类视频"
        ],
        [
          "#read/annal-demonstrations",
          "2024 年 2 月 · UMI 与 DROID"
        ],
        [
          "#read/annal-dreamgen",
          "2025 年 5 月 · DreamGen 从生成视频估计动作"
        ]
      ],
      "brief": [
        [
          "前序局限",
          "互联网和日常拍摄的人类操作视频几乎取之不尽，但它们既没有机器人关节动作标签，画面里的也是人手而非机械臂，机器人策略根本没法直接吃。"
        ],
        [
          "核心机制",
          "分为两条技术路线：① 物理重定向派（EgoMatrix、DexEngine）先从人手视频重建接触与运动，在物理仿真里求出机械臂真能执行的轨迹再渲染画面；② 视频换手派（Mitty、RoboEdit、RoboTryOn）直接把视频里的人手“换装”成目标机械臂再配动作标签。"
        ],
        [
          "关键实证",
          "EgoMatrix 端到端仿真轨迹迁移达 54.84%（对照最高 14.52%）；RoboTryOn 在 7 项仅有人类视频的留出真机任务（各 28 次）中，将 OpenArm 从 3.1% 拉到 73.0%、RB-Y1 从 1.0% 拉到 46.9%；DexEngine 将 GR00T 在 3 项留出位置任务上从 0% 提至 27%。"
        ],
        [
          "边界与未解问题",
          "视频换手路线目前仍需搭配其他任务的真机遥操数据共同训练才能在实体臂上起效；而仿真重定向路线在面对复杂柔性物体和非刚体接触时，3D 接触重建精度仍是瓶颈。"
        ]
      ],
      "compare": {
        "title": "从人类视频生成机器人示范的两条路线对照",
        "columns": [
          "代表工作",
          "转换顺序",
          "核心实证成绩",
          "主要依赖与局限"
        ],
        "rows": [
          [
            "EgoMatrix (2026.10)",
            "先重建手物接触 → 仿真重定向 + RL 求可执行轨迹 → 渲染画面",
            "端到端仿真轨迹迁移成功率 54.84%（基线最高 14.52%）",
            "物理可行性有保障，但高度依赖单目手物 3D 重建精度"
          ],
          [
            "RoboTryOn (2026.11)",
            "视频换手合成机器人示范 + 混合其他任务真机遥操训练",
            "7 项仅有人类视频的留出真机任务：OpenArm 3.1%→73.0%，RB-Y1 1.0%→46.9%",
            "仍需其他任务的真机遥操数据打底，不能完全脱离真机数据"
          ],
          [
            "DexEngine (2026.11)",
            "人手动作映射进机械臂可达空间 + 物理仿真修正轨迹",
            "3 项留出摆放位置任务（每条件 5 次）：GR00T 0% → 27%",
            "验证了零真机位置迁移潜力，但样本量小且成功率尚低"
          ]
        ]
      }
    },
    {
      "id": "annal-home-deployment",
      "anchor": "P-sun-act2",
      "period": "2026 年 7–9 月",
      "title": "陌生住宅里的真机长程测试：Sunday ACT-2 与 Figure Helix 2.5",
      "lane": "i",
      "type": "里程碑",
      "tracks": [
        "sim-deploy",
        "data-scaling"
      ],
      "members": [
        "D17",
        "P-sun-act2",
        "P-fig-hel25"
      ],
      "lead": "实验室和工厂工位再难，灯光和家具也是固定的；而陌生住宅一换房间，光线、桌面、衣物材质全变了。2026 年夏秋，Sunday Robotics 和 Figure 拿出了首批大样本陌生家庭真机测试：一家把单项叠衣刷到 785 次 99.1% 完成，另一家在 30 户人家零微调把三项家务从 9% 拉到了 56%。",
      "cover": {
        "type": "video",
        "src": "assets/demo-sun-act2.mp4",
        "poster": "assets/demo-sun-act2.jpg",
        "caption": "Sunday ACT-2 未见住宅自主叠衣演示（本地原片）。",
        "source": "https://www.sunday.ai/blog/act-2-preview"
      },
      "sections": [
        [
          "Sunday ACT-2：500 户手套采集 + 785 次 99.1% 陌生家庭叠衣",
          "为了跨过家庭数据采不动的瓶颈，Sunday Robotics 先做了一副和机器人夹爪长得一样的采集手套。",
          [
            {
              "src": "assets/research-media/model/sunday-act1-glove.webp",
              "caption": "Sunday 的 Skill Capture Glove 与 Memo 末端保持几何与传感同构，用来降低家庭场景的数据采集门槛。",
              "source": "https://www.sunday.ai/blog/act-2-preview",
              "type": "img"
            }
          ],
          [
            [
              "同构手套把采集搬进 500 户人家",
              "用 Skill Capture Glove 在超 500 户真实家庭采集日常动作，省掉搬运整台机器人的成本。"
            ],
            [
              "99.1% 怎么算出来的",
              "ACT-2 Preview 在未微调的陌生家庭里对 9 类衣物连续跑取衣、摊平、折叠和叠放，785 次自主尝试完成 778 次（99.1%），并诚实地把“流程走完”和“袖口外露、边缘对齐等折叠质量”分开打分。"
            ]
          ]
        ],
        [
          "Figure Helix 2.5：30 户零微调盲测，人类预训练把成功率从 9% 拉到 56%",
          "Figure 把整理玩具、叠毛巾和铺床直接搬进湾区 30 户真实住户家中，进了门就不准改权重，且必须整项做完才算过关。",
          [
            {
              "type": "video",
              "src": "https://videos.ctfassets.net/qx5k8y1u9drj/3o0Slich33yfh6rGIrnfjU/34a724da8c10868d0e403d9d52b85c13/3_Task_Overview_91726A.mp4",
              "poster": "assets/demo-hel25.webp",
              "caption": "Figure Helix 2.5 在 30 户未见住宅中执行整理玩具、叠毛巾与铺床三项家务总览。",
              "source": "https://www.figure.ai/news/helix-2-5-zero-shot-30-home-generalization"
            }
          ],
          [
            [
              "严格控变量的预训练消融",
              "在模型结构、下游任务数据和评测协议全部锁死的前提下，从零训练的策略平均只有 9%，加上 Index 人类数据预训练后飙升到 56%，直接拿出了大规模人类预训练对陌生家庭泛化的硬证据。"
            ]
          ]
        ]
      ],
      "sources": [
        [
          "2025-11-19",
          "Sunday Robotics · Memo 与 Skill Capture Glove 首发",
          "https://www.globenewswire.com/news-release/2025/11/19/3191274/0/en/sunday-launches-memo-the-robot-that-actually-learns-your-home.html"
        ],
        [
          "2026-07-17",
          "Sunday ACT-2 Preview · 785 次未见住宅叠衣与预训练规模实验",
          "https://www.sunday.ai/blog/act-2-preview"
        ],
        [
          "2026-09-17",
          "Figure Helix 2.5 · 30 户未见住宅零样本家务与预训练消融",
          "https://www.figure.ai/news/helix-2-5-zero-shot-30-home-generalization"
        ]
      ],
      "links": [
        [
          "companies/sun.html",
          "Sunday Robotics 企业专题"
        ],
        [
          "companies/fig.html",
          "Figure 企业专题"
        ],
        [
          "discussion-scaling.html",
          "从动作预测到陌生住宅的整项成功率"
        ],
        [
          "discussion-companies.html",
          "整机企业的现场试验与生产验证"
        ]
      ],
      "brief": [
        [
          "前序局限",
          "此前家庭机器人演示大多拍自自家样板间，或者进新家后先偷着微调权重，缺少大样本、不微调的真实住户盲测数据。"
        ],
        [
          "核心机制",
          "Sunday ACT-2 用与机器人末端同构的穿戴手套在 500+ 家庭低成本采数据，聚焦单项家务极致可靠；Figure Helix 2.5 则用 Index 大规模人类数据做预训练，进屋锁死权重硬考三项家务。"
        ],
        [
          "关键实证",
          "Sunday ACT-2 在未微调陌生家庭测试 9 类衣物叠衣，785 次自主尝试完成 778 次（99.1%）；Figure Helix 2.5 在湾区 30 户陌生家庭测整理玩具、叠毛巾和铺床，零权重更新下从头训练仅 9%，加入 Index 人类数据预训练后跃升至 56%。"
        ],
        [
          "边界与未解问题",
          "读家庭测试成绩必须核对三把尺子：任务分母是多少（单项 vs. 多项）、进屋后允不允许现场微调、以及“算完成”是只要流程走完（如把质量拆开算），还是必须整项一次过。"
        ]
      ],
      "compare": {
        "title": "两大陌生住宅真机大样本测试对照",
        "columns": [
          "代表测试",
          "数据采集方式",
          "测试规模与任务",
          "进屋改不改权重",
          "真机成绩与计分口径"
        ],
        "rows": [
          [
            "Sunday ACT-2 (2026.07)",
            "500+ 家庭穿戴同构手套（Skill Capture Glove）",
            "陌生家庭 9 类衣物叠衣，共 785 次自主尝试",
            "不微调",
            "完成 778/785（99.1%）；流程完成与折叠质量（袖口/对齐）分开计分"
          ],
          [
            "Figure Helix 2.5 (2026.09)",
            "Index 大规模人类数据预训练 + 下游任务数据",
            "湾区 30 户陌生住宅，3 项家务（收玩具、叠毛巾、铺床）",
            "严格锁死权重",
            "整项做完才算成功：从头训 9% → Index 预训练 56%"
          ]
        ]
      }
    },
    {
      "id": "annal-capital-commercial-2026",
      "primary": {
        "id": "P-capital-commercial-2026",
        "date": "2026-11-05",
        "org": "Skild AI ／ AMI Labs ／ World Labs ／ PI ／ Agility ／ Dyna",
        "title": "2026 具身资本井喷与商业化拐点：百亿估值潮、Pi API 与 Agility 上市",
        "source": "https://www.pi.website/"
      },
      "period": "2026 年 1–11 月",
      "title": "2026 具身资本井喷与商业化拐点：百亿估值潮、Pi API 与 Agility 上市",
      "lane": "i",
      "type": "产业拐点",
      "tracks": [
        "sim-deploy"
      ],
      "members": [],
      "lead": "2026 年是具身智能一级市场巨额融资与商业交付同时破冰的一年：Skild AI（14 亿美元 C 轮、估值逾 140 亿）、AMI Labs（10.3 亿美元）、World Labs（10 亿美元）、Generalist（4 亿美元）及中国头部团队接连刷新融资纪录；下半年，Physical Intelligence 开放 Pi API beta、Dyna 复盘十个月商业现场、Agility Robotics 以 AGLT 挂牌上市，行业开始用云调用、搬运箱数与中期财报验收技术路线。",
      "cover": {
        "type": "img",
        "src": "assets/figure-lineup.webp",
        "caption": "2026 年具身企业从原型演示全面迈向多代硬件量产、云 API 交付与公开市场检验。",
        "source": "https://x.com/adcock_brett/status/2113291696725516506"
      },
      "sections": [
        [
          "一级市场百亿估值潮：算力、世界模型与物理数据成三大吸金极",
          "2026 年上半年，头部融资从“演示样机”全面转向大规模数据、算力基础设施与世界模型基座。",
          [
            {
              "type": "img",
              "src": "assets/research-media/model/gen1-three-tasks.webp",
              "caption": "Generalist 在 2026 年 6 月披露 4 亿美元新融资（累计超 5 亿美元），将资金集中投向物理数据、算力与现场合作。",
              "source": "https://generalistai.com/blog/gen-1"
            }
          ],
          [
            [
              "海外巨额融资密集落地",
              "1 月 Skild AI 宣布 14 亿美元 C 轮（估值逾 140 亿美元），PI 累计融资逾 10 亿美元（估值 56 亿美元）；2–3 月 World Labs 获 10 亿美元新融资、LeCun 联合创立的 AMI Labs 宣布 10.3 亿美元、Rhoda AI 获 4.5 亿美元 A 轮；6 月 Generalist 宣布 4 亿美元新融资。"
            ],
            [
              "中国具身头部同步放量",
              "上半年星海图连续完成 B 轮（约 10 亿元）与 B+ 轮（约 20 亿元、估值超 200 亿元），银河通用宣布 25 亿元新一轮融资，自变量机器人、极佳视界与帕西尼亦披露十亿级融资。"
            ]
          ]
        ],
        [
          "商业化三连拐点：Pi API beta、现场复盘与二级市场上市",
          "融资之外，2026 年下半年行业首次出现可审计的商业化交付指标：云端微调 API、连续十个月产线复盘与公开市场挂牌。",
          [
            {
              "type": "img",
              "src": "assets/figure-lineup.webp",
              "caption": "从 Figure 01–04 硬件迭代到 Agility 上市、Pi API 开放，产业评估口径正从“单次演示视频”转向可核查交付账本。",
              "source": "https://x.com/adcock_brett/status/2113291696725516506"
            }
          ],
          [
            [
              "云 API 与产线复盘",
              "5 月与 9 月，Dyna Robotics 披露商业现场十个月部署经验并推出 Dyna-2.1 与 Taku 工作流；10 月 13 日，Physical Intelligence 开放 Pi API beta，支持客户上传自有数据、在线微调与托管推理。"
            ],
            [
              "上市与财报验收",
              "8 月优必选披露中期全尺寸具身人形产品及服务收入 5.903 亿元人民币；11 月 5 日，累计商业搬运超 10 万个周转箱的 Agility Robotics 完成业务合并并以代码 AGLT 挂牌交易。"
            ]
          ]
        ]
      ],
      "sources": [
        [
          "2026-01-14",
          "Skild AI · 14 亿美元 C 轮公告",
          "https://www.skild.ai/"
        ],
        [
          "2026-03-10",
          "AMI Labs · 10.3 亿美元融资公告",
          "https://amilabs.xyz/updates"
        ],
        [
          "2026-10-13",
          "Physical Intelligence · Pi API beta",
          "https://www.pi.website/"
        ],
        [
          "2026-11-05",
          "Agility Robotics · AGLT 挂牌交易",
          "https://agilityrobotics.com/"
        ]
      ],
      "links": [
        [
          "discussion-companies.html",
          "整机企业的现场试验与生产验证"
        ],
        [
          "discussion-world-models.html#capital",
          "世界模型专题 · 融资用途与真机披露对照"
        ],
        [
          "companies/index.html",
          "企业专题总览"
        ]
      ],
      "brief": [
        [
          "前序背景",
          "2024–2025 年具身资本主要围绕实验室样机与早期试点下注，缺少公开财报、标准化模型交付接口与长周期现场复盘。"
        ],
        [
          "核心变化",
          "2026 年资本向“物理数据 + 算力 + 世界模型”高度集中，同时交付形态出现模型 API 托管（Pi API）与整机按件/按时产线结算。"
        ],
        [
          "关键实证",
          "Skild 140 亿估值、AMI Labs 10.3 亿与 World Labs 10 亿美元融资落地；Agility 累计搬运超 10 万箱并以 AGLT 上市，优必选中期具身收入 5.903 亿元。"
        ],
        [
          "边界与未解问题",
          "多数巨额融资公告仍未同步披露客户现场的连续无人值守时长、接管率与单位工位回本周期，资本估值与真实产线 ROI 之间仍存在核查缺口。"
        ]
      ]
    },
    {
      "id": "annal-executable-worlds",
      "primary": {
        "id": "P-executable-worlds",
        "date": "2026-11-29",
        "org": "Stanford SVL ／ Demo2Skill ／ Real2Worlds2Real ／ EnRealWorld",
        "title": "可执行世界与物理图式：STRING、Demo2Skill、Real2Worlds2Real 与 EnRealWorld",
        "source": "https://arxiv.org/abs/2611.39251"
      },
      "period": "2026 年 11 月",
      "title": "可执行世界与物理图式：STRING、Demo2Skill、Real2Worlds2Real 与 EnRealWorld",
      "lane": "a",
      "type": "阶段热点",
      "tracks": [
        "sim-deploy",
        "agents"
      ],
      "members": [],
      "lead": "大模型自动生成的 3D 场景视觉上越来越逼真，但机械臂一碰就穿模、拉不开门。2026 年 11 月，四项工作集中攻克“物理可执行性”：Real2Worlds2Real 与 EnRealWorld 用 Agent 校准摩擦齿形并施加破坏性干预体检；Demo2Skill 经接触校准固化技能库；李飞飞、吴佳俊团队的 STRING 则在耦合多物理场中提炼可跨任务迁移的物理图式，凭单段人类视频在 10 项可变形真机任务上取得 50.0% 成功率。",
      "cover": {
        "type": "img",
        "src": "assets/simulation-media/real2sim/string-tshirt-real.jpg",
        "caption": "STRING 在双臂 YAM 与 Sharpa 灵巧手上零遥操执行叠 T 恤（60% 真机成功率）。",
        "source": "https://arxiv.org/abs/2611.39251"
      },
      "sections": [
        [
          "STRING（11 月 29 日）：多物理场仿真与可迁移“物理图式”",
          "现有主流仿真器缺乏纸折痕塑性、面团断裂与气流的统一耦合，程序化技能也容易过拟合到单一场景。",
          [
            {
              "type": "img",
              "src": "assets/simulation-media/real2sim/string-air.jpg",
              "caption": "STRING World 气动—薄壳双向耦合：纸飞机在吹风机气流中受气动力托举离手的时序叠加。",
              "source": "https://arxiv.org/abs/2611.39251"
            }
          ],
          [
            [
              "把接触力暴露给 Agent",
              "STRING World 在同一时钟下耦合刚体、FEM 薄壳、MPM 断裂/颗粒介质与空气动力学，并将接触反力与滑移量直接暴露给 Schema-Thinking Agent，从单段人类视频提炼可跨任务迁移的物理图式（如打绳结迁移至洗牌）。"
            ],
            [
              "零遥操真机突破与代价",
              "在双臂 YAM 配 Sharpa 灵巧手的 10 项可变形与多物理任务（共 200 次）上，STRING 零遥操平均成功 50.0%（无图式裸基线仅 1.0%–2.5%），但在线推演使单回合平均耗时达 7.5 分钟（系鞋带 15.8 分钟）。"
            ]
          ]
        ],
        [
          "从技能固化到物理体检：Demo2Skill、Real2Worlds2Real 与 EnRealWorld",
          "11 月同期三项工作分别打通了“接触校准技能封装”、“摩擦齿形对齐”与“主动破坏性干预验收”。",
          [
            {
              "type": "img",
              "src": "assets/simulation-media/real2sim/r2w-fig.webp",
              "caption": "Real2Worlds2Real：依据真实录像对齐摩擦与齿形参数，将同一残差 RL 算法的真机装齿轮成功率从 12/30 提至 28/30。",
              "source": "https://arxiv.org/html/2611.31098v2#S4.T1"
            },
            {
              "type": "img",
              "src": "assets/simulation-media/real2sim/enreal-fig.webp",
              "caption": "EnRealWorld：由独立 Researcher Agent 施加桌面推落与门扇挡障等物理干预体检，筛除“徒有其表”的仿真资产。",
              "source": "https://arxiv.org/html/2611.36327v1#S4.T4"
            }
          ],
          [
            [
              "Demo2Skill 接触校准",
              "在 MuJoCo 中按实际接触迭代修正腕姿与手指目标，给 Qwen 27B 接入薄壁碗沿抓取技能后，真机拆叠碗由 1/11 升至 8/11。"
            ],
            [
              "物理精度决定真机收益",
              "Real2Worlds2Real 证实缺乏齿形与轴距校准的重建资产会让真机装齿轮跌至 12/30（校准后 28/30）；EnRealWorld 则在 PhysCodeGym 上将构建失败数从 19 降至 6。"
            ]
          ]
        ]
      ],
      "sources": [
        [
          "2026-11-29",
          "STRING · arXiv:2611.39251（Stanford SVL）",
          "https://arxiv.org/abs/2611.39251"
        ],
        [
          "2026-11",
          "Demo2Skill · arXiv:2611.39453",
          "https://arxiv.org/html/2611.39453v1"
        ],
        [
          "2026-11",
          "Real2Worlds2Real · arXiv:2611.31098",
          "https://arxiv.org/html/2611.31098v2#S4.T1"
        ],
        [
          "2026-11",
          "EnRealWorld · arXiv:2611.36327",
          "https://arxiv.org/html/2611.36327v1#S4.T4"
        ]
      ],
      "links": [
        [
          "discussion-simulation.html#string-world",
          "机器人仿真专题 · STRING 与物理校准"
        ],
        [
          "discussion-agents.html#string-agent",
          "具身 Agent 专题 · 物理图式 vs. 技能程序"
        ]
      ],
      "brief": [
        [
          "前序局限",
          "早期 Real-to-Sim 侧重外观渲染逼真，但 RoboSimReady 显示机械臂可达场景里 3,213 次开门尝试仅 89 次拉开，缺乏真实接触几何与多物理场耦合。"
        ],
        [
          "核心机制",
          "引入多物理场求解器、录像对齐摩擦/齿形、独立 Agent 物理干预体检，以及由接触反力提炼的跨任务物理图式。"
        ],
        [
          "关键实证",
          "STRING 零遥操在 10 项可变形真机任务达 50.0%（裸基线 1%–2.5%）；Real2Worlds2Real 装齿轮 12/30 → 28/30；Demo2Skill 拆叠碗 1/11 → 8/11。"
        ],
        [
          "边界与未解问题",
          "STRING 单回合在线推演平均耗时 7.5 分钟且跨任务图式迁移仅在单对任务验证；如何将多物理场推演压缩进实时闭环仍待攻克。"
        ]
      ]
    },
    {
      "id": "annal-human-scaling",
      "primary": {
        "id": "P-human-scaling",
        "date": "2026-09-10",
        "org": "NVIDIA ／ 智元机器人",
        "title": "跨本体与非本体数据缩放：EgoScale、GE-Act 2.0 与 GR00T 2",
        "source": "https://arxiv.org/html/2602.16710v1"
      },
      "period": "2026 年 2–11 月",
      "title": "跨本体与非本体数据缩放：EgoScale、GE-Act 2.0 与 GR00T 2",
      "lane": "a",
      "type": "阶段热点",
      "tracks": [
        "data-scaling"
      ],
      "members": [],
      "lead": "纯靠真机遥操扩到数万小时成本高昂。2026 年三项标志性实证分别从“带动作人类第一视角视频”、“百倍跨本体联合训练”与“零目标任务遥操迁移”回答了数据缩放的真实斜率：NVIDIA EgoScale 采集 20,854 小时人类动作将真机得分从 0.30 拉至 0.71；智元 GE-Act 2.0 在 300 至 30,000 小时四档规模上给出千次真机对照；GR00T 2 在漏斗滤纸任务上凭人手手套示范取得 65% 真机成功率。",
      "cover": {
        "type": "img",
        "src": "assets/scaling/ego5.svg",
        "caption": "NVIDIA EgoScale 图 5：20,854 小时人类第一视角动作预训练下，人手验证损失对数线性下降，真机平均分由 0.30 升至 0.71。",
        "source": "https://arxiv.org/html/2602.16710v1#S3.F5"
      },
      "sections": [
        [
          "NVIDIA EgoScale（2 月）与 GR00T 2（11 月）：用带动作的人类视角喂出真机能力",
          "同样是一小时人类视频，仅含像素与同时记录腕部位姿和手指动作的信息密度截然不同。",
          [
            {
              "type": "img",
              "src": "assets/scaling/ego5.svg",
              "caption": "EgoScale 图 5：按 1,000 至约 20,000 小时五档预训练，验证损失拟合 R² = 0.9983，真机分步得分由 0.30 升至 0.71。",
              "source": "https://arxiv.org/html/2602.16710v1#S3.F5"
            },
            {
              "type": "video",
              "src": "https://research.nvidia.com/labs/gear/gr00t-2/assets/video/xadapt_h2r_filter.mp4",
              "poster": "assets/collection-media/groot2.webp",
              "caption": "GR00T 2：先播放人戴手套与相机示范漏斗滤纸任务，再展示 Dexter 自主操作（20 次测得 65%）。",
              "source": "https://research.nvidia.com/labs/gear/gr00t-2/"
            }
          ],
          [
            [
              "读懂 EgoScale 口径",
              "20,854 小时预训练后真机平均分从 0.30 升至 0.71，但采用分步计分而非整回合独立通过率；单示范迁移实验另配了每种物体 100 条对齐人类轨迹。"
            ],
            [
              "GR00T 2 的“零遥操”前提",
              "漏斗滤纸任务在 Dexter 上未采该任务的遥操示范即达 65%（13/20），但机器人仍需先用任务无关的自由操作数据建立自身观测—动作映射。"
            ]
          ]
        ],
        [
          "智元 GE-Act 2.0（9 月）：300 到 30,000 小时的百倍跨本体缩放实测",
          "相比固定微调预算的 GEN-0，GE-Act 2.0 直接评测不针对单任务微调的联合训练最后检查点。",
          [
            {
              "type": "img",
              "src": "assets/research-media/agibot/ge2-fig.webp",
              "caption": "GE-Act 2.0 图 8：在 100 项操作、每档 1,000 次真机执行下，数据扩百倍使 G1-OP 由 17.1% 升至 44.1%、G2-90D 由 13.4% 升至 31.1%。",
              "source": "https://arxiv.org/html/2609.05588v1#S5.F8"
            }
          ],
          [
            [
              "跨本体同步涨分与单项分化",
              "数据从 300 扩至 30,000 小时，占比过半的 G1-OP 涨 27.0 个百分点，占比不足 2% 的 G2-90D 亦涨 17.7 个百分点；但部分精细技能（如用勺搅水）四档均为 0/10，说明规模并非万能。"
            ]
          ]
        ]
      ],
      "sources": [
        [
          "2026-02",
          "NVIDIA EgoScale · arXiv:2602.16710",
          "https://arxiv.org/html/2602.16710v1#S3.F5"
        ],
        [
          "2026-09",
          "智元 GE-Act 2.0 · arXiv:2609.05588",
          "https://arxiv.org/html/2609.05588v1#A3.T8"
        ],
        [
          "2026-11",
          "NVIDIA GR00T 2 · 人到机器迁移实验",
          "https://research.nvidia.com/labs/gear/gr00t-2/#h2r"
        ]
      ],
      "links": [
        [
          "discussion-scaling.html",
          "机器人数据与训练规模专题"
        ],
        [
          "discussion-data.html#human-only",
          "示范数据专题 · 人类动作迁移"
        ]
      ],
      "brief": [
        [
          "前序局限",
          "纯靠真机遥操扩大语料成本极高，且早期的缩放曲线多依赖离线损失或单机固定微调预算，缺乏跨本体与非本体数据的真机千次实证。"
        ],
        [
          "核心机制",
          "通过带腕部与手部动作的人类第一视角预训练（EgoScale / GR00T 2）以及百倍跨本体联合训练（GE-Act 2.0），检验非本体数据与规模化的边际产出。"
        ],
        [
          "关键实证",
          "EgoScale 2 万小时使真机分步得分 0.30 → 0.71；GE-Act 2.0 百倍数据使 G1-OP 17.1% → 44.1%、G2-90D 13.4% → 31.1%；GR00T 2 漏斗滤纸零遥操 65%。"
        ],
        [
          "边界与未解问题",
          "尚缺固定总采数成本下交换人类视角、手持 UMI 与真机遥操比例的等效换算实验，且部分精细技能在百倍数据下仍为 0/10。"
        ]
      ]
    },
    {
      "id": "annal-rl-fleet-2026",
      "primary": {
        "id": "P-rl-fleet-2026",
        "date": "2026-09-22",
        "org": "智元研究院 ／ Stanford ／ FIND 团队",
        "title": "真机 RL 走向高动态与机群自治：SOP、Real-Time EXPO-FT 与 FIND",
        "source": "https://arxiv.org/html/2609.18207v1"
      },
      "period": "2026 年 1–9 月",
      "title": "真机 RL 走向高动态与机群自治：SOP、Real-Time EXPO-FT 与 FIND",
      "lane": "a",
      "type": "阶段热点",
      "tracks": [
        "rl-rsi"
      ],
      "members": [],
      "lead": "RECAP 证明了 VLA 真机后训练可行，但单机收敛太慢、大模型延迟扛不住高动态任务、无人运行还离不开人复位。2026 年三项代表工作逐一拆解了这三道工程墙：SOP 用 4 机并联将收敛墙钟从 173.6 分钟压至 71.7 分钟；Real-Time EXPO-FT 以慢 VLA 配高频实时编辑，10 分钟无接管将高动态真机任务均值从 42% 提至 97%；FIND 则在 6 小时 456 回合连续自治中首次量化了 6.6% 的物理异常恢复成本账。",
      "cover": {
        "type": "img",
        "src": "assets/rl/expoft-tasks.jpg",
        "caption": "Real-Time EXPO-FT 四项高动态真机任务：转盘动态抓取、托盘平衡球、双臂传物与桌上足球踢球。",
        "source": "https://arxiv.org/html/2609.18207v1"
      },
      "sections": [
        [
          "SOP（1 月）与 Real-Time EXPO-FT（9 月）：压缩墙钟与击穿推理延迟",
          "一边靠多机分布式流式回传压低训练等待时间，一边靠快慢双层拆解解决大 VLA 同步延迟。",
          [
            {
              "type": "img",
              "src": "assets/rl/sop-results.png",
              "caption": "SOP 图 4：4 台并联执行器异步回传经验，使商超补货、折衣与装盒吞吐大幅跃升，达 0.8 成功率墙钟从 173.6 压至 71.7 分钟。",
              "source": "https://arxiv.org/html/2601.03044v1#S5.F4"
            },
            {
              "type": "video",
              "src": "https://pd-perry.github.io/real-time-expo-ft/static/videos/rollout_videos/balance/ours.mp4",
              "poster": "assets/rl/expoft-tasks.jpg",
              "caption": "Real-Time EXPO-FT 真机托盘平衡球：慢 VLA 给先验，轻量高频编辑层在 10 分钟无接管在线预算内稳住滚球。",
              "source": "https://pd-perry.github.io/real-time-expo-ft/"
            }
          ],
          [
            [
              "机群并行加速",
              "智元 SOP 将多台真机轨迹与接管信号实时流式上传云端并异步下发共享 VLA，折衣吞吐从每小时 11 件提至 38–45 件。"
            ],
            [
              "快慢拆分治延迟",
              "斯坦福 Real-Time EXPO-FT 在异步延迟条件下在线微调轻量高频编辑策略，4 项高动态真机任务在 10 分钟无接管预算内均值由 42% 跃升至 97%。"
            ]
          ]
        ],
        [
          "FIND（9 月）：六小时连续自治的真实物理恢复账本",
          "即使任务调度、VLM 0/1 奖励判定与残差更新全部自动化，物理世界本身的边缘状态仍是自治天花板。",
          [
            {
              "type": "video",
              "src": "https://fangyzzz.github.io/FIND.github.io/static/videos/web/find-overview.mp4?v=web2",
              "poster": "assets/rl/find-overview.png",
              "caption": "FIND 10 倍速真机自主练习实录：桌面八项可逆任务循环，独立人工评测均值从 55.0% 升至 71.9%。",
              "source": "https://fangyzzz.github.io/FIND.github.io/"
            }
          ],
          [
            [
              "6.6% 的物理卡滞底线",
              "表 2 完整记下 6 小时 456 个回合：426 个无需干预，其余 30 次人工恢复全来自不可逆物理边缘状态——物体跌至不利姿态 21 次、缠绕 7 次、落出工作空间 2 次。"
            ]
          ]
        ]
      ],
      "sources": [
        [
          "2026-01",
          "SOP · arXiv:2601.03044（分布式多机在线后训练）",
          "https://arxiv.org/html/2601.03044v1#S5.F4"
        ],
        [
          "2026-09",
          "Real-Time EXPO-FT · arXiv:2609.18207",
          "https://arxiv.org/html/2609.18207v1"
        ],
        [
          "2026-09",
          "FIND · arXiv:2609.32069（六小时自治运行记录）",
          "https://arxiv.org/html/2609.32069v1#S4.T2"
        ]
      ],
      "links": [
        [
          "discussion-rl.html#expoft",
          "强化学习专题 · Real-Time EXPO-FT"
        ],
        [
          "discussion-rl.html#rsi",
          "强化学习专题 · SOP 与 FIND 成本账"
        ]
      ],
      "brief": [
        [
          "前序局限",
          "单机分轮离线重训十亿级 VLA 墙钟过长，大模型同步延迟在高动态任务中极易失稳，且少有研究正面核算无人连续运行的物理异常损耗。"
        ],
        [
          "核心机制",
          "多机异步流式在线后训练（SOP）、慢先验叠加高频实时编辑（Real-Time EXPO-FT）以及可逆桌面上的 VLM 闭环自主练习（FIND）。"
        ],
        [
          "关键实证",
          "SOP 4 机并联将收敛墙钟 173.6 → 71.7 分；EXPO-FT 10 分钟无接管将高动态任务 42% → 97%；FIND 6 小时 456 回合将 8 任务均值 55.0% → 71.9%。"
        ],
        [
          "边界与未解问题",
          "算法收敛已明显加速，但 FIND 暴露的约 6.6% 不可逆物理卡滞与 SOP 多机工位补料/接管人力配比，成为无人值守部署的下一道硬约束。"
        ]
      ]
    }
  ]
};
