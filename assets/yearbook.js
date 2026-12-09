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
      "period": "2026 年 10–11 月",
      "until": "9999",
      "name": "虚实对齐、动力学模型与现场作业",
      "note": "X2Real 校准仿真与真机排名，SuperMimic 在可微动力学模型内训 G1；人类视频生成示范、触觉策略与上海门店 24 小时试点同步接受实机检验。"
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
      "type": "里程碑",
      "tracks": [
        "vla",
        "tactile"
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
      "type": "里程碑",
      "cover": {
        "src": "assets/yearbook-media/kiva-1-19.webp",
        "caption": "Kiva 早期仓库照片。橙色移动底盘从货架下方进入。",
        "source": "https://ifr.org/robot-history",
        "type": "img"
      },
      "tracks": [
        "sim-deploy"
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
      "lead": "长期以来，每个机器人实验室只在自家机械臂上采集小数据集，策略换一台机器就失效。2023 年 10 月，Google DeepMind 联合多家机构推出 Open X-Embodiment，首次把数十家实验室的跨本体轨迹统一到同一格式，并用 RT-X 证明：把别家机器人的数据混在一起训练，真的能帮小数据实验室提分。",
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
          "不同机器人的数据混在一起，真的互帮互助吗？",
          "机械臂的关节数、夹爪开度、相机机位各不相同，跨本体预训练的核心悬念是“别家机器的经验会不会反而干扰本地控制”。RT-1-X 在五个数据量较小的实验室场景中，相对各站点仅用本地数据训练的策略平均成功率提高了约 50%。比较这一收益时，看的是同一站点内“联合训练 vs 本地训练”的差值，而非不同实验室间难度各异的绝对分数。",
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
          "统一数据格式之后，跨本体还有哪道墙没翻过去？",
          "Open X-Embodiment 打通了数据格式和联合训练，但物理层的差异并未消失：每台机器的坐标系、控制频率、工作空间与相机布局仍由各自站点决定。实验验证的是“参与预训练的本体能从中受益”；如果换到一台从未在训练集里出现过的新构型或新夹爪，策略能否零样本接管，仍需要单独的目标机微调检验。",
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
      "lead": "在真机上挨个复测十几个大模型耗时数周、根本不可持续，可普通仿真器里的分数又常和真机南辕北辙。2024 年 5 月的 SIMPLER 专门解决“仿真评测不准”的痛点：先用真机实测轨迹校准模拟器的控制响应，再对齐背景光照与物体外观，让仿真里的策略排名与真机高度一致。",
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
          "为什么普通仿真器排不准真机成绩？控制延迟与视觉落差两道关",
          "同样下发一条末端位移指令，模拟臂和真机往往到达时间不同、超调量不同，导致下一帧相机画面完全岔开，误差滚雪球式放大。SIMPLER 先在真机录下参考轨迹做系统辨识，把虚拟臂的动力学响应调到和真机贴合，再用绿幕替换和纹理对齐缩小视觉落差，把评测环境真正变成了可控的对照试验场。",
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
          "仿真分只有真机一半，为什么依然能用来挑出更好的模型？",
          "论文附录表 XI 给出了一个极有启发的结果：在 Google Robot 抓罐任务上，某版 RT-1 真机成功率达 85.3%，校准后的 Isaac Sim 里只有 41.0%——绝对分数明显偏低；但把五个策略版本放在一起比较，虚实两边的 Pearson 相关系数高达 0.973。这说明仿真评测不必苛求绝对分完全相等，只要能保住候选策略的相对排名，就能在研发期高效筛模型。",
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
          "校准不是一劳永逸：换了机械臂或任务族，仍要重新验收",
          "SIMPLER 覆盖了 Google Robot 的四组任务（抓罐、移物、开关抽屉等）和 WidowX 的四组桌面操作（放勺子、叠积木等）。上述 0.973 的高相关性来自同一任务上多个策略版本的横向对照；一旦换到接触动力学更复杂的柔性物体或全新机械臂，仿真排名是否依然靠谱，仍需抽样用真机重新标定。"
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
      "lead": "2024 年 2 月，UMI 用便携式夹爪记录腕部画面、末端轨迹和开口宽度，再训练策略在目标机器人上执行。3 月公开的 DROID 则统一真机平台，在数百个场景采集机器人观测与动作。",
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
          "UMI：同一策略怎样适配真机时序",
          "摆杯实验中，操作员用手持夹爪采集示范，机器人策略预测相对末端位姿和开口宽度。在动态投掷中，控制策略不变，取消延迟补偿后，成功率由 105/120 降至 69/120。",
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
          "DROID：标准化设备进入不同场景",
          "DROID 的 13 家机构在 564 个场景记录约 7.6 万条真机轨迹。与手持数据相比，轨迹包含机械臂执行后的实际状态；采集成本也包括设备搬运、标定与复位。",
          [
            {
              "type": "img",
              "src": "assets/yearbook-media/teaching-droidfig.webp",
              "caption": "DROID 图 1。移动桌承载机械臂与相机，操作者通过手柄控制末端运动。",
              "source": "https://arxiv.org/html/2403.12945v1"
            }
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
      ]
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
      "lead": "2025 年 3 月起，GR00T N1、RoboTwin 2.0 与 RoboCasa365 相继用仿真大规模生成双臂与厨房示范。三组实验共同追问：在哪些任务、配比和杂乱扰动下，合成轨迹真的能提高真机成功率？",
      "cover": {
        "src": "assets/yearbook-media/synthetic-demonstrations-groot-8.webp",
        "caption": "GR00T N1 图 8。团队在实体 GR-1 上测试双手操作，画面取自策略执行过程。",
        "source": "https://arxiv.org/html/2503.14734",
        "type": "img"
      },
      "sections": [
        [
          "双臂交接要同步哪个时刻",
          "单臂 MimicGen 只需围绕单个物体做坐标变换，但双臂交接时，左右两只手各自重定位后容易出现“接物手未到位、递物手已松开”的时序错位。DexMimicGen 先把双臂遥操作示范按操作对象拆成子任务段；换用新物体位置后，将左右手轨迹分别变换到新物体坐标系，并在交接等关键阶段加入同步或先后约束对齐两臂节奏，最后由仿真器实际执行并剔除碰撞或掉落的失败回合。团队用 60 条源示范为 9 项任务生成超过 2.1 万条有效双臂轨迹。",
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
        ],
        [
          "2025 年 6 月 · RoboTwin 2.0 的随机化示范与双臂实机对照",
          "50 项双臂仿真任务共用一套示范生成流程。论文另选四项搬到实体桌面，考察新增的仿真示范在什么条件下起作用。 只给每项任务 10 条干净的真机示范，未见背景的杂乱桌面上，四项平均成功率为 9%。再加入 1,000 条随机化的仿真示范，平均升至 42%。逐项结果并不一致。在熟悉背景的干净桌面上，叠碗从 22% 升到 64%，按铃从 36% 降到 24%。平均收益主要说明合成数据补足了部分环境变化。它还不能回答同样的采集经费如果继续投入真机，能获得多少提升。",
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
          ]
        ],
        [
          "2026 年 3 月 · RoboCasa365 的厨房划分与增加生成轨迹后的负结果",
          "365 项任务共用厨房资产。论文分别改变预训练数据的配比和目标任务的训练流程，两个实验给出了不同方向的结果。 论文表 4 固定下游微调方案。只用 10% 的目标数据时，使用 300 项任务的人工示范预训练，平均成功率为 40.0%。加入 60 项任务的 MimicGen 轨迹后降到 35.9%。在未见过的复合任务上，下降更大，从 32.3% 到 22.7%。作者指出生成轨迹质量参差。实验直接量到的是这两种数据配比的差异，尚未单独分离轨迹质量、采样比例和任务覆盖的影响。",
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
      ]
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
      "lead": "2025 年 7 月的上海世界人工智能大会（WAIC）成为国内具身智能从“走路跳舞”转向“上台干活”的集中检阅场：工业码垛、餐饮制饮、康复协同与触觉灵巧手开始成为展台主角。本年鉴按现场报道、展位资料与企业自述共核实归档 18 条具名参展记录。",
      "links": [
        [
          "atlas.html#waic-2025",
          "本届公司与产品目录"
        ]
      ],
      "sections": [
        [
          "两类典型展品分工：结构化码垛与开放式人机协同",
          "同场亮相的展品体现了截然不同的控制难度：智平方展出工业码垛与冰品饮料服务，码垛的来料和落点由产线工序清晰界定；傅利叶展出的康复训练系统则必须实时顺应使用者的肢体发力与动作节奏。把展品放回各自的任务语境，才能分辨哪些依赖固定工位编排，哪些考验实时交互控制。",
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
          "展台来源分账：区分“现场实拍运行”“展位目录”与“会后通稿”",
          "大型展会中常出现生态联合展示（例如戴盟的 Sparky 1 与 Daimon One 亮相于华为生态展台，因此同时标注产品方与展台方），而他山科技的触觉展品来自现场采访、银河通用则可追至 B616 展位指南。下方归档逐条标明资料出处类型，方便读者区分亲眼所见的动态运行与静态展位披露。",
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
          "看懂展会 Demo 的标尺：看到一次“递饮料”，不等于能连续值守",
          "一次完整的冰品或饮品服务包含供杯、取物、递交与后台补料四个环节。展台围观时拍到一次流畅递交，证明的是当下光照、摆放与预设物件下的动作可行性；而它离真正替代门店值守有多远，仍取决于全天展期里后台人工补料、复位与遥操接管的频率。",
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
      ]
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
            },
            {
              "type": "img",
              "src": "assets/rl/dsrl-overview.jpg",
              "caption": "DSRL 架构对照：冻结原有扩散策略权重，仅训练轻量 RL 策略在噪声潜空间选择初始采样噪声以提升真机成功率。",
              "source": "https://diffusion-steering.github.io/"
            }
          ]
        ],
        [
          "同期对照 · 冻结主干的噪声空间后训练（DSRL）",
          "与 RECAP 按轮重训整张 VLA 权重不同，2025 年 6 月的 DSRL 冻结已训练的扩散或流匹配基座，只用强化学习在潜空间挑选初始噪声。真机适配 π₀ 时，烤面包机任务成功率从随机噪声基线的 5/20 升至 18/20，展示了不改大模型权重时的轻量化后训练路径。",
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
      "type": "里程碑",
      "cover": {
        "src": "assets/yearbook-media/recap-training-14-6.webp",
        "caption": "RECAP 图 5。双臂实验台旁列出了策略可见的相机视角。",
        "source": "https://arxiv.org/html/2511.14759v1",
        "type": "img"
      },
      "tracks": [
        "rl-rsi"
      ]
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
      ]
    },
    {
      "id": "annal-future-state",
      "anchor": "2604.15483",
      "period": "",
      "title": "π₀.₇ 的视觉子目标与复杂指令",
      "lane": "a",
      "members": [
        "2604.15483",
        "K52"
      ],
      "lead": "面对“拿起最大盘子里的水果”这类绕口的长尾指令，直接从语言映射到关节动作的 VLA 经常抓错目标。2026 年 4 月 Physical Intelligence 发布的 π₀.₇ 在中间加了一步“先画出来再动手”：让图像生成模型根据当前画面与指令先画出下一步的视觉子目标图，动作策略再对照目标图去执行，把复杂指令组的真机平均成功率从约 36% 拉升至约 64%。",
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
          "先生成一张“目标画面”，为什么让复杂指令成功率近乎翻倍？",
          "视觉语言理解擅长推理“哪只盘子最大”，而底层动作策略更擅长“把夹爪移到画面中指定位置”。π₀.₇ 把两者拆开：先由图像模型结合当前视野生成包含预期物体与夹爪位置的目标画面，动作专家再对比“现在”与“目标”输出控制指令。报告图 10 用同一动作策略做开关消融：简单指令有无目标图都超 90%，而复杂指令组加上视觉子目标后，平均成功率从约 36% 跳升至约 64%。",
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
          ]
        ],
        [
          "在双臂折衣里，视觉子目标解决了什么歧义？",
          "衣物没有固定几何轮廓，单靠一句“把上衣折好”可以对应无数种折叠顺序和布角抓点。在 UR5e 双臂叠衣演示中，高层模型先画出下一阶段衣物应当铺展或对折成的具体形态，相当于用像素级的空间草图替底层动作策略消除了多模态歧义。不过这也增加了在线图像生成的延迟，如何平衡规划频率与动作节拍仍是后续工程重点。",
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
      },
      "tracks": [
        "world-models",
        "vla"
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
      "lead": "一年之后的 2026 年 7 月 WAIC，展台重心出现明显跃迁：单纯的单臂抓放退居二线，取而代之的是“移动底盘 + 机械臂”的多工序串联，以及普遍标配指尖触觉的手持 UMI 采集硬件。本届共核实归档 54 条具名参展记录。",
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
          "从单点抓取走向多步工序：移动搬运与台面精细操作同场亮相",
          "银河通用演示拆垛、搬运与码放串联，优艾智合展出隙锋与移动机器人协同，乐聚搭建了模拟工厂产线，智元等展台则演示了固定台面上的多步茶艺操作。展品集体从单动作展示转向完整工序流；当然，展期演示验证的是流程连通性，工厂真实节拍与停机率仍需以客户产线验收为准。",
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
          "触觉硬件集体涌向采集端：把“手感”同步录进操作数据",
          "与上届相比，触觉传感器不再只是单独展出的元器件，而是直接装进了数据采集工具：千觉用 XTac-UMI G1 与 VTLA 演示双臂折盒和耳机装配，戴盟推出水果装盒与笔袋收纳数采方案，华威科展出 UMI 触觉夹爪；临界点 AGILINK 现场制作气球玩具的演示，也直观展示了双手在易形变物体上维持稳定夹持对持续接触控制的苛刻要求。（两届归档记录数由 18 条增至 54 条，受各自可核实资料范围影响，不宜直接折算为参展商同比增幅。）",
          [
            {
              "src": "assets/yearbook-media/waic-26-18-11.webp",
              "caption": "临界点 AGILINK 现场制作气球玩具。两只手要在气球形变时维持夹持。新华社记者方喆摄。",
              "source": "https://www.news.cn/photo/20260718/0e1550682c864824bbda0ab73cdb09f9/c.html",
              "type": "img"
            }
          ]
        ],
        [
          "多机协同最容易被忽略的瓶颈：两台设备的交接公差",
          "移动底盘把料箱送到机械臂工位前，听起来只是两段现有能力的拼接，但真正决定连续作业成败的往往是交接界面：底盘停靠的几厘米偏差会直接放大成机械臂末端够不着或抓偏。两台设备同场联动证明了系统集成可行，长期无人值守则取决于上一工序的交付姿态能否稳定落在下一设备的容错窗口内。"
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
      ]
    },
    {
      "id": "annal-one-demo",
      "anchor": "G15",
      "period": "2026 年 7–8 月",
      "title": "上下文学习浪潮：ICRT、HOST、Skild S1 与 GEN-1.5",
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
      "lead": "2024 年的 ICRT 在桌面验证了用一段示范消除目标歧义。到 2026 年 7–8 月，HOST（单段人类视频）、Skild S1（4–8 分钟长任务）与 GEN-1.5（30 秒上下文窗口）相继检验：只给一次示范而不重训，机器人究竟能学会多少？",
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
          "ICRT 与 HOST：从机器人遥操示范到单段人类视频",
          "ICRT 在 Franka 上随机抽取一条示范区分不同目标碗，六项取放平均得分 65.0%（目标条件基线 33.3%）。2026 年 7 月的 HOST 则把上下文输入放宽到单段人类视频，通过专门训练人类视频进度对齐与观测预测，在作者测试集上报告平均 29 秒获取技能、平均成功率 62%。",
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
          ]
        ],
        [
          "Skild S1：4–8 分钟长任务的示范上下文与累计步骤计分",
          "2026 年 8 月公布的 Skild S1 在十万小时预训练配置下测试 4–8 分钟未见长任务，示范上下文条件取得 66% 累计步骤成功率（语言条件为 9%），并估计需约 380 条长示范后训练才能追平该水平。读这组数字时需注意其计分单位为允许失败后人工恢复的“累计步骤”，与独立整项成功率口径不同。",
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
          ]
        ],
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
          "较早的 ICRT 实验让机器人根据示范选择目标碗。取放测试中，仅拿起正确物体得半分，正确放置才得满分。因此，该实验的平均得分与 GEN-1.5 的整项成功率、Skild S1 的累计步骤成功率不能直接并列。若要进一步检验机器人是否学到示范中的具体做法，可以让最终目标相同，只替换路径或子步骤顺序（参见同年 11 月的 Entangle 实验）。"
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
      "sources": [],
      "cover": {
        "src": "assets/icl-study/hostfig.webp",
        "caption": "同期的 HOST 研究使用人类示范视频。GEN-1.5 的笔袋实验另有手持夹爪的动作记录。",
        "source": "https://arxiv.org/html/2607.20033v1",
        "type": "img"
      },
      "tracks": [
        "icl"
      ]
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
      "lead": "2026 年 9 月起，Robocurve、RoboDojo 与 Embo-Harness 直接向 GPT-6 Astra 等前沿通用模型提供相机画面与末端运动接口，不再限于调用预写技能；随后的 Mecka WetLabs（538 次真机试验）与 InSync 则进一步检验模型自报完成的可靠性，以及如何用执行走偏信号反向训练规划器。",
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
          "真机诊断与推理开销对照：RoboDojo 与 Robocurve",
          "在 RoboDojo 的真机评测中，设备受损后作者提前终止试验。保留的 33 次诊断覆盖 12 项任务，只有一次叠碗完整成功，各任务留下 1–4 次试验；停止规则改变了任务与初态的取样，1/33 适合描述保留记录，难以作为总体成功率估计。同期 Robocurve 则在桌面取碗等双任务上并列记录不同前沿模型的真机执行与推理开销。",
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
          ]
        ],
        [
          "2026 年 11–12 月 · Embo-Harness、Mecka WetLabs 与 InSync 的边界检验",
          "11 月的 Embo-Harness 在真机叠块（4/5）与装水果（3/5）上跑通直接编排，但在洗碟和插花仍为 0/5。同月 Mecka WetLabs 在两套 YAM 双臂上汇总 538 次真机试验：Astra 6.2 完整成功 83/180（46.1%），且自报完成中人工确认成功占 76/94（80.9%），暴露了完成判定的校准缺口。12 月的 InSync 则将冻结 π₀.₅ 执行后的状态偏差归因到对应规划回合，把 EB-ALFRED 仿真成功率从标准 GRPO 的 72.7% 提至 83.7%。",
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
      ]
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
      "lead": "2026 年秋季，“递归自我改进（RSI）”成为具身领域最炙手可热的新词——机器人能否在部署后自己总结失败、越用越强？把同期涌现的 RoboRSI、SmoothRL、EmbodiRSI 与 PyRUA-REAL 拆开看，各家其实走了两条完全不同的路：一派冻结权重、把经验写成可复用的“技能程序”，另一派则把纠错轨迹写回“策略参数”。",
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
          "两条分叉路线：把经验存成“技能程序”，还是写回“模型参数”？",
          "9 月 RoboDojo 同期涌现出截然不同的机制：穹彻智能的 RoboRSI 让多个 Agent 迭代改写技能代码并设验证门，11 月的 PyRUA-REAL 也把真机探索中摸出的有效交互固化成可重复调用的技能程序；星尘智能的 SmoothRL 则走参数更新路线，在异步动作块控制中只拿实际执行过的片段做策略强化学习。读这类秋季密集发布时，也需把论文公开、榜单活动与初创公司工商设立分账核对。",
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
          "仿真两轮爬坡之后，真机适配的收益怎么拆解？",
          "9 月 30 日公开的 EmbodiRSI 在三个场景、14 个子任务上演示了典型的闭环：监测器定位失败环节后，在重建仿真场景中生成恢复轨迹供下一轮更新，两轮模拟迭代将平均成功率从 50.4% 推升至 83.5%；随后结合少量真机轨迹做实机适配，两种配置分别测得 75.0% 和 83.1%。前一条曲线检验的是模拟闭环，后两者则反映虚实混合适配后的真机表现。",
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
          "怎样辨认一轮更新是真的“长本事”，而不是“背答案”？",
          "无论是改程序还是改权重，要检验多轮迭代有没有产生真正的复利，必须先问清三件事：下一轮测试有没有换新布局和初态（防止反复背同一道题），失败后的物理复位和坏样本筛选是不是靠人暗中兜底，以及移走本轮历史记忆、换回旧版快照时收益是否仍在。只有经得起重置和盲测，才算跨出了自我改进的第一步。",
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
      ]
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
      "lead": "当大量操作策略密集发布，纯真机逐项复测已难以为继。从 2025 年底的 PolaRiS 到 2026 年的 GE-Sim 2.0、SimFoundry、World Labs 与 X2Real，行业集中攻关“如何从实景重建或生成闭环环境，并让模拟排名与真机对齐”。",
      "cover": {
        "src": "assets/yearbook-media/site-simulation-x-6.webp",
        "caption": "X2Real 任务库中的微波炉操作场景。开门、放入物体与关闭炉门可以分别检查。",
        "source": "https://x2robot.com/pages/x2real_en/",
        "type": "img"
      },
      "sections": [
        [
          "2025 年 12 月 · PolaRiS：外观与碰撞几何重建下的策略排名核对",
          "相机拍到的画面、物体的碰撞边界和策略的适配方式，都可能改变模拟排名。PolaRiS 用相同条件下的真机试验核对这种排名。 PolaRiS 用短视频重建桌面，以 3D Gaussian Splatting 保留相机所见的外观，再为可移动物体配置碰撞几何。DROID 平台上的每个环境、每个候选策略都做 20 次真机试验。作者还在与目标环境分开的 15 个模拟环境中采集示范，给策略做少量仿真与真实数据联合微调。论文报告跨环境平均相关系数约为 0.90。这里应记录候选策略是否经历了这种微调，因为面向陌生模拟画面的适应本身就会改变排名。",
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
          "2026 年 5–6 月 · GE-Sim 2.0 与 SimFoundry：生成式闭环与抽屉初态干预",
          "闭环评测需要模拟策略的下一次观测。智元同时生成多相机画面和机器人状态，再把两者交回策略产生下一段动作。 图 10 将真机与模拟的二元成败交叉统计。假成功与假失败都使对角线外的计数增加；两种错误即使数量相同、在平均成功率中互相抵消，在逐回合矩阵中仍清晰可见。 同期的 SimFoundry 则在重建抽屉中复测 π₀.₅：同一策略完成“把笔放进杯子”和“把笔收进抽屉”，虚实成绩在两项任务上有明显不同。",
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
          ]
        ],
        [
          "2026 年 7 月 · World Labs：从现场影像到可交互训练场景",
          "7 月 28 日，World Labs 公布 real-to-sim-to-real 工作流，将实景重建、模拟训练和返回机器人的流程放在一起。本文以 PolaRiS 团队公开的实验布置图和评测录像为对照，说明从场景外观到可交互物体还需要哪些步骤。 重建的场景要提供机器人相机的视角，也要使物体对抓取、推动等动作产生响应。能从另一角度渲染桌面，尚不能决定接触后物体如何移动。以另一个公开了重建细节的项目 PolaRiS 为例，研究者把固定背景保留在重建图像中，再单独加入可以抓取和碰撞的物体。下图展示这一步的编辑界面。",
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
      ]
    },
    {
      "id": "annal-parallel-simulation",
      "anchor": "K28",
      "members": [
        "K28"
      ],
      "period": "",
      "title": "Steel 刚体求解器的并行吞吐测试",
      "lead": "用 GPU 并行仿真训练强化学习策略时，一张显卡上同时跑数千个机器人环境，物理求解器往往成了拖慢整个研发周期的算力瓶颈。2026 年 11 月 Skild AI 与 NVIDIA 联合发布接入 Newton 引擎的刚体求解器 Steel，在同款高端显卡上把单步物理推进速度较 PhysX 平均拉快了 3.8 倍。",
      "lane": "i",
      "type": "阶段热点",
      "sections": [
        [
          "同一张 Blackwell 显卡上，3.8 倍加速具体测了哪一段？",
          "双方在单张 RTX PRO 6000 Blackwell 上同台对比刚体物理求解吞吐，允许各求解器自选最优并行批量：在 20 项单任务刚体测试中，Steel 有 19 项快于 PhysX，吞吐量之比的几何平均达到 3.8 倍，并支持在同一批并行环境中混跑不同机器人构型与接触点数。",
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
          "物理求解快了 3.8 倍，为什么训一个视觉策略不会直接快 3.8 倍？",
          "纯刚体步进只是完整强化学习训练闭环里的一环。一旦切到需要多视角相机图像的视觉操作任务，光栅化/光线追踪渲染、大模型策略前向推理、反向传播与环境重置都会吃掉大量显存和墙钟时间。Steel 显著解开了纯物理计算的锁，但端到端训练能缩短多少小时，仍取决于渲染与策略算力能否同步提速。",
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
      },
      "tracks": [
        "sim-deploy"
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
      "lead": "走出围栏工厂和实验室桌面，营业中的药房与便利店同时出现来往顾客、紧挨的货架和五花八门的软硬商品，是对人形机器人真实泛化能力的严苛考场。2026 年秋，银河通用在老百姓大药房推进人机协作拣货，智元则披露六台 G2 在上海便利店连续 24 小时作业、完成 1,730 项任务的实测记录。",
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
          "两类真实门店分工：药房协同拣货与便利店全天补货",
          "9 月 28 日银河通用披露老百姓大药房门店的协作拣货落地，11 月 6 日智元披露上海便利店的连续运行记录（此前于 10 月 29 日公布 GO-3 Preview 基准）。便利店补货要求机器人先扫视货架识别空缺，再准确抓取对应商品上架并避开过道行人。需要留意的是，目前公开材料尚未把门店里的每一次动作逐条绑定到具体模型版本号，线上榜单分也独立于门店考核。",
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
          "6 台 G2、24 小时 1,730 项任务、4 台通过考核：怎么读这组数字？",
          "按智元披露，11 月 2–3 日的 24 小时试验中，六台 G2 合计完成 1,730 项任务（涵盖货架作业、台面清洁与顾客互动），其中四台达到单机考核标准。这组数据难得地暴露了真实部署里的单机稳定性差异——同款机型在真实门店中并非台台表现一致，且 1,730 项是机群总计，尚不含店员补料与远程介入的时间。",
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
          ]
        ],
        [
          "从“能跑 24 小时”到“门店愿意买单”，还差哪一笔工时账？",
          "门店试点证明了整机在开放商超环境里已具备连续作业能力，但任务总数会随客流高峰、补货频次与任务拆分粒度剧烈波动。真正决定商业复制速度的，是在同一时间窗口内把理货、倒伏商品扶正、异常件转人工和远程接管工时全部扣掉后，机器人相对原有店员究竟净省下了多少人力成本。",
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
      "type": "里程碑",
      "cover": {
        "src": "assets/yearbook-media/store-pilot-24-20.webp",
        "caption": "上海便利店试验现场。G2 面向货架作业，画面取自智元发布的试验记录。",
        "source": "https://www.agibot.com/news/newsroom/post-134",
        "type": "img"
      },
      "tracks": [
        "sim-deploy"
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
            },
            {
              "type": "img",
              "src": "assets/research-media/touch/tip-1.webp",
              "caption": "TipDex-VTLA 模型架构：2 Hz 慢支路（VLM + 视觉可靠性估计 VASE）配合 30 Hz 快支路，由 TACE 比对预测触觉与实测触觉偏差并对缓存动作流做门控残差修正。",
              "source": "https://arxiv.org/html/2611.25683v1"
            }
          ]
        ],
        [
          "视触觉长任务与弱光纠偏：N₀-VTLA 与 TipDex-VTLA",
          "同期多条视触觉策略路线从不同维度检验接触信号的实机作用：7 月的 N₀-VTLA 利用实机轨迹联合训练触觉预测与离线策略，覆盖折毛巾、装包与折纸箱等长程柔性操作；11 月的 TipDex-VTLA 则专门测试照明骤暗等视觉扰动，在相机画面失效时依靠 30 Hz 指端触觉校验维持夹持。",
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
      "lead": "纯仿真榜单分数接近饱和后，研究者开始从两个方向重构操作基准：LIBERO-Plus 通过视角与布局扰动检验原分数是否依赖捷径线索；RoboDojo 则将 42 项仿真任务与 18 项真机双臂任务放进同一套分层评测框架。",
      "cover": {
        "src": "assets/yearbook-media/robodojo-26-8.webp",
        "caption": "RoboDojo 图 2。仿真与真机录像按任务分组排列，叠碗可以在两边分别测试。",
        "source": "https://arxiv.org/html/2607.04434v1",
        "type": "img"
      },
      "sections": [
        [
          "2025 年 10 月 · LIBERO-Plus：视角与布局扰动后，原策略为何失效？",
          "LIBERO-Plus 沿用 LIBERO 的机械臂和动作接口，改变视角、物体布局或照明等条件，检查原任务成功率依赖哪些线索。 镜头移动会同时改变夹爪、把手与桌边的投影。作者报告，部分模型在改变视角或手臂初态后从约 95% 跌到 30% 以下。宜先在同任务、同策略下比较原始和扰动布局，再追查伸手、接触、拉动分别在哪一步失效。",
          [
            {
              "src": "https://sylvestf.github.io/LIBERO-plus/static/videos/case_study/light/2025_09_11-14_40_49--openvla_oft--episode=153--success=False--task=put_both_moka_pots_on_the_stove_light_11.mp4",
              "caption": "照明扰动下，OpenVLA-OFT 未能把两把摩卡壶都放上炉灶。",
              "source": "https://sylvestf.github.io/LIBERO-plus/",
              "type": "video",
              "poster": "assets/simulation-media/plus-light.webp"
            }
          ]
        ],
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
      ]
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
      },
      "tracks": [
        "sim-deploy",
        "data-scaling"
      ]
    },
    {
      "id": "annal-dreamgen",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "DreamGen 从生成视频估计机器人动作",
      "lead": "物理仿真器搭一个新厨房要耗费大量美术与建模人力，能不能直接让视频生成大模型“脑补”出机器人操作录像，拿来训练策略？2025 年 5 月 NVIDIA 提出的 DreamGen 走通了“生成视频 → 反推动作标签 → 训练真机策略”的流水线，让机器人得以学习视频里见过、但真机从未遥操过的新任务。",
      "sections": [
        [
          "视频模型只有像素没有关节角：怎么把一段“假录像”变成训练数据？",
          "与物理仿真器自带精确关节指令不同，视频扩散模型只能输出一帧帧画面。DreamGen 先用少量机器人录像微调视频模型，让它根据初始照片和语言指令生成诸如“打开笔记本电脑”的操作视频；再用独立的逆动力学模型（或潜动作模型）从相邻画面的像素变化里反推出每一步的机器人动作，从而拼出成规模的合成示范训练集。",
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
          "画面里屏幕打开了，真机就能掀开盖子吗？像素真实与物理可行的落差",
          "生成视频最容易露馅的地方在物理接触：画面里夹爪轻轻一碰笔记本屏幕就顺滑弹开，但真实世界里夹爪必须精准卡住屏幕边缘、并施加足够扭矩克服铰链阻尼。因此合成示范的质量高度取决于视频是否符合物理常识、以及逆动力学反推的动作能否与接触瞬间对齐，最终仍需看训练出的策略在真机上的实际完成率。",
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
      },
      "tracks": [
        "world-models",
        "data-scaling"
      ]
    },
    {
      "id": "annal-industreal",
      "period": "2023 年 5 月",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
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
      ],
      "tracks": [
        "sim-deploy",
        "rl-rsi"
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
      "lead": "真机采数据慢、标坐标更贵，能不能完全用模拟器合成图像训练视觉网络，再直接搬到现实世界？2017 年 3 月相继发表的两项奠基性工作打开了 Sim2Real 的大门：OpenAI 用“域随机化”让合成图像训出的定位网络零样本上真机，伯克利 Dex-Net 2.0 则用合成深度图与物理接触解析指标训出通用抓取评分器。",
      "sections": [
        [
          "域随机化：把仿真画得“千奇百怪”，为什么反而能迁移到现实？",
          "传统思路追求把仿真渲染得尽可能逼真，但细微的材质和光照误差仍会让神经网络在真机上失效。Tobin 等人反其道而行：在模拟器里剧烈随机化物体纹理、颜色、打光与相机机位，让模型学会忽略表面干扰、只抓住几何本质，最终不经微调就在真机相机上完成物体定位。这一步验证的是视觉定位迁移，夹爪接触与抓取稳定性尚未纳入考验。",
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
          "Dex-Net 2.0：先用物理力学算抓取质量，再把评分搬上真机夹爪",
          "相较于只做视觉定位，UC Berkeley 的 Dex-Net 2.0 直接面向真实抓取：研究者从大量三维物体模型生成合成深度图，用解析接触力学给成千上万个候选抓点打质量分，训练出抓取质量神经网络（GQ-CNN），再在实体平行夹爪上执行高分抓取。这一闭环把视觉误差、定位误差与接触打滑一起放进了真机验收。",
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
      },
      "tracks": [
        "sim-deploy",
        "data-scaling"
      ]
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
      "id": "annal-calvin",
      "period": "",
      "lane": "a",
      "members": [
        "2112.03227"
      ],
      "type": "阶段热点",
      "title": "CALVIN 的五步语言指令链",
      "lead": "单项“抓起积木”做得再好，放到真实场景里往往一连串做五件事就在第二步崩盘。2021 年底发布的 CALVIN 是最早专门拷问“长程语言指令链”与“跨场景泛化”的桌面操作基准：机器人必须在同一张工作台上连续听懂并完成五条指令，上一步留下的残局直接就是下一步的起点。",
      "sections": [
        [
          "ABC 三个环境训练、D 环境考试：把长程执行和视觉泛化绑在一起考",
          "CALVIN 在工作台上集成了滑门、抽屉、灯光开关与彩色积木，定义了 34 种基础技能。最经典的 ABC→D 协议在三个不同桌面纹理和物体布置的场景里提供训练数据，把完全未见过的场景 D 留作考场，要求固定单臂 Franka 连续读入五条自然语言指令并接续完成，直接检验策略能否扛住环境外观变化。",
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
          "连续五步怎么计分？看平均链长，更能暴露误差累积",
          "官方评测跑 1,000 条五步指令链，分别统计连续完成第 1 至第 5 步的比例并汇总出平均链长（满分 5.0）。如果机器人在前四步都对了、第五步失败，前四档依然得分；但只要第一步把滑门没推开或积木撞歪，后面四步就会全军覆没。这种串联计分让“单步 80% 成功率在五步后只剩 33%”的复利衰减无处遁形。",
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
      },
      "tracks": [
        "sim-deploy"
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
      "lead": "机器人学会了一批桌面任务后，再学新任务能不能越学越快、同时不把老本事忘光？2023 年发布的 LIBERO 用一套固定单臂仿真平台拆出空间、物体、目标和长程四个套件，成为此后两年几乎所有 VLA 论文（OpenVLA、π₀、SimpleVLA-RL 等）必跑的通用试金石。",
      "sections": [
        [
          "四个套件各考什么？看清训练与留出边界，分数才可比",
          "LIBERO 把迁移能力精细拆解为四个子集：Spatial 固定物体、专考空间关系变化；Object 固定动作、专考换新物体；Goal 固定物体布局、专考换语言目标；LIBERO-100 则分出 90 项预训练任务和 10 项长程任务（LIBERO-Long）。由于各套件难度差异悬殊，引用或对比 LIBERO 均分时，必须核对模型究竟用了哪些套件预训练、哪些任务留作测试。",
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
          "为什么各篇论文的 LIBERO 分数快卷到 99%，真机却仍难落地？",
          "LIBERO 靠读取仿真器内部的精确状态谓词（例如碗的坐标是否落在盘子区域内）判定成败，默认每任务 50 条示范、测试 20 回合。固定相机视角、无真实接触打滑加上有限的初始布局，使大模型很快在原版套件上刷到 95%–99% 的近满分，这也直接催生了后来引入视角与光照扰动的 LIBERO-Plus 等抗作弊基准。",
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
      },
      "tracks": [
        "sim-deploy"
      ]
    },
    {
      "id": "annal-supermimic",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "里程碑",
      "title": "SuperMimic 在学习的动力学模型内训练 G1",
      "lead": "人形机器人做高动态全身动作，传统做法是在物理模拟器里用 PPO 跑上亿步试错。SuperMimic 换了一条更省步数的路：先用模拟器数据学一个可微动力学模型，训练策略时直接把跟踪误差沿 32 步预测轨迹反向求导传回控制网络，用约 1/64 的模型模拟步数就达到了 PPO 的最佳训练回报，并成功迁移到宇树 G1 真机翻滚。",
      "sections": [
        [
          "为什么学了可微动力学模型，就能省掉海量试错？",
          "标准无模型强化学习（PPO）不知道环境物理导数，只能靠大量随机采样猜梯度。SuperMimic 先在 MuJoCo Warp 中采集带噪声的状态转移，用连续 8 步训练出一个可微神经网络动力学模型；随后固定动力学参数，让控制策略在其中展开 32 步轨迹并直接沿物理预测反向传播误差。部署时则完全抛开动力学模型，G1 读取参考动作与本体状态直接输出关节目标。"
        ],
        [
          "1/64 的模拟步数，省的是哪一段开销？",
          "论文图 5 左图比较不同并行环境数下的仿真吞吐，右图在同一个所学动力学模型内对比采样更新的 PPO-WM 与沿轨迹求导更新：达到前者最佳训练回报时，求导法仅用了约 1/64 的模型内模拟步数。读这组加速比时需记住，分母统计的是所学模型内的推演步数，前期采集数据拟合动力学模型的开销需单独计入。",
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
          "搬到户外林地真机翻滚，还能复现吗？",
          "室内平整地面与户外草地、海湾支撑面的足底摩擦和触地冲击差异很大。作者公开了宇树 G1 在海湾边与户外林地连续翻滚并恢复站姿的真机原片，直观验证了所学跟踪策略在真实接触下的抗扰动能力；不过论文未披露各地面条件下的重复试验成功率，单段录像还不能直接换算为户外可靠性统计。",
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
      },
      "tracks": [
        "world-models",
        "rl-rsi"
      ]
    },
    {
      "id": "annal-ramp",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "GigaBrain-0.5M* 以未来状态和价值估计训练策略",
      "lead": "真机强化学习如果只靠终局成败打分，长程任务里很难知道中间哪一步做对了。2026 年 2 月极佳视界提出的 GigaBrain-0.5M*（RAMP）在自主采样与人工纠错之外，引入世界模型预测未来视觉状态与任务价值来指导策略更新，在同一骨干上将包装与浓缩咖啡的真机成功率较 RECAP 基线拉高约 30 个百分点。",
      "sections": [
        [
          "加入世界模型预测后，RAMP 在同骨干上多赢了什么？",
          "RAMP 把世界模型对“下一步画面长什么样”和“离完成还有多远”的预测直接喂给动作策略，再配合真机自主回合与人工接管迭代训练。论文图 15 在同一 GigaBrain-0.5 骨干上复现 RECAP 对照，在纸盒包装和浓缩咖啡任务上，完整 RAMP 流程的真机成功率高出约 30 个百分点。这一结果检验的是整套训练闭环的综合收益。",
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
          "未来预测与人工纠错，各自贡献了多少？",
          "当机器人在真机上跌入难以自行恢复的状态时，操作员会中途接管，这些纠正轨迹和世界模型预测信号一起进入后续训练。由于完整流程同时改变了训练信号来源与采样过程，若要精确剥离“预测未来图像”单独带来的增益，还需在固定纠正数据和采样预算的条件下做单变量消融。",
          [
            {
              "type": "img",
              "src": "assets/world-models/giga-ramp.webp",
              "caption": "GigaBrain-0.5M* 图 2。下排记录人工接管和轨迹再训练在 RAMP 中的位置。",
              "source": "https://arxiv.org/html/2602.12099v1"
            }
          ]
        ],
        [
          "后续延续 · GigaBrain-0.7 的 System 3 实时执行对照",
          "同一团队随后在 GigaBrain-0.7 中进一步把未来视觉子目标与任务价值信号（System 3）直接接入实时执行回路。以下两段精细操作对照录像来自 0.7 版本发布，用于直观观察加入子目标与价值指导后的动作差异；它与 0.5M* 论文图 15 属于不同版本，评测口径须分别核对。",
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
      ]
    },
    {
      "id": "annal-entangle",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "Entangle 用指定路径检验人类视频示范",
      "lead": "同样是给机器人看一段人类操作视频，机器最后把杯子拿到手了，就真的学会了示范里的“做法”吗？2026 年 11 月清华等团队发布的 Entangle 把“完成目标”和“遵循指定路径”拆开计分，用 21,269 对同步人机录像证明：只有训练时做严格的轨迹级配对与同任务负样本对比，机器人才能按人类示范从指定一侧绕障取杯，而不是只记住了终点。",
      "sections": [
        [
          "目标相同却走错路线扣 30 分：配对一乱，手法立刻丢光",
          "取杯任务中人类故意从左侧开口绕过障碍，机器人若图省事从右侧拿到同一只杯子，虽然终态正确，仍因违背指定路径扣 30 分。作者做了一组极具说服力的消融：保持训练用的机器人动作标签完全不变，只把配对的人类视频换成同一任务的另一条录像重新训练，六项真机任务的平均过程分立刻从 83.5 暴跌至 41.3，指定通道避障更是从 62 分跌至 8 分。这说明普通“任务名对齐”只能教目标，教不出具体手法。",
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
          "两万多对精确对应的人机录像怎么来？",
          "为了让人类视频和机器人动作在目标、接近方向和接触时序上逐帧咬合，团队先录下机械臂操作，再让操作者对着回放画面在原场景重演一遍，共覆盖 635 项任务、21,269 对记录（其中约 5,300 对来自真人重演，其余由合成生成并严格过滤时序偏差）。训练时把同一任务的另一条路线当作负样本，强迫策略保留两种做法之间的细微差别。",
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
      },
      "tracks": [
        "icl"
      ]
    },
    {
      "id": "annal-trex",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "T-Rex 在动作段执行中引入指尖反馈",
      "lead": "灵巧手翻书页时，指腹刚压上纸面就把相机最需要看的纸边挡了个严严实实；而传统 VLA 一次吐出 16 步动作块，执行中途既看不清又改不了。2026 年 6 月发布的 T-Rex 让策略在动作段尚未播完时，每隔 4 步读取一次指腹形变与六轴力信号实时修正余下动作，把六项真机精细接触任务的平均阶段分从纯视觉的 42 分提至 65 分。",
      "sections": [
        [
          "动作块播到一半发现纸没翘起：每隔 4 步用指尖力实时纠偏",
          "翻页时，腕部相机被手指完全遮挡，根本看不出一页纸有没有被搓起来。T-Rex 仍生成 16 步动作块以保持连贯性，但不在执行完前当“瞎子”——而是在第 0、4、8、12 步异步读取最新指尖形变与六轴力读数，动态改写后续未执行的动作。六项真机任务（各测 16 次）按完成阶段折算百分制：完整系统 65 分，关闭段内异步更新降至 60 分，去掉触觉输入则跌至 42 分。"
        ],
        [
          "为什么把触觉力直接拼进 VLA 输入反而会掉分？",
          "许多人以为只要把十根手指的六轴力传感器读数直接拼进 π₀.₅ 的状态输入就能变强，但作者实测发现这种粗暴拼接反而让 12 项任务的平均阶段分从 17 暴跌到 6——高频力信号与低频视觉表征失配，会直接干扰预训练权重。T-Rex 的价值正是把触觉解耦进段内异步修正模块，在不破坏视觉先验的前提下把接触反馈用起来。",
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
      "cover": {
        "src": "https://tactile-reactive-dexterous.github.io/figures/teaser_full.mp4",
        "type": "video",
        "caption": "T-Rex 真机演示，平台为 Dexmate Vega-1 与 Sharpa Wave 灵巧手。翻页任务依次记录指尖接触纸面、搓起纸边与翻过单页。",
        "source": "discussion-tactile.html#tactile-trex",
        "poster": "assets/research-media/nvidia/trex-flip-page.webp"
      },
      "tracks": [
        "tactile"
      ]
    },
    {
      "id": "annal-rdt2",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "里程碑",
      "title": "RDT2 用手持示范部署两款协作臂",
      "lead": "如果用人手拿着廉价 UMI 夹爪到处采数据，能不能训出一套不用微调就直接上真机机械臂的零样本策略？2026 年 2 月 RDT2 用近百套手持 UMI 在一百多个家庭与办公场景采了超过一万小时示范，验证了“只输出夹爪笛卡尔位姿与开度”，就能把同一基础模型零样本部署到 UR5e 和 Franka Research 3 两款不同协作臂上。",
      "sections": [
        [
          "一万小时手持 UMI 数据，怎么跨过两款不同机械臂？",
          "真机遥操昂贵且受限于固定场地，RDT2 把采集端彻底换成便携的手持 UMI 夹爪，在百余个真实室内场景积累了逾万小时腕部视角示范。部署时，模型只预测夹爪相对笛卡尔位姿与开合度，底层的 UR5e 用位姿伺服跟踪、Franka Research 3 用笛卡尔阻抗跟踪——把本体运动学差异甩给各机械臂自带的底层控制器。论文另列混入真机数据的后训练版本，零样本与微调成绩须分开读取。",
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
          "统一末端接口之后，硬件上还有哪些绕不开的门槛？",
          "软件层面统一了末端位姿接口，并不意味着“换任何机械臂都能即插即用”。部署前两款臂仍需精准标定工具中心点（TCP）和腕部相机外参，并且示范中的手腕翻转路径必须落在目标机械臂的关节限位与工作空间内——人手极其灵活，而机械臂靠近桌边时稍不留神就会触及奇异点或行程极限。",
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
      },
      "tracks": [
        "data-scaling"
      ]
    },
    {
      "id": "annal-hand-data",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "小米 Robotics-1 的手持示范与真机数据",
      "lead": "2025 至 2026 年，行业竞相把操作数据集推向“十万小时”量级，但各家统计口径截然不同。小米 Robotics-1 明确拆分披露了两种来源的时长——超过 10 万小时便携 UMI 手持示范与超过 7,200 小时自采真机数据——直观揭示了当前大模型训练的“轻采集扩规模 + 真机数据保对齐”混合范式。",
      "sections": [
        [
          "样本数、十万小时手持数据与真机时长，三本账怎么对？",
          "早期智元在 2024 年 12 月以“百万级真机样本”汇报规模；小米 Robotics-1 则改以小时计量，同时列出逾 10 万小时 UMI 手持示范与逾 7,200 小时真机数据，并在下游少量示范适配实验里另算目标任务的真机采集时长。三者分别衡量“轨迹条数”“混合预训练总时长”和“落到新工序的现场预算”，横向比较各家数据壁垒时不能直接混为一谈。",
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
          "十万小时手持数据，能不能替代目标机现场采数据？",
          "手持夹爪把跨场景采集成本压低了一个量级，非常适合用来学视觉泛化和通用抓取先验；但一旦落到具体双臂装手机盒这类接触敏感工序，夹爪标定偏差、控制延迟和工件初态仍会造成落差。要科学衡量“多采十万小时手持数据到底值不值”，必须在同一目标任务上固定真机微调预算，单独观察手持预训练带来的净增量。",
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
      },
      "tracks": [
        "data-scaling"
      ]
    },
    {
      "id": "annal-rlt",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "RL Token 在插接的关键阶段优化动作",
      "lead": "对已经能做成功的插接任务，通用 VLA 往往动作缓慢、在接触前反复犹豫。2026 年 4 月 Physical Intelligence 提出的 RL Token 冻结十亿级 VLA 权重，将其高层视觉语言表征压缩为一个紧凑向量，再配一个轻量在线强化学习控制器专攻接触关键阶段——在不改大模型的条件下，把插网线关键阶段的执行速度提高到原来的约三倍。",
      "sections": [
        [
          "为什么要把计时收窄到“接触关键阶段”？",
          "插网线、拧螺钉这类任务里，伸手靠近与最后对孔插紧的难度截然不同。前作 RECAP 统计的是整件任务的每小时吞吐，而 RL Token 专门切出接触前后的关键片段做在线强化学习：插网线中基础 VLA 本就几乎都能插进，RL Token 的核心收益不是拉高成功率，而是把关键阶段速度提至约三倍。文中报告的 5 分钟有效机器人数据已扣除复位开销，对应约 40 分钟的现场操作时间。",
          [
            {
              "src": "assets/rl/recap.webp",
              "caption": "对照基准（前作 RECAP 图 9）：按整项任务计每小时合格件数；下文 RL Token 的网线插接则将计时收窄至接触关键阶段。",
              "source": "https://arxiv.org/html/2511.14759v1",
              "type": "img"
            }
          ]
        ],
        [
          "冻结大 VLA、外挂快头，能省下什么又受限于什么？",
          "在线训练期间大 VLA 权重完全固定，只更新读取紧凑表征、本体状态与参考动作的小型 actor/critic，既免去了重训大模型的算力与遗忘风险，又能以更高频率响应接触变化。但这也意味着整套系统依赖人工切换关键阶段与终局打分，且先前抓取或抬升阶段的失误仍会拉低完整流程的最终成功率。",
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
      },
      "tracks": [
        "rl-rsi"
      ]
    },
    {
      "id": "annal-hil-serl",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "里程碑",
      "title": "HIL-SERL 在精密装配中采集接管轨迹",
      "lead": "真机强化学习曾因动辄需要数十万次试错而难以走出抓物料箱。2024 年的 HIL-SERL 给出了突破性的工程方案：从 20 条人工示范起步，允许操作员在机器人即将出错时实时接管，仅用 1.5 小时真机在线训练，就在毫米级内存条插接任务上将成功率从行为克隆的 29% 拉到 100%，单次周期从 8.3 秒压至 4.8 秒。",
      "sections": [
        [
          "20 条示范加人工接管，怎么在 1.5 小时内学会插主板？",
          "精密装配里，盲目探索极易卡死或撞坏工件。HIL-SERL 让策略读取双腕图像、末端运动与力反馈，训练起步先载入 20 条示范；在线试错时，一旦机器人偏位即将失败，操作员直接接管把它拉回正确轨道，接管片段和机器人自主片段一并进入强化学习更新，双腕视觉分类器自动判成功、脚本负责复位。不过这 1.5 小时仅计入机器人执行与脚本复位，工装搭建、逐任务训练分类器与专人值守的隐性成本仍需另算。",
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
          "为什么训练成功率曲线不能直接当最终成绩看？",
          "论文曲线按最近 20 个训练回合平滑统计成功率、周期与接管率。但在线训练期间，操作员接管救回来的回合也会记作成功，因此训练曲线的爬升同时包含了人的帮助和策略的进步。要评估机器人的真实自主水平，必须单独看去掉人工接管后的独立评测（表 1 中 100 次随机初态测试达到 100%）。",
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
      },
      "tracks": [
        "rl-rsi"
      ]
    },
    {
      "id": "annal-mtopt",
      "period": "",
      "lane": "a",
      "members": [],
      "type": "阶段热点",
      "title": "MT-Opt 对真机轨迹做跨任务重标注",
      "lead": "真机采数据太贵，能不能把机器人为了 A 任务录下的失败或成功轨迹，重新贴标签拿去训练 B 任务？2021 年 Google 的 MT-Opt 把 QT-Opt 扩展到十二项视觉操作任务，提出了基于技能相容性的跨任务奖励重标注——证明了历史经验可以跨任务复用，但也划出了一条硬红线：胡乱把所有轨迹共享给所有任务，效果反而会腰斩。",
      "sections": [
        [
          "一条抓起胡萝卜的轨迹，同时喂给多项任务能提多少分？",
          "机器人成功抓起一根胡萝卜，这一条录像既满足“拿起胡萝卜”，也天然满足“拿起任意物体”。MT-Opt 为十二项技能分别配备成功检测器，按技能相容性重新标注历史离线轨迹并平衡采样比例：在相同离线数据上，单独训练抓取和放置成功率为 82% 和 63%，与其余十项任务联合训练并重标注后分别跃升至 89% 和 85%。",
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
          "为什么“全量无差别共享”反而不如“按技能相容共享”？",
          "论文表 2 专门隔离了重标注规则的影响：在相同的重平衡采样下，把所有轨迹无差别复用到全部十二项任务，平均成功率只有 35%；把共享范围严格限定在技能相容的任务簇内，平均成功率立刻跳升至 58%。抓取与用布覆盖物体的终态判据截然不同，共享同一组相机画面并不意味着所有轨迹都能带来正向监督。",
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
      },
      "tracks": [
        "rl-rsi"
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
      "lead": "早期通用操作模型多面向单臂夹爪，而叠衣、倒水、插拔等精细活儿往往离不开双手协同。2024 年 10 月清华等团队推出十亿参数双臂扩散基础模型 RDT-1B：设计了一套 128 维统一动作空间，把 46 个数据集、逾百万条异构机器人轨迹装进同一个扩散 Transformer 预训练，再用 6,000 余条目标双臂示范微调，显著提升了双臂对未见物体的泛化能力。",
      "sections": [
        [
          "跨本体预训练，在目标双臂上到底带来了多少净收益？",
          "继 Octo 与 OpenVLA 之后，RDT-1B 专门检验“百万条多机器人预训练对精细双臂操作究竟有没有用”。在用目标双臂 6,000 余条示范微调后的未见杯子洗杯测试中，从零训练的策略 8 次尝试全部失败（0/8），而经过多源预训练的 RDT-1B 完成了 4/8。这组对照直接隔离出：在目标机已有数千条示范的前提下，跨本体预训练依然能补足对新物体的泛化缺口。",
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
          "128 维统一动作表示怎么装下五花八门的机械臂？",
          "单臂末端位姿、双臂关节角与移动底盘自由度完全不同，强行对齐坐标往往丢失信息。RDT-1B 把各类硬件的物理量分别映射到固定的 128 维动作向量槽位中，训练时用掩码标出当前本体实际拥有的维度，既保留各自由度的物理语义，又实现跨本体参数共享。但表示层统一不等于零样本迁移，落到具体双臂与夹爪上仍需微调适配。",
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
      },
      "tracks": [
        "data-scaling",
        "vla"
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
      "lead": "Kiva 解决了“把货架搬到人面前”，但仓库里更费人工的一步是把成堆的异形包裹逐件抓起来分拣。2022 年 Amazon 公开的大规模部署案例 Robin 证明：在高度标准化的仓储分流场景中，结合视觉感知与真空吸盘的机械臂机群已经跨过实验室演示，实现日均百万级包裹的常态化生产。",
      "sections": [
        [
          "从“搬货架（Kiva）”到“抓单个包裹（Robin）”：自动化切进了哪一道工序？",
          "Kiva 避开了抓握难题，只负责整架搬运，具体拿取商品仍由人工完成；Robin 则直接把工业机械臂与定制吸盘架在分拣线上方，依靠视觉算法从杂乱重叠的包裹堆里挑出可吸取的单件，吸起后扫码识别去向并放到移动底盘上。两代系统恰好对应仓储物流从“场内搬运”向“单件操作”的演进。",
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
          "“日分拣百万件”背后，工业落地真正要核对的是什么账？",
          "Amazon 披露的日处理量逾百万件是以整支全球机群为分母汇总的规模数字，足以证明其长期商业化运行。但如果要拆解出单台机械臂的真实投资回报，仍需回到每台设备的每小时有效节拍、软包或异形件的重抓率，以及无法吸取的异常包裹转交人工处理的占比。",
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
      },
      "tracks": [
        "sim-deploy"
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
      "lead": "π₀ 验证连续动作流匹配之后，2025 年上半年 VLA 架构迅速沿三条轴线分化：FAST 研究高频动作块的频域压缩编码；Figure Helix 与 Google Gemini Robotics 将慢速语义推理与高速动作控制解耦；π₀.₅ 则通过多源数据与层次语义共训，把评测单位从单一桌面推进到陌生住宅。",
      "cover": {
        "src": "assets/company-films/pi.jpg",
        "caption": "Physical Intelligence 在 π₀ 之后陆续发布 FAST 动作编码、开源代码与面向未见住宅的 π₀.₅。",
        "source": "https://arxiv.org/abs/2504.16054v1",
        "type": "img"
      },
      "sections": [
        [
          "2025 年 1 月 · FAST：如何压缩高频连续动作供自回归预测？",
          "直接对高频控制轨迹做逐维离散化会产生过长 token 序列并损失平滑性。FAST 对动作块做频域压缩与量化，使自回归视觉语言模型也能处理高频操作动作，并与连续动作流匹配形成两种主流动作头路线的对照。",
          [
            {
              "type": "img",
              "src": "assets/yearbook-media/arch-fast.jpg",
              "caption": "FAST 论文图 2：利用离散余弦变换（DCT）压缩高频连续动作轨迹，对比逐维离散化在 2–20 Hz 控制频率下的性能衰减。",
              "source": "https://arxiv.org/html/2501.09747v1"
            }
          ]
        ],
        [
          "2025 年 2–3 月 · Helix 与 Gemini Robotics：快慢双系统分层",
          "Figure 的 Helix 用低频视觉语言模型理解语义与任务，调节高频上肢动作策略，实现两台 Figure 02 共用同一套上肢策略协同整理物品。同期 Google DeepMind 发布 Gemini Robotics 与 Robotics-ER，把空间推理与直接控制分开测试。",
          [
            {
              "type": "video",
              "src": "https://videos.ctfassets.net/qx5k8y1u9drj/2a4YQTPs9dnzYKWZQ6c2ni/78812ae00c3232d684e6e5e7ef748a36/VLA_Full_Quality_MASTER_21925A.mp4",
              "poster": "assets/demo-hel2.jpg",
              "caption": "Helix 真机演示：两台 Figure 02 共用同一套上肢策略协同整理桌面物品。",
              "source": "https://www.figure.ai/news/helix"
            }
          ]
        ],
        [
          "2025 年 4 月 · π₀.₅：加入层次语义子任务，走进陌生住宅",
          "在实验室学过“收拾厨房”，进入陌生住宅后仍需先找台面、辨认杂物并拆解步骤。π₀.₅ 将多机器人操作示范与网络视觉语言数据、目标检测及高层语义子任务共同训练，并在未见住宅中评测完整移动整理流程。后续 6 月的实时流匹配执行研究进一步处理推理延迟与动作衔接问题。",
          [
            {
              "type": "img",
              "src": "assets/yearbook-media/arch-pi05.jpg",
              "caption": "π₀.₅ 论文图 3 模型总览：预训练阶段联合语言子任务、离散动作、开放词表描述与边界框多源监督；推理阶段先输出高层子任务再由 300M 动作专家生成连续动作。",
              "source": "https://arxiv.org/html/2504.16054v1"
            }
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
      ]
    },
    {
      "id": "annal-wam-wave",
      "anchor": "2602.15922",
      "period": "2025 年 6 月–2026 年 2 月",
      "title": "World Action Model 浪潮：V-JEPA 2-AC、1XWM、Cosmos Policy 与 DreamZero",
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
      "lead": "早期具身 Agent（Inner Monologue、Code as Policies、VoxPoser）主要通过规划器或代码调用原子技能。到 2026 年夏季，面对已具备接触操作能力的 VLA，研究者转而考察：在冻结底层 VLA 权重的前提下，把记忆、验证与重试放在上层编排（Harness）还是策略内部，究竟能带来多大收益？",
      "cover": {
        "src": "assets/agent-pigey-before.webp",
        "caption": "Pigey 真机记忆任务：遮挡前记录桌面玩偶位置，打乱后由上层编排调用冻结的 π₀.₅ 逐件复原。",
        "source": "https://arxiv.org/html/2607.21725v1#S12.F9",
        "type": "img"
      },
      "sections": [
        [
          "2026 年 7 月 9 日 · Harness VLA：把 VLA 当作可重调的接触模块",
          "当任务指令重定向或物体移位时，原有 VLA 往往不知道何时重新接近、何时重试。Harness VLA 保持底层 VLA 权重固定，由上层 agent 负责重定位、调整接近位姿，并在执行后记录逐步命令、失败摘要与跨任务规则。在 LIBERO-Pro Goal 指令重定向条件下，即使关闭任务专属记忆检索，系统仍达到 79.0% 成功率（Cap-X 为 16.8%），说明指令重解释本身已有显著贡献。",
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
          ]
        ],
        [
          "2026 年 7 月 23 日 · Pigey：同一组 π₀.₅ 权重下的记忆与编排对照",
          "Pigey 将任务拆分为子目标并调用冻结的 π₀.₅，再依据实时观测验证完成情况。在“遮挡相机打乱桌面后复原”和“按人演示顺序重放移动”两项真机记忆测试中（各 5 次），Pigey 全部成功（5/5），而单独使用同一组 π₀.₅ 权重均为 0/5。这组同权重对照清晰界定了上层状态记忆与闭环校验的增量边界。",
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
          ]
        ],
        [
          "2026 年 8 月 5 日 · BridgeVLA++：把交互历史编码进策略内部",
          "与 Pigey 的外部规划器对照，BridgeVLA++ 选择在 VLA 内部同时编码持续的空间布局和历史交互，使策略回到外观相近的场景时无需外部编排器也能利用先前观测。这两条路径直接引出了随后 GPT-6 Astra 时代的核心架构之争：记忆与推理究竟该内化进策略权重，还是留在外层 Agent Harness？",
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
      ]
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
      "lead": "除了把当前触觉帧直接输入策略，2026 年触觉研究的另外两条关键进展是：跨传感器表征能否经得起真实换装检验（AnyTouch 2），以及策略能否像视觉世界模型一样“预测未来接触变化”并据此在执行中快速纠偏（TacPAC、ForeTac-VLA、TacDyn-WAM）。",
      "cover": {
        "type": "video",
        "src": "https://gewu-lab.github.io/AnyTouch2/asset/usb_success_demo.mp4",
        "poster": "assets/tactile-media/anytouch2-1.webp",
        "caption": "AnyTouch 2 在 Piper 机械臂上的 USB 插接成功试次（4 倍速）。",
        "source": "https://gewu-lab.github.io/AnyTouch2/"
      },
      "sections": [
        [
          "2026 年 2 月 · AnyTouch 2：实际更换传感器与胶垫的 USB 插接对照",
          "AnyTouch 2 冻结多模态预训练触觉编码器后在 Piper 机械臂上做 USB 插接。用 DIGIT 训练并在 DIGIT 测试成功率为 35%，换装 GelSight Mini 后降至 15%（反向为 30% → 15%，基线 T3 均为 5%）；而仅更换 GelSight Mini 胶垫时，插接维持 30%、易碎薄片搬运由 80% 变为 75%。这组数据将“更换耗材”与“更换硬件型号”的迁移差距清楚区分开来。",
          []
        ],
        [
          "2026 年 9 月 · TacPAC 与 ForeTac-VLA：用预测接触与实测偏差修正动作",
          "TacPAC 在生成动作段时缓存预测接触表示，执行期将新触觉帧与缓存对照、只修正尚未执行的动作：五项真机任务平均成功率由纯视觉 22% 升至完整配置 64%（插接由 35% 升至 80%），单次缓存修正仅需 30.4 ms（重新生成整段需 628.6 ms）。同期 ForeTac-VLA 预测未来几步触觉供动作分支读取，四项真机任务（各 20 次）平均成功率由仅拼接触觉的 68.75% 升至 95%。",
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
          ]
        ],
        [
          "2026 年 10 月 · TacDyn-WAM：在触觉特征空间构建接触世界模型",
          "TacDyn-WAM 学习独立触觉表征 TacRep 并在多时间跨度预测接触特征变化，同时保留当前触觉记忆通路以支持消融。在 UniVTAC 八项仿真任务中，完整模型平均成功率 81.5%，移除触觉世界模型降至 67.9%，移除当前触觉记忆降至 71.3%；五项真机微调任务加入额外预训练后平均由 71% 升至 85%（白板擦拭 20/20，拧杯盖 11/20）。",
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
      ]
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
      "lead": "如果无需真机遥操、也不必人人佩戴手持夹爪，能否直接把普通人类操作视频转换成带动作标签的机器人训练示范？2026 年秋，EgoMatrix、RoboTryOn 与 DexEngine 分别从“仿真重定向后渲染”和“视频生成配逆动力学”两条路径给出真机检验结果。",
      "cover": {
        "src": "assets/collection-media/robotryon.webp",
        "caption": "RoboTryOn 图 1。以目标机器人参考图和人手骨架生成机器人操作视频，再由带深度信息的逆动力学模型补全动作标签。",
        "source": "https://arxiv.org/html/2611.05163v1#S3.F1",
        "type": "img"
      },
      "sections": [
        [
          "两条技术路线：先转视频，还是先求物理可行动作？",
          "Mitty 与 RoboEdit 沿“视频转换”思路把人手片段转成目标机器人画面，RoboEdit 第 5 版进一步通过三维重建与物理修正构造约 17.4 万对配对视频以恢复逐帧三维机械手状态。2026 年 10 月的 EgoMatrix 则先从单目第一视角视频重建手物接触，在仿真里用重定向与强化学习求出可执行轨迹再同步渲染观测，端到端仿真轨迹迁移成功率达 54.84%（对照最高 14.52%）。",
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
          ]
        ],
        [
          "2026 年 11 月 · RoboTryOn 与 DexEngine 的真机留出任务对照",
          "RoboTryOn 在七项只采集了人类录像的留出任务上检验合成数据增益（每项测 28 次）：加入合成示范后，OpenArm 平均成功率由 3.1% 升至 73.0%，RB-Y1 由 1.0% 升至 46.9%（训练仍配合其他任务的真机遥操数据）。DexEngine 则先将人手动作映射进机械臂可达空间并用物理仿真修正轨迹，在三项留出摆放位置任务上将 GR00T 平均成功率由 0% 提至 27%（每条件 5 次）。",
          [
            {
              "type": "video",
              "src": "https://wongyun-yu.github.io/dexengine/assets/real/pnp.mp4",
              "caption": "DexEngine 真机取放演示：使用物理仿真修正后的人类示范轨迹辅助训练。",
              "source": "https://wongyun-yu.github.io/dexengine/"
            }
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
      ]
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
      "lead": "实验室与工厂工位之外，未见过的真实住宅同时改变家具布局、光线与物体材质。2026 年夏秋，Sunday Robotics 与 Figure 分别公布大样本陌生住宅测试：前者聚焦单项家务的 785 次高可靠性叠衣，后者在 30 户家庭检验零权重更新下的预训练迁移收益。",
      "cover": {
        "type": "video",
        "src": "assets/demo-sun-act2.mp4",
        "poster": "assets/demo-sun-act2.jpg",
        "caption": "Sunday ACT-2 未见住宅自主叠衣演示（本地原片）。",
        "source": "https://www.sunday.ai/blog/act-2-preview"
      },
      "sections": [
        [
          "2026 年 7 月 · Sunday ACT-2：同构手套采集与 785 次未见住宅叠衣",
          "Sunday Robotics 先用与 Memo 末端同构的 Skill Capture Glove 在超过 500 户家庭采集日常活动。2026 年 7 月公布的 ACT-2 Preview 针对九类衣物在未微调的陌生家庭反复执行取衣、摊开、折叠与叠放，报告 785 次自主尝试完成 778 次（99.1%），并将“流程完成”与“袖口外露、边缘对齐等折叠质量”分开计分。",
          [
            {
              "src": "assets/research-media/model/sunday-act1-glove.webp",
              "caption": "Sunday 的 Skill Capture Glove 与 Memo 末端保持几何与传感同构，用来降低家庭场景的数据采集门槛。",
              "source": "https://www.sunday.ai/blog/act-2-preview",
              "type": "img"
            }
          ]
        ],
        [
          "2026 年 9 月 · Figure Helix 2.5：30 户陌生住宅三项家务的预训练消融",
          "Figure 将整理玩具、叠毛巾与铺床搬进湾区 30 户住户家中，进屋后固定权重且要求整项做完才算成功。在固定模型架构、下游任务数据与评估协议的对照中，从零训练的策略平均成功率为 9%，经过 Index 人类数据预训练后升至 56%。两组测试共同揭示：家庭场景评测必须同时报告任务分母、是否允许现场微调以及整项完成口径。",
          [
            {
              "type": "video",
              "src": "https://videos.ctfassets.net/qx5k8y1u9drj/3o0Slich33yfh6rGIrnfjU/34a724da8c10868d0e403d9d52b85c13/3_Task_Overview_91726A.mp4",
              "poster": "assets/demo-hel25.webp",
              "caption": "Figure Helix 2.5 在 30 户未见住宅中执行整理玩具、叠毛巾与铺床三项家务总览。",
              "source": "https://www.figure.ai/news/helix-2-5-zero-shot-30-home-generalization"
            }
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
      ]
    }
  ]
};
