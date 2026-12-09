/**
 * 个人主页数据配置文件 (Personal Homepage Data)
 * 支持中/英双语切换。
 */
window.PROFILE_DATA = {
  meta: {
    defaultLang: "zh", // "zh" | "en"
    siteTitle: {
      zh: "卢林浩 · 个人学术主页",
      en: "Linhao Lu · Academic Homepage"
    },
    homepageUrl: "https://lulinhao.github.io",
    cvAutoPdf: {
      zh: "./assets/CV_Linhao_Lu_zh.pdf",
      en: "./assets/CV_Linhao_Lu_en.pdf"
    },
    lastUpdated: "2026-12",
    showDraftBanner: false
  },

  profile: {
    name: {
      zh: "卢林浩",
      en: "Linhao Lu"
    },
    role: {
      zh: "博士研究生（在读）",
      en: "Ph.D. Student"
    },
    affiliation: {
      zh: "东南大学",
      en: "Southeast University"
    },
    location: {
      zh: "中国 · 南京",
      en: "Nanjing, China"
    },
    avatar: "./assets/avatar.jpg",
    emails: [
      {
        address: "lulinhao@seu.edu.cn",
        label: { zh: "学校邮箱", en: "Academic" }
      },
      {
        address: "linhaoluxxx@gmail.com",
        label: { zh: "个人邮箱", en: "Personal" }
      }
    ],
    cvUrl: "", // 后续如有独立 PDF 简历，填入路径如 "./assets/CV_Linhao_Lu.pdf"
    bio: {
      zh: [
        "你好！我是卢林浩，目前在东南大学攻读博士学位，师从曹鹏教授。此前于 2025 年 7 月至 2026 年 3 月在南京国家集成电路设计自动化创新中心担任研发工程师。",
        "我的主要研究方向为电子设计自动化（EDA）物理设计与后端实现，涵盖标准单元设计（Standard Cell Design）、时序驱动布局（Placement）、布线（Routing）、时钟树综合（CTS）、静态时序分析（STA）、3D IC 物理设计以及逻辑综合（Logic Synthesis）等方向。相关成果发表于 DATE、ICCAD、ICCD 等 EDA 领域国际顶级会议。欢迎通过邮件交流学术与合作。"
      ],
      en: [
        "Hello! I am Linhao Lu, currently a Ph.D. student at Southeast University, advised by Prof. Peng Cao. Previously, I worked as an R&D Engineer at the National Center of Technology Innovation for EDA (Nanjing) from Jul 2025 to Mar 2026.",
        "My research focuses on Electronic Design Automation (EDA) physical design and implementation, including standard cell design, timing-driven placement, routing, clock tree synthesis (CTS), static timing analysis (STA), 3D IC, and logic synthesis. My work has been published in premier EDA conferences including DATE, ICCAD, and ICCD. Feel free to reach out via email for academic discussions or collaborations."
      ]
    },
    researchInterests: {
      zh: ["EDA 物理设计", "标准单元设计", "布局 (Placement)", "布线 (Routing)", "时钟树综合 (CTS)", "静态时序分析 (STA)", "3D IC", "逻辑综合"],
      en: ["EDA Physical Design", "Standard Cell Design", "Placement", "Routing", "Clock Tree Synthesis (CTS)", "Static Timing Analysis (STA)", "3D IC", "Logic Synthesis"]
    },
    links: [
      { label: "ORCID", url: "https://orcid.org/0009-0005-8235-173X", icon: "orcid" },
      { label: "GitHub", url: "https://github.com/Lulinhao", icon: "github" }
    ]
  },

  news: [
    {
      date: "2026.03",
      zh: "进入东南大学攻读博士学位，师从曹鹏教授。",
      en: "Started Ph.D. studies at Southeast University under the supervision of Prof. Peng Cao."
    },
    {
      date: "2025.07",
      zh: "入职南京国家集成电路设计自动化创新中心担任研发工程师，并于第八届中国研究生创“芯”大赛（华为杯）获全国二等奖及团队优秀奖。",
      en: "Joined the National Center of Technology Innovation for EDA as an R&D Engineer, and won the National Second Prize & Outstanding Team Award at the 8th China Graduate IC Innovation Competition."
    },
    {
      date: "2025.04",
      zh: "发明专利《一种芯片网络权重时序驱动的全局布局方法》（ZL 2025 1 0088272.X）获得国家知识产权局授权。",
      en: "Invention patent on timing-driven global placement (ZL 2025 1 0088272.X) granted by CNIPA."
    },
    {
      date: "2025",
      zh: "两篇关于时序驱动全局布局的论文分别被 DATE 2025（第一作者）与 ICCD 2025（共同一作）录用。",
      en: "Two papers on timing-driven global placement accepted by DATE 2025 (First Author) and ICCD 2025 (Co-First Author)."
    }
  ],

  education: [
    {
      period: "2026.03 – 至今",
      periodEn: "Mar 2026 – Present",
      degree: {
        zh: "博士研究生（在读）",
        en: "Ph.D. Student"
      },
      institution: {
        zh: "东南大学（Southeast University）",
        en: "Southeast University"
      },
      details: {
        zh: "导师：曹鹏",
        en: "Advisor: Prof. Peng Cao"
      }
    },
    {
      period: "2022.09 – 2025.06",
      periodEn: "Sep 2022 – Jun 2025",
      degree: {
        zh: "硕士 · 电子信息",
        en: "M.S. in Electronic Information"
      },
      institution: {
        zh: "西南科技大学（Southwest University of Science and Technology）",
        en: "Southwest University of Science and Technology"
      },
      details: {
        zh: "导师：陆经纬、俞文心 ｜ 泛在智能与EDA实验室",
        en: "Advisors: Jingwei Lu, Wenxin Yu | Ubiquitous Intelligence and EDA Lab"
      }
    },
    {
      period: "2018.09 – 2022.06",
      periodEn: "Sep 2018 – Jun 2022",
      degree: {
        zh: "学士 · 物联网工程",
        en: "B.Eng. in Internet of Things Engineering"
      },
      institution: {
        zh: "成都东软学院（Chengdu Neusoft University）",
        en: "Chengdu Neusoft University"
      },
      details: {
        zh: "导师：曾昶畅 ｜ 曾任智能穿戴硬件实验室负责人、学校创新中心智能写作平台负责人",
        en: "Advisor: Changchang Zeng | Former Lead of Smart Wearable Hardware Lab & Intelligent Writing Platform (University Innovation Center)"
      }
    }
  ],

  researchExperience: [
    {
      period: "2024.12 – 2025.06",
      periodEn: "Dec 2024 – Jun 2025",
      role: {
        zh: "《基于大模型技术工业领域智能化开发工具》",
        en: "Intelligent Industrial Development Tools Based on Large Models"
      },
      organization: {
        zh: "工信部项目 · 核心算法研发",
        en: "MIIT Project · Core Algorithm Developer"
      },
      highlights: {
        zh: [
          "针对超大规模集成电路非线性布图布局器中的布线拥塞预测与时序违例难题展开算法研究。",
          "主导开发 Macro 拥塞预测布图器、合法化以及时序驱动的详细布局器。",
          "完成 Static Timing Analysis Prediction、Congestion Aware Placement 等核心算法研发，结合机器学习方法预测电路拥塞与时序违例情况以优化关键指标。"
        ],
        en: [
          "Addressed routing congestion prediction and timing violation challenges in VLSI nonlinear floorplanning and placement.",
          "Led the development of a macro congestion-prediction floorplanner, legalizer, and timing-driven detailed placer.",
          "Implemented Static Timing Analysis Prediction and Congestion-Aware Placement algorithms using machine learning to forecast congestion and timing violations for joint metric optimization."
        ]
      }
    },
    {
      period: "2023.02 – 2025.06",
      periodEn: "Feb 2023 – Jun 2025",
      role: {
        zh: "《国产 EDA 芯片辅助软件》",
        en: "Domestic EDA Chip Design Software"
      },
      organization: {
        zh: "省部级项目 · 核心算法研发",
        en: "Provincial/Ministerial Project · Core Algorithm Developer"
      },
      highlights: {
        zh: [
          "面向超大规模集成电路非线性布局器中时序难收敛与高功耗问题展开协同优化研究。",
          "主导合法化与时序驱动全局布局器的开发，实现 Statistical Static Timing Analysis、Layout Net Tracing Algorithm、Timing-driven Gradient-based Annealing、Low Power Clock Aware Placement 等关键算法。",
          "在不增加总线长的前提下，有效提升了电路时序性能并显著降低开关功耗。"
        ],
        en: [
          "Tackled timing convergence and power consumption bottlenecks in VLSI nonlinear global placers.",
          "Led development of legalization and timing-driven global placement engines, implementing Statistical Static Timing Analysis, Layout Net Tracing, Timing-driven Gradient-based Annealing, and Low-Power Clock-Aware Placement.",
          "Achieved stronger timing performance and lower power consumption without increasing total wirelength."
        ]
      }
    }
  ],

  workExperience: [
    {
      period: "2025.07 – 2026.03",
      periodEn: "Jul 2025 – Mar 2026",
      role: {
        zh: "研发工程师",
        en: "R&D Engineer"
      },
      organization: {
        zh: "南京国家集成电路设计自动化创新中心（National Center of Technology Innovation for EDA）",
        en: "National Center of Technology Innovation for EDA, Nanjing"
      },
      highlights: {
        zh: [
          "参与开发一套自动化标准单元生成、电路设计、版图实现及物理验证软件，基于 C++/Python 多语言协同架构。",
          "负责标准单元自动化生成中的晶体管尺寸优化（Transistor Sizing）工作，面向目标工艺节点与实际电路需求，基于前仿真反馈迭代调优器件尺寸，协同优化标准单元建库（K 库）后的时序与功耗性能。",
          "负责标准单元的 Cell Density 优化工作，确保标准单元生成过程的各项指标与芯片后仿的真实 PPA 指标保持一致。",
          "负责标准单元中多比特触发器（MBFF）布局以及多倍行高（Multi-Row Height）场景下的标准单元布局优化任务。"
        ],
        en: [
          "Co-developed an automated EDA suite covering standard cell generation, circuit design, layout implementation, and physical verification using C++ and Python.",
          "Led transistor sizing optimization in automated standard cell generation, tuning device dimensions for target process nodes and design requirements via pre-layout simulation feedback to improve post-characterization timing and power (PPA).",
          "Led Cell Density optimization for standard cells, aligning generated cell metrics closely with post-layout simulation PPA results.",
          "Developed placement optimization algorithms for Multi-Bit Flip-Flop (MBFF) cells and multi-row-height standard cell layouts."
        ]
      }
    }
  ],

  publications: [
    {
      id: "date-2025-nadam",
      year: 2025,
      category: "conference",
      selected: true,
      title: "Timing-Driven Global Placement with Hybrid Heuristics and Nadam-based Net Weighting",
      authors: [
        { name: "Linhao Lu", isSelf: true },
        { name: "Wenxin Yu", mark: "*" },
        { name: "Hongwei Tian" },
        { name: "Chenjin Li" },
        { name: "Xinmiao Li" },
        { name: "Zhaoqi Fu" },
        { name: "Zhengjie Zhao" },
        { name: "Jingwei Lu" }
      ],
      venue: "Design, Automation and Test in Europe (DATE), 2025 (CCF-B)",
      badge: {
        zh: "DATE 2025 · 第一作者",
        en: "DATE 2025 · First Author"
      },
      abstract: {
        zh: "提出一种面向 VLSI 的时序驱动全局布局算法，通过混合启发式策略提取线网时序关键度，结合 Nadam 的一阶与二阶动量动态调整线网权重并迭代优化单元位置；在 ICCAD 2015 基准测试上相较 RePlAce 分别提升了 40.7% 的 WNS 与 56.5% 的 TNS。",
        en: "Proposes a timing-driven global placement algorithm utilizing hybrid heuristics and Nadam-based dynamic net weighting. On the ICCAD 2015 benchmark suite, it improves WNS by 40.7% and TNS by 56.5% compared to RePlAce."
      },
      links: {},
      bibtex: `@inproceedings{lu2025timing_nadam,
  title={Timing-Driven Global Placement with Hybrid Heuristics and Nadam-based Net Weighting},
  author={Lu, Linhao and Yu, Wenxin and Tian, Hongwei and Li, Chenjin and Li, Xinmiao and Fu, Zhaoqi and Zhao, Zhengjie and Lu, Jingwei},
  booktitle={Design, Automation and Test in Europe Conference (DATE)},
  year={2025}
}`
    },
    {
      id: "iccd-2025-entropy",
      year: 2025,
      category: "conference",
      selected: true,
      title: "Timing-Driven Global Placement with Entropy-Mobility Guided Pin-to-Pin Weighting",
      authors: [
        { name: "Youzhi Zheng", mark: "†" },
        { name: "Zhengjie Zhao", mark: "†" },
        { name: "Linhao Lu", isSelf: true, mark: "†" },
        { name: "Xiaodong Zhu" },
        { name: "Wenxin Yu", mark: "*" },
        { name: "Jingwei Lu" }
      ],
      venue: "IEEE International Conference on Computer Design (ICCD), 2025 (CCF-B)",
      badge: {
        zh: "ICCD 2025 · 共同一作",
        en: "ICCD 2025 · Co-First Author"
      },
      abstract: {
        zh: "在时序驱动全局布局中，通过提取关键路径并结合路径熵（量化时序裕量集中度）与平均逻辑节点数（区分延迟主导类型），利用动态平衡因子自适应融合引脚对权重以优化布局；在 ICCAD 2015 基准上相较 DREAMPlace 4.0 实现平均 59.39% 的 TNS 改进与 27.15% 的 WNS 改进。",
        en: "Introduces a path-entropy and node-aware pin-to-pin weighting strategy with an adaptive dynamic balancing factor for timing-driven global placement, achieving average improvements of 59.39% in TNS and 27.15% in WNS over DREAMPlace 4.0 on ICCAD 2015."
      },
      links: {},
      bibtex: `@inproceedings{zheng2025timing_entropy,
  title={Timing-Driven Global Placement with Entropy-Mobility Guided Pin-to-Pin Weighting},
  author={Zheng, Youzhi and Zhao, Zhengjie and Lu, Linhao and Zhu, Xiaodong and Yu, Wenxin and Lu, Jingwei},
  booktitle={IEEE International Conference on Computer Design (ICCD)},
  year={2025}
}`
    },
    {
      id: "iccad-2023-clock",
      year: 2023,
      category: "conference",
      selected: true,
      title: "Clock Aware Low Power Placement",
      authors: [
        { name: "Jinghao Ding", mark: "†" },
        { name: "Linhao Lu", isSelf: true, mark: "†" },
        { name: "Zhaoqi Fu", mark: "†" },
        { name: "Jie Ma" },
        { name: "Mengshi Gong" },
        { name: "Yuanrui Qi" },
        { name: "Wenxin Yu", mark: "†*" }
      ],
      venue: "IEEE/ACM International Conference on Computer-Aided Design (ICCAD), 2023 (CCF-B)",
      badge: {
        zh: "ICCAD 2023 · 共同一作",
        en: "ICCAD 2023 · Co-First Author"
      },
      abstract: {
        zh: "提出一种 VLSI 解析布局与时钟树综合协同优化框架，通过快速构建虚拟时钟树、动态调整时钟网权重并融合梯度信息，在降低总开关功耗的同时保持布局质量；在 CLKISPD05 基准上相较 RePlAce 降低 45.1% 时钟线长与 12.7% 总开关功耗。",
        en: "Develops a co-optimization framework conducting analytic placement and clock tree synthesis simultaneously on ePlace. Across all CLKISPD05 benchmarks, it achieves a 45.1% reduction in clock-net wirelength and a 12.7% reduction in total switching power over RePlAce."
      },
      links: {
        doi: "https://doi.org/10.1109/ICCAD57390.2023.10323626"
      },
      bibtex: `@inproceedings{ding2023clock,
  title={Clock Aware Low Power Placement},
  author={Ding, Jinghao and Lu, Linhao and Fu, Zhaoqi and Ma, Jie and Gong, Mengshi and Qi, Yuanrui and Yu, Wenxin},
  booktitle={IEEE/ACM International Conference on Computer-Aided Design (ICCAD)},
  year={2023},
  doi={10.1109/ICCAD57390.2023.10323626}
}`
    }
  ],

  patents: [
    {
      title: {
        zh: "一种芯片网络权重时序驱动的全局布局方法",
        en: "A Timing-Driven Global Placement Method Based on Chip Net Weighting"
      },
      inventors: {
        zh: "俞文心，卢林浩，程鑫，龚俊",
        en: "Wenxin Yu, Linhao Lu, Xin Cheng, Jun Gong"
      },
      number: "ZL 2025 1 0088272.X (CN 119514438 B)",
      date: {
        zh: "授权日：2025.04.15",
        en: "Granted: Apr 15, 2025"
      },
      status: {
        type: "granted",
        zh: "已授权",
        en: "Granted"
      }
    },
    {
      title: {
        zh: "基于时钟树综合感知的全局布局方法",
        en: "A Global Placement Method Based on Clock Tree Synthesis Awareness"
      },
      inventors: {
        zh: "俞文心，卢林浩，丁劲皓，伏朝奇",
        en: "Wenxin Yu, Linhao Lu, Jinghao Ding, Zhaoqi Fu"
      },
      number: "CN 202311018947.0",
      date: {
        zh: "申请日：2023.08.14",
        en: "Filed: Aug 14, 2023"
      },
      status: {
        type: "review",
        zh: "实质审查中",
        en: "Substantive Examination"
      }
    }
  ],

  honors: [
    {
      year: "2025.07",
      zh: "第八届中国研究生创“芯”大赛（华为杯）—— 华为专项奖全国二等奖、团队优秀奖",
      en: "8th China Graduate IC Innovation Competition (Huawei Cup) — National Second Prize (Huawei Special Award) & Outstanding Team Award"
    },
    {
      year: "2025",
      zh: "2025 中国国际大学生创新大赛 —— 国家级铜奖、省级金奖",
      en: "China International College Students' Innovation Competition — National Bronze Award & Provincial Gold Award"
    },
    {
      year: "2024.12",
      zh: "2024 中国研究生创“芯”大赛 · EDA 精英挑战赛 —— 全国三等奖",
      en: "2024 China Graduate IC Innovation Competition (EDA Elite Challenge) — National Third Prize"
    },
    {
      year: "2023–2025",
      zh: "西南科技大学硕士研究生学业奖学金 —— 一等奖（2025）、三等奖（2024、2023）",
      en: "Graduate Academic Scholarship, SWUST — First Prize (2025), Third Prize (2024, 2023)"
    },
    {
      year: "2021",
      zh: "2021 中国大学生创新创业大赛 —— 校级三等奖",
      en: "2021 China College Students' Innovation and Entrepreneurship Competition — University Third Prize"
    }
  ],

  serviceAndSkills: {
    service: {
      zh: [],
      en: []
    },
    skills: {
      zh: [
        "编程语言：C++, Python（多语言协同 EDA 引擎开发）",
        "核心领域：非线性全局布局、时序驱动布局与详细布局、合法化、时钟树综合（CTS）、静态时序分析（STA）、标准单元生成、晶体管尺寸优化（Transistor Sizing）与 MBFF/多行高优化",
        "交叉方向：机器学习驱动的拥塞预测与时序预测（ML for EDA）、3D IC 物理设计、逻辑综合"
      ],
      en: [
        "Programming: C++, Python (multi-language EDA engine development)",
        "Core Domains: Nonlinear Global Placement, Timing-Driven Placement & Detailed Placement, Legalization, CTS, STA, Standard Cell Generation, Transistor Sizing, MBFF & Multi-Row Height Optimization",
        "Interdisciplinary: ML for EDA (Congestion & Timing Prediction), 3D IC Physical Design, Logic Synthesis"
      ]
    }
  }
};
