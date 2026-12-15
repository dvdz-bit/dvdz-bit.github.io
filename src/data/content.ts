export type Lang = 'en' | 'zh'

export type WorkCategory = 'all' | 'cross-border' | 'systems' | 'quant-ai'

export type PhotoChapter = 'all' | 'rockies' | 'hongkong' | 'jiangnan'

export interface BilingualText {
  en: string
  zh: string
}

export interface ProjectItem {
  id: string
  image: string
  imageAlt: BilingualText
  featured?: boolean
  year: string
  category: Exclude<WorkCategory, 'all'>
  categoryLabel: BilingualText
  title: BilingualText
  subtitle: BilingualText
  summary: BilingualText
  perspective: BilingualText
  outcomes: BilingualText[]
  metrics: { label: BilingualText; value: BilingualText }[]
  context: BilingualText
  approach: BilingualText[]
  takeaway: BilingualText
  liveUrl?: {
    href: string
    label: BilingualText
  }
}

export interface PhotoItem {
  id: string
  src: string
  chapter: Exclude<PhotoChapter, 'all'>
  chapterLabel: BilingualText
  orientation: 'landscape' | 'portrait'
  location: BilingualText
  title: BilingualText
  caption: BilingualText
  tag: BilingualText
}

export interface ExperienceItem {
  period: BilingualText
  role: BilingualText
  organization: BilingualText
  location: BilingualText
  summary: BilingualText
}

export const SITE_CONFIG = {
  brandName: {
    en: 'David Zhang',
    zh: 'David Zhang',
  },
  brandSub: {
    en: 'HKG · CAN',
    zh: '香港 · 加拿大',
  },
  email: 'david.jizzhang@gmail.com',
  heroPhoto: '/photos/hk-central-dusk.jpg',
  aboutPhoto: '/photos/jiangnan-westlake-ink.jpg',
  links: {
    github: 'https://github.com/dvdz-bit',
  },
}

export const UI_COPY = {
  nav: {
    value: { en: 'Writing', zh: '思考与方法' },
    journal: { en: 'Field Journal', zh: '影像与生活' },
    trajectory: { en: 'Trajectory', zh: '轨迹' },
    now: { en: 'Now', zh: '此刻' },
    about: { en: 'About', zh: '关于' },
    researchLab: { en: 'ILAS Lab', zh: '投研台' },
    connect: { en: 'Connect', zh: '联系' },
  },
  hero: {
    titleLead: {
      en: 'Between markets and mountains, ',
      zh: '在金融秩序与山海之间，',
    },
    titleEmphasis: {
      en: 'seeking clarity and craft.',
      zh: '寻找清晰的系统与视角。',
    },
    deck: {
      en: 'Perspectives, Systems & Field Journal',
      zh: '思考、系统与影像志 · Perspectives, Systems & Field Journal',
    },
    subtitle: {
      en: 'Operating across global liquidity, risk architecture, and intelligent workflows — while spending off-hours on snow, mountain passes, and quiet frames behind the lens.',
      zh: '在跨境金融、风险架构与智能工具的交汇处工作与思考；工作之外，把时间留给雪山、长途骑行、咖啡与镜头里的光影。',
    },
    primaryCta: {
      en: 'Explore Perspectives',
      zh: '阅读思考与方法',
    },
    secondaryCta: {
      en: 'View Field Journal',
      zh: '进入影像志',
    },
    meta: [
      {
        label: { en: 'Bases', zh: '坐标' },
        value: { en: 'Hong Kong · Canada', zh: '香港 · 加拿大' },
      },
      {
        label: { en: 'Focus', zh: '关注领域' },
        value: { en: 'Liquidity · Risk · AI Systems', zh: '跨境金融 · 风控 · AI 工作流' },
      },
      {
        label: { en: 'Outside', zh: '生活切面' },
        value: { en: 'Ski · Cycle · Hike · Photo', zh: '滑雪 · 骑行 · 徒步 · 摄影' },
      },
    ],
    portraitCaptionLeft: {
      en: 'VICTORIA HARBOUR, HONG KONG',
      zh: '香港 · 维港暮色',
    },
    portraitCaptionRight: {
      en: 'ORIGINAL FRAME',
      zh: '本人实拍',
    },
  },
  work: {
    index: '01',
    title: { en: 'Writing & Systems', zh: '思考与方法' },
    asideNote: {
      en: 'Notes on cross-border liquidity, calm risk boundaries, quantitative thinking, and lessons from physical operations.',
      zh: '关于跨境流动性、克制的风控边界、概率思维与实体运转的长期笔记。',
    },
    drawer: {
      label: { en: 'FIELD NOTE', zh: '思考笔记' },
      context: { en: 'Premise', zh: '问题意识' },
      approach: { en: 'Principles & Structure', zh: '底层逻辑与框架' },
      takeaway: { en: 'Open Thread', zh: '延伸交流' },
      prev: { en: 'Previous', zh: '上一篇' },
      next: { en: 'Next', zh: '下一篇' },
    },
  },
  journal: {
    index: '02',
    title: { en: 'Field Journal', zh: '影像与生活志' },
    lead: {
      en: 'Twenty-three frames gathered between cities and seasons — powder bowls, glacier lakes, and high passes in the Rockies, shifting day-to-night harbour skies in Hong Kong, and quiet heritage along the road.',
      zh: '二十三张跨越城市与季节的实拍切片——落基山脉的粉雪、冰川湖泊与盘山垭口，香港维港从晴午到夜幕的天光，以及旅途中的静谧人文时刻。',
    },
    filters: [
      { key: 'all' as PhotoChapter, label: { en: 'All (23)', zh: '全部影像 (23)' } },
      { key: 'rockies' as PhotoChapter, label: { en: 'Rockies & Outdoors', zh: '落基山脉 · 户外' } },
      { key: 'hongkong' as PhotoChapter, label: { en: 'Hong Kong', zh: '香港 · 城与山海' } },
      { key: 'jiangnan' as PhotoChapter, label: { en: 'Travels & Stillness', zh: '行旅 · 人文与静谧' } },
    ],
    triptychOneLabel: {
      en: 'VERTICAL STUDIES I — HARBOUR DUSK · WINTER CABIN · ALPINE DIVIDE',
      zh: '竖幅对照 I — 维港暮色 · 雪夜暖屋 · 旷野分岔路口',
    },
    triptychTwoLabel: {
      en: 'VERTICAL STUDIES II — ABOVE THE CLOUDS · GLACIER FALLS · WEST LAKE PAGODA',
      zh: '竖幅对照 II — 云端雪道 · 冰川飞瀑 · 柳梢雷峰塔',
    },
    showAllBtn: {
      en: 'View All 23 Frames',
      zh: '查看全部 23 张影像',
    },
    collapseBtn: {
      en: 'Show Curated 8',
      zh: '收起至精选 8 张',
    },
    clickHint: {
      en: 'Click any frame to view full resolution',
      zh: '点击任意照片全屏浏览',
    },
  },
  trajectory: {
    index: '03',
    title: { en: 'Trajectory', zh: '轨迹' },
    asideNote: {
      en: 'A path shaped across two continents — moving between mathematical rigor, physical operations, and global capital flows.',
      zh: '横跨北美与亚洲两端的轨迹，在数理推演、实体运转与跨境资本流动之间，逐步形成自己的观察尺度。',
    },
  },
  now: {
    index: '04',
    title: { en: 'Now', zh: '此刻' },
    updated: {
      en: 'Updated Dec 2026 · Hong Kong',
      zh: '更新于 2026 年 12 月 · 香港',
    },
    asideNote: {
      en: 'A living snapshot of what I’m focused on and exploring lately — updated as chapters evolve.',
      zh: '记录当下的重心与生活片段，随着人生阶段慢慢更新。',
    },
    items: [
      {
        label: { en: 'Finance & Ops', zh: '当下深耕' },
        text: {
          en: 'Working in Hong Kong’s cross-border finance and risk space, refining liquidity and operational systems across regional markets.',
          zh: '在香港跨境金融与风险治理一线持续打磨实务，沉淀跨市场流动性与风控架构经验。',
        },
      },
      {
        label: { en: 'Next Chapter', zh: '新的方向' },
        text: {
          en: 'Preparing to expand into long-term wealth protection and financial planning — combining actuarial rigor with genuine care to help more people map out their life goals.',
          zh: '开始系统筹备并拓展长期风险保障与理财规划领域，希望用理性、克制的数理与精算视角，陪伴更多人稳健实现人生目标。',
        },
      },
      {
        label: { en: 'Toolcraft', zh: '工具与写作' },
        text: {
          en: 'Building calm, AI-assisted personal workflows and turning everyday observations into structured notes worth keeping.',
          zh: '持续折腾顺手的 AI 个人效率工作流，也把零散的思考慢慢沉淀为值得留存的文字笔记。',
        },
      },
      {
        label: { en: 'Daily Rhythm', zh: '生活节拍' },
        text: {
          en: 'Staying consistent with training, brewing quiet cups of coffee, and catching fleeting harbour light or mountain trails on weekends.',
          zh: '保持规律健身与日常手冲咖啡，周末在香港的山海之间走走停停，顺手记录光线。',
        },
      },
      {
        label: { en: 'Looking Ahead', zh: '一点期待' },
        text: {
          en: 'Counting down to the next powder run in the Rockies, and looking forward to meaningful conversations along the way.',
          zh: '惦记着下一个雪季回到落基山脉滑一场痛快的粉雪，也期待在路上结识更多同频的朋友。',
        },
      },
    ],
  },
  about: {
    index: '05',
    title: { en: 'About', zh: '关于' },
    quote: {
      en: '“Structure creates space; space restores perspective.”',
      zh: '“秩序带来松弛，松弛让人看见更远的风景。”',
    },
    photoCaption: {
      en: 'WEST LAKE · MONOCHROME DUSK',
      zh: '杭州西湖 · 暮色剪影（本人实拍）',
    },
    paragraphs: [
      {
        en: 'I think in systems and pay attention to texture. Most of my professional life sits around cross-border finance, risk frameworks, and quantitative decision-making — finding simple, durable structure inside noisy environments.',
        zh: '我习惯用系统思维理解复杂事物，也在意日常里的细微质感。工作重心长期围绕跨境金融、风险架构与量化决策展开——在充满变量与噪音的环境里，寻找足够简洁、经得起检验的结构。',
      },
      {
        en: 'Dividing my coordinates between Hong Kong and Canada keeps my perspective balanced. Outside of screens and markets, you will usually find me chasing winter snow in the Rockies, climbing mountain roads on a bike, training, brewing a quiet cup of coffee, or waiting for light to settle through a viewfinder.',
        zh: '在香港与加拿大之间切换坐标，让我始终保留着城市密度与自然尺度之间的平衡。离开屏幕与市场之后，通常是在雪季滑向落基山脉的山谷、骑车翻越盘山公路、规律训练、冲一杯安静的咖啡，或是举起镜头等一阵刚好落下的光。',
      },
    ],
    facts: [
      {
        label: { en: 'Bases', zh: '双城坐标' },
        value: { en: 'Hong Kong · Canada', zh: '香港 · 加拿大' },
      },
      {
        label: { en: 'Background', zh: '学科底色' },
        value: { en: 'Mathematics · Actuarial Risk', zh: '数学 · 风险与精算' },
      },
      {
        label: { en: 'Off the Clock', zh: '生活热爱' },
        value: { en: 'Ski · Cycle · Hike · Coffee', zh: '滑雪 · 骑行 · 徒步 · 咖啡' },
      },
      {
        label: { en: 'Languages', zh: '语言' },
        value: { en: 'Mandarin · English · Cantonese', zh: '普通话 · 英文 · 粤语' },
      },
    ],
  },
  contact: {
    heading: {
      en: 'Good conversations often begin quietly.',
      zh: '有价值的对话，往往始于一次安静的致意。',
    },
    note: {
      en: 'Always glad to connect over cross-border markets, intelligent workflows, mountain routes, photography, or ideas worth building together.',
      zh: '无论关于跨境金融观察、AI 效率系统、滑雪骑行路线、摄影，还是值得一起推进的想法，都欢迎随时联系。',
    },
    copyEmail: { en: 'Copy Email', zh: '复制邮箱' },
    copied: { en: 'Email Copied', zh: '已复制邮箱' },
    backToTop: { en: 'Back to top', zh: '返回顶部' },
    copyright: {
      en: '© 2026 David Zhang. Photographs & notes by the author.',
      zh: '© 2026 David Zhang. 影像与文字均为个人原创记录。',
    },
  },
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'axa-ilas-quant-desk',
    image: '/photos/hk-central-dusk.jpg',
    imageAlt: {
      en: 'Victoria Harbour dusk skyline representing Hong Kong quantitative research',
      zh: '香港中环与维港暮色天际线',
    },
    featured: true,
    year: '2026',
    category: 'quant-ai',
    categoryLabel: { en: 'Live Research Tool', zh: '在线投研工具' },
    title: {
      en: 'AXA Hong Kong ILAS Quantitative Research Desk',
      zh: 'AXA 安盛香港投连险（ILAS）全量量化投研台',
    },
    subtitle: {
      en: 'Interactive trilingual workbench pairing AXA HK public fund universes with live Yahoo Finance benchmarks and 5D risk-adjusted scoring.',
      zh: '支持简/繁/英三语切换的在线投研系统，直连安盛香港 20+ 计划公开净值与 Yahoo Finance 12 项全球大盘，真算夏普、最大回撤与大盘 Alpha。',
    },
    summary: {
      en: 'Built as a zero-dependency Python & web quantitative workbench to cut through short-term performance noise in Hong Kong ILAS portfolios — combining outlier-cleaned daily NAV metrics, customizable 5D factor weights, and Yahoo Finance benchmark Alpha overlays.',
      zh: '以零第三方依赖的 Python 与轻量前端构建的独立投研终端，旨在穿透短期涨幅榜噪音：通过清洗异常净值尖峰、真算波动率/夏普/最大回撤，并与 Yahoo Finance 全球大盘叠加测算相对超额收益（Alpha）。',
    },
    perspective: {
      en: 'LIVE LAB · QUANTITATIVE RESEARCH',
      zh: '在线实验 · 量化投研系统',
    },
    outcomes: [
      { en: '20+ AXA HK Plans Indexed', zh: '覆盖 AXA 香港 20+ 投连险计划' },
      { en: '12 Yahoo Finance Benchmarks', zh: '接入 12 项 Yahoo Finance 全球大盘' },
      { en: 'Trilingual (SC / TC / EN)', zh: '简 / 繁 / 英三语完整切换' },
    ],
    metrics: [
      {
        label: { en: 'Universe', zh: '覆盖范围' },
        value: { en: '20 Plans · 800+ Options', zh: '20 个计划 · 数百只精选基金' },
      },
      {
        label: { en: 'Benchmarks', zh: '大盘基准' },
        value: { en: '12 Yahoo Finance Indices', zh: '12 项 Yahoo Finance 全球指标' },
      },
      {
        label: { en: 'Model', zh: '筛选引擎' },
        value: { en: '5D Sharpe · MDD · Alpha', zh: '五维动态打分 · 回撤 · Alpha' },
      },
    ],
    context: {
      en: 'Hong Kong ILAS plans offer over a hundred underlying funds per policy, yet most investors evaluate them off static fact sheets or short-term trailing returns. A disciplined risk-adjusted lens makes portfolio construction far calmer and clearer.',
      zh: '香港投连险单一计划往往内置上百只环球基金，但日常筛选容易停留在静态单张或短期排名。引入统一口径的风险调整收益与大盘基准对比，能让组合检视更克制透明。',
    },
    approach: [
      {
        en: 'Connect directly to public AXA HK fund-price endpoints and Yahoo Finance chart APIs with automatic spike/outlier scrubbing before computing volatility, Sharpe, and maximum drawdown.',
        zh: '直连 AXA 香港官网公开净值接口与 Yahoo Finance 行情接口，并在计算年化波动率、夏普比率与最大回撤前自动剔除异常小数点尖峰。',
      },
      {
        en: 'Provide interactive 5D factor weight sliders with cross-sector diversification constraints and normalized fund-vs-benchmark Alpha charts.',
        zh: '提供可实时拖动的五维权重滑块、单赛道集中度上限约束，以及基金与标普 500 / 纳指 / 恒指 / 黄金等大盘的归一化 Alpha 双线对比图。',
      },
    ],
    takeaway: {
      en: 'Strictly for independent quantitative research and educational exploration — not investment advice or policy solicitation.',
      zh: '本工具仅供独立量化研究与一般市场资讯参考，不构成任何投资建议或保单招揽。',
    },
    liveUrl: {
      href: '/axa-ilas/',
      label: {
        en: 'Open AXA ILAS Research Desk',
        zh: '进入 AXA 投连险量化投研台',
      },
    },
  },
  {
    id: 'multi-currency-liquidity',
    image: '/photos/hk-harbour-sunbeam.jpg',
    imageAlt: {
      en: 'Victoria Harbour under silver sunbeams, Hong Kong',
      zh: '维多利亚港乌云缝隙中落下的银色光柱',
    },
    featured: true,
    year: '2026',
    category: 'cross-border',
    categoryLabel: { en: 'Global Flows', zh: '跨境流动' },
    title: {
      en: 'On Liquidity, Timing & Cross-Border Friction',
      zh: '关于流动性、汇率节奏与跨境摩擦的思考',
    },
    subtitle: {
      en: 'Why durable settlement operations depend less on prediction and more on inventory discipline.',
      zh: '在波动的多币种市场里，决定长期稳健的往往不是预测，而是库存纪律与清晰口径。',
    },
    summary: {
      en: 'Across fast-moving regional markets, surface spreads rarely tell the full story. Clarity comes from separating cost basis, timing exposure, and true net efficiency into a single legible model.',
      zh: '在快速波动的跨区域市场中，表面的报价点差往往无法呈现全貌。真正清晰的判断，来自把成本基准、持仓节奏与净效率拆解到同一套透明模型里。',
    },
    perspective: {
      en: 'NOTE 01 · CAPITAL & FLOWS',
      zh: '笔记 01 · 跨境流动',
    },
    outcomes: [
      { en: 'Multi-Market Perspective', zh: '跨市场多币种视角' },
      { en: 'Cost-Basis Clarity', zh: '成本与收益口径解耦' },
      { en: 'Rhythm Over Noise', zh: '以节奏对抗短期噪音' },
    ],
    metrics: [
      {
        label: { en: 'Lens', zh: '观察维度' },
        value: { en: 'Liquidity & FX Regimes', zh: '流动性与汇率区间' },
      },
      {
        label: { en: 'Principle', zh: '核心原则' },
        value: { en: 'Weighted Reality > Averages', zh: '加权真实口径优于均值' },
      },
      {
        label: { en: 'Focus', zh: '关注重点' },
        value: { en: 'Inventory & Cadence', zh: '头寸节奏与结构效率' },
      },
    ],
    context: {
      en: 'When currencies shift rapidly across borders, intuitive averages can mask hidden cost drag. Durable decision-making starts by refusing blurred numbers and anchoring every observation to realized flows.',
      zh: '当跨市场汇率频繁切换时，粗略的直觉估算往往会掩盖隐性成本损耗。稳健的决策始于拒绝模糊指标，让每一次复盘都锚定真实落地的资金流。',
    },
    approach: [
      {
        en: 'Separate realized inventory cost from point-in-time market quotes so margin attribution remains honest across cycles.',
        zh: '将实际持仓成本与瞬时市场报价解耦，确保跨周期复盘时的归因足够真实。',
      },
      {
        en: 'Observe counterparty cadence over time rather than reacting to isolated transactions — distinguishing structural shifts from routine variance.',
        zh: '以时间序列观察交易节拍而非紧盯单次波动，区分结构性变化与常态噪音。',
      },
      {
        en: 'Keep source records immutable while building lightweight automated views for periodic reflection.',
        zh: '保持原始记录只读纯净，通过轻量自动化视图完成多维度的定期复盘。',
      },
    ],
    takeaway: {
      en: 'Always interested in comparing mental models with peers navigating global liquidity, FX markets, or financial infrastructure.',
      zh: '欢迎与同样关注全球流动性、外汇市场结构或金融基础设施的朋友交换思考模型。',
    },
  },
  {
    id: 'institutional-kyb-risk',
    image: '/photos/hk-harbour-day.jpg',
    imageAlt: {
      en: 'Clear daytime view across Victoria Harbour, Hong Kong',
      zh: '晴朗正午的香港维多利亚港全景',
    },
    year: '2025',
    category: 'systems',
    categoryLabel: { en: 'Risk & Architecture', zh: '风控与架构' },
    title: {
      en: 'Calm Governance: Designing High-Trust Risk Boundaries',
      zh: '克制的治理：如何构建高信任度的风控边界',
    },
    subtitle: {
      en: 'Turning complex institutional verification into legible, low-friction trust.',
      zh: '把繁复的机构准入与风险审查，整理成清晰、可验证、低摩擦的信任协议。',
    },
    summary: {
      en: 'Good governance is neither bureaucratic theater nor loose improvisation. When documentation, verification, and risk gates share one coherent architecture, compliance becomes an enabler of speed.',
      zh: '好的风控治理既不是僵化的文书堆砌，也不是临时的经验拍板。当信息底账、版本边界与前置筛查归于同一套清晰架构，合规本身就会成为推进效率的支点。',
    },
    perspective: {
      en: 'NOTE 02 · GOVERNANCE',
      zh: '笔记 02 · 风险治理',
    },
    outcomes: [
      { en: 'Single Source of Truth', zh: '单一事实源治理' },
      { en: 'Pre-Movement Gates', zh: '前置风险边界' },
      { en: 'Clarity Across Borders', zh: '跨法域双语对齐' },
    ],
    metrics: [
      {
        label: { en: 'Lens', zh: '视角' },
        value: { en: 'Institutional Trust', zh: '机构级信任构建' },
      },
      {
        label: { en: 'Method', zh: '方法' },
        value: { en: 'Version Discipline', zh: '严密版本与边界控制' },
      },
      {
        label: { en: 'Aim', zh: '目标' },
        value: { en: 'Calm, Auditable Clarity', zh: '清晰、可追溯、少内耗' },
      },
    ],
    context: {
      en: 'Cross-border partnerships frequently lose momentum in the gap between commercial intent and regulatory rigor. Most friction comes from inconsistency rather than complexity itself.',
      zh: '跨市场合作中的卡顿，往往并非源自规则本身有多复杂，而是源自信息碎片化与标准不一致带来的反复拉扯。',
    },
    approach: [
      {
        en: 'Anchor every external review around a verified core record and explicit exclusion boundaries so stale context never re-enters circulation.',
        zh: '围绕经过核验的核心事实源建立明确边界，杜绝过时或矛盾信息混入对外协同流程。',
      },
      {
        en: 'Bridge regulatory precision and executive comprehension through concise bilingual framing.',
        zh: '用克制清晰的双语结构弥合专业合规文本与商业决策语境之间的落差。',
      },
    ],
    takeaway: {
      en: 'The best risk frameworks stay quiet in the background — clear enough to protect, light enough not to suffocate.',
      zh: '理想的风控体系在日常中几乎安静无感：足够清晰以守住底线，也足够轻盈以保留活力。',
    },
  },
  {
    id: 'quant-ai-workflows',
    image: '/photos/jiangnan-westlake-ink.jpg',
    imageAlt: {
      en: 'Minimalist monochrome twilight reflection across West Lake',
      zh: '水墨般的西湖暮色倒影与飞鸟',
    },
    year: '2025',
    category: 'quant-ai',
    categoryLabel: { en: 'Quant & AI', zh: '量化与 AI' },
    title: {
      en: 'Quantitative Thinking Meets AI-Native Toolcraft',
      zh: '数理概率思维与 AI 时代的个人工具构建',
    },
    subtitle: {
      en: 'Blending statistical discipline, market asymmetry, and personal AI agents into daily leverage.',
      zh: '将概率风险视角、市场不对称性观察与 AI 工作流融为日常的静默杠杆。',
    },
    summary: {
      en: 'Technology creates real leverage only when paired with clear judgment. I enjoy codifying recurring analytical patterns into clean AI workflows while viewing markets through an actuarial lens of tail risk and asymmetry.',
      zh: '工具只有在与清晰判断结合时才具备复利效应。我热衷于把高频分析与整理逻辑沉淀为轻量 AI 工作流，同时以概率与尾部风险的视角观察市场变化。',
    },
    perspective: {
      en: 'NOTE 03 · SYSTEMS & LEVERAGE',
      zh: '笔记 03 · 思维与杠杆',
    },
    outcomes: [
      { en: 'Modular AI Workflows', zh: '模块化 AI 协作流' },
      { en: 'Tail-Risk Perspective', zh: '尾部风险与不对称视角' },
      { en: 'Personal Infrastructure', zh: '个人数字基础设施' },
    ],
    metrics: [
      {
        label: { en: 'Foundation', zh: '底座' },
        value: { en: 'Probability & Risk Theory', zh: '数学与精算风险思维' },
      },
      {
        label: { en: 'Interests', zh: '长期观察' },
        value: { en: 'Macro FX & Options Structure', zh: '宏观汇率 · 期权结构' },
      },
      {
        label: { en: 'Practice', zh: '实践方向' },
        value: { en: 'AI Agents & Scripting', zh: 'AI Agents 与自动化脚本' },
      },
    ],
    context: {
      en: 'Attention is the scarcest asset. Automating repetitive analytical scaffolding frees up time for slower, deeper thinking — both in markets and in life.',
      zh: '注意力是最稀缺的资源。把重复性的信息清洗与框架搭建交给自动化工具，才能为真正需要慢思考的问题腾出空间。',
    },
    approach: [
      {
        en: 'Turn recurring operational checks and research routines into composable, human-verified workflows rather than ad-hoc prompts.',
        zh: '把高频重复的分析检查沉淀为可组合、可复核的结构化工作流，而非一次性的零散提问。',
      },
      {
        en: 'Approach equity, FX, and derivatives research through scenario distribution and downside protection before chasing upside.',
        zh: '观察股市、外汇与衍生品结构时，先看情景分布与下行边界，再谈潜在赔率。',
      },
    ],
    takeaway: {
      en: 'Always curious to trade notes on AI-native personal tooling, quantitative frameworks, and disciplined investing.',
      zh: '很欢迎和同样在探索 AI 个人工作流、量化思维与长期投资框架的朋友交流。',
    },
  },
  {
    id: 'canadian-operations-craft',
    image: '/photos/rockies-gravel-cycling.jpg',
    imageAlt: {
      en: 'Two bicycles overlooking a Canadian Rockies mountain pass',
      zh: '俯瞰加拿大落基山脉峡谷公路的两台单车',
    },
    year: '2021–2025',
    category: 'systems',
    categoryLabel: { en: 'Field Operations', zh: '实体运转' },
    title: {
      en: 'Notes From Physical Operations in Western Canada',
      zh: '北美实体运转四年：关于确定性与安全边际',
    },
    subtitle: {
      en: 'What real-world supply chains, winter weather, and frontline coordination teach about resilience.',
      zh: '在真实世界的供应链、暴雪天气与多方协同中，体会系统韧性与人的尺度。',
    },
    summary: {
      en: 'Years spent coordinating physical logistics across Western Canada grounded my abstract mathematical training in reality — where weather, timing, and human reliability test every model.',
      zh: '在加拿大西部统筹实体供应链运转的几年，让我原本偏抽象的数理训练真正落了地——在风雪、时效与多方交接面前，任何优雅模型都必须接受现实检验。',
    },
    perspective: {
      en: 'NOTE 04 · PHYSICAL SYSTEMS',
      zh: '笔记 04 · 现实尺度',
    },
    outcomes: [
      { en: 'Operational Resilience', zh: '高波动下的执行韧性' },
      { en: 'Margin of Safety', zh: '系统安全边际思维' },
      { en: 'Human Coordination', zh: '务实且有分寸的协同' },
    ],
    metrics: [
      {
        label: { en: 'Setting', zh: '场域' },
        value: { en: 'Western Canada', zh: '加拿大西部' },
      },
      {
        label: { en: 'Discipline', zh: '沉淀' },
        value: { en: 'Dispatch & Reliability', zh: '统筹调度与履约稳定' },
      },
      {
        label: { en: 'Carryover', zh: '迁移价值' },
        value: { en: 'Calm Under Uncertainty', zh: '面对不确定性时的定力' },
      },
    ],
    context: {
      en: 'Unlike spreadsheets, physical corridors do not forgive fragile assumptions. Every buffer, fallback path, and clear conversation directly determines whether things arrive intact.',
      zh: '实体运转不像表格那样可以随时撤回。每一份前置缓冲、备用方案和坦诚沟通，都直接决定了结果能否安稳落地。',
    },
    approach: [
      {
        en: 'Design workflows for adverse conditions first, so seasonal extremes become routine executions rather than crises.',
        zh: '从逆境情景出发设计流程，让极端天气与突发状况转化为有预案的常规应对。',
      },
      {
        en: 'Pair clear accountability metrics with genuine empathy when navigating friction between partners.',
        zh: '在清晰边界之外保留共情与分寸感，用长远视角化解多方摩擦。',
      },
    ],
    takeaway: {
      en: 'That chapter shaped both how I think about reliability and why the mountains remain part of my home coordinates.',
      zh: '那段经历既塑造了我对系统可靠性的直觉，也让落基山脉成为了我生命坐标里不可或缺的一部分。',
    },
  },
]

/**
 * Curated sequence of all 23 original photographs shot by David Zhang.
 * Curated Default 8 (first 3 rows):
 *   Row 1 (2 wide 4:3): Lantau Cloud Waterfall + Moraine Lake
 *   Row 2 (3 vertical 3:4 Triptych I): HK Central Dusk + Lake Louise Winter Cabin + Assiniboine Trailhead
 *   Row 3 (3 landscape 4:3 HK Trilogy): HK Clear Noon + HK Silver Sunbeam + HK Peak Night
 * Expanded 15 (next 5 rows):
 *   Row 4 (3 4:3 Rockies Winter & Pass) + Row 5 (3 4:3 Rockies Summer)
 *   + Row 6 (3 vertical 3:4 Triptych II) + Row 7 (3 4:3 Travels) + Row 8 (3 4:3 Closing)
 */
export const PHOTO_JOURNAL: PhotoItem[] = [
  // Row 1 (2 wide 4:3 — Curated 1-2)
  {
    id: 'hk-lantau-cloudwave',
    src: '/photos/hk-lantau-cloudwave.jpg',
    chapter: 'hongkong',
    chapterLabel: { en: 'Hong Kong', zh: '香港 · 城与山海' },
    orientation: 'landscape',
    location: { en: 'Lantau Peak, Hong Kong', zh: '香港 · 大屿山' },
    title: { en: 'Cloud Waterfall & Tian Tan Buddha', zh: '翻越山脊的云瀑与天坛大佛' },
    caption: {
      en: 'Pure luck catching a cloud cascade rolling right over the ridge while the sky behind stayed crystal clear.',
      zh: '碰巧撞见的云瀑翻过山脊，身后却是一整片透亮晴空，站在山坡上看了好几分钟没舍得走。',
    },
    tag: { en: 'MOUNTAIN & LIGHT', zh: '山海光影' },
  },
  {
    id: 'rockies-moraine-lake',
    src: '/photos/rockies-moraine-lake.jpg',
    chapter: 'rockies',
    chapterLabel: { en: 'Rockies & Outdoors', zh: '落基山脉 · 户外' },
    orientation: 'landscape',
    location: { en: 'Moraine Lake, Banff', zh: '加拿大班夫 · 梦莲湖' },
    title: { en: 'Morning Glass Over the Ten Peaks', zh: '十峰山与晨光里的冰川镜面' },
    caption: {
      en: 'Dragged myself out of bed before dawn to beat the wind — five minutes later the ripples came, so this glassy mirror felt earned.',
      zh: '天没亮就爬起来赶在起风前到湖边，冷得缩着脖子按完快门，几分钟后水面就起皱了。',
    },
    tag: { en: 'CANADIAN ROCKIES', zh: '落基山脉' },
  },

  // Row 2 (3 Portrait 3:4 Triptych I — Curated 3-5)
  {
    id: 'hk-central-dusk',
    src: '/photos/hk-central-dusk.jpg',
    chapter: 'hongkong',
    chapterLabel: { en: 'Hong Kong', zh: '香港 · 城与山海' },
    orientation: 'portrait',
    location: { en: 'Central Skyline, Hong Kong', zh: '香港 · 中环天际线' },
    title: { en: 'Rose-Gold Dusk Over the Harbour', zh: '维港暮色下的城市天际线' },
    caption: {
      en: 'Caught this pink-gold sunset on an ordinary walk past the harbour — the few minutes when Central slows down.',
      zh: '某天傍晚路过海边随手拍的，粉金色晚霞刚好打在玻璃幕墙上，忙碌的中环难得安静了十分钟。',
    },
    tag: { en: 'HARBOUR DUSK', zh: '都市暮色' },
  },
  {
    id: 'rockies-lakelouise-cabin',
    src: '/photos/rockies-lakelouise-cabin.jpg',
    chapter: 'rockies',
    chapterLabel: { en: 'Rockies & Outdoors', zh: '落基山脉 · 户外' },
    orientation: 'portrait',
    location: { en: 'Lake Louise, Winter Dusk', zh: '路易斯湖 · 雪夜蓝调' },
    title: { en: 'Warm Light at the Foot of the Pines', zh: '林海与冰湖尽头的雪夜暖屋' },
    caption: {
      en: 'Sub-zero evening standing out on the frozen lake; that single warm cabin light made the cold feel half as sharp.',
      zh: '零下十几度站在结冰的湖面上，远处木屋那一点暖黄灯光亮起来时，整片雪夜突然没那么冷了。',
    },
    tag: { en: 'WINTER BLUE HOUR', zh: '雪夜蓝调' },
  },
  {
    id: 'rockies-assiniboine-trail',
    src: '/photos/rockies-assiniboine-trail.jpg',
    chapter: 'rockies',
    chapterLabel: { en: 'Rockies & Outdoors', zh: '落基山脉 · 户外' },
    orientation: 'portrait',
    location: { en: 'Mount Assiniboine Boundary, BC', zh: '不列颠哥伦比亚 · 阿西尼博因山' },
    title: { en: 'Two Trails Into the Backcountry', zh: '省立公园边界的旷野分岔路口' },
    caption: {
      en: 'No cell signal, big Alberta clouds overhead, and two narrow dirt paths splitting into open alpine meadow.',
      zh: '一路走到没有信号的省界路标，风吹过草甸，两条细长土路往云下面伸过去。',
    },
    tag: { en: 'BACKCOUNTRY', zh: '荒野徒步' },
  },

  // Row 3 (3 landscape 4:3 — Hong Kong Noon · Storm · Night Trilogy — Curated 6-8)
  {
    id: 'hk-harbour-day',
    src: '/photos/hk-harbour-day.jpg',
    chapter: 'hongkong',
    chapterLabel: { en: 'Hong Kong', zh: '香港 · 城与山海' },
    orientation: 'landscape',
    location: { en: 'Victoria Harbour, Clear Noon', zh: '香港 · 维港晴空' },
    title: { en: 'Clear Noon Across the Channel', zh: '晴朗正午的海面与渡轮航迹' },
    caption: {
      en: 'One of those crisp, high-visibility afternoons when Kowloon ridges look close enough to touch.',
      zh: '少见的通透好天气，连九龙那头的山脊线都看得清清楚楚，随手定格了午后的海面。',
    },
    tag: { en: 'CITY RHYTHM', zh: '城市节拍' },
  },
  {
    id: 'hk-harbour-sunbeam',
    src: '/photos/hk-harbour-sunbeam.jpg',
    chapter: 'hongkong',
    chapterLabel: { en: 'Hong Kong', zh: '香港 · 城与山海' },
    orientation: 'landscape',
    location: { en: 'Victoria Harbour, Hong Kong', zh: '香港 · 维多利亚港' },
    title: { en: 'Silver Sunbeam Across Stormy Water', zh: '乌云缝隙里洒在海面的银色光柱' },
    caption: {
      en: 'Snapped right before a summer storm rolled across the harbour — heavy dark clouds cracked open for barely thirty seconds.',
      zh: '暴风雨压过来之前顺手按的一张，乌云突然裂开一道口子，银色光柱在海面上只亮了不到半分钟。',
    },
    tag: { en: 'LIGHT & WEATHER', zh: '天光一瞬' },
  },
  {
    id: 'hk-peak-night',
    src: '/photos/hk-peak-night.jpg',
    chapter: 'hongkong',
    chapterLabel: { en: 'Hong Kong', zh: '香港 · 城与山海' },
    orientation: 'landscape',
    location: { en: 'Victoria Peak, Hong Kong', zh: '香港 · 太平山顶夜色' },
    title: { en: 'Harbour Lights From Above', zh: '山顶俯瞰璀璨维港与两岸灯火' },
    caption: {
      en: 'Evening breeze up on the Peak, watching the whole city light up beneath a pitch-black sky.',
      zh: '吹着山顶晚风往下看，两岸灯火密密麻麻铺在黑夜里，百看不厌的经典视角。',
    },
    tag: { en: 'NIGHT SKYLINE', zh: '维港夜景' },
  },

  // Row 4 (3 landscape 4:3 — Expanded: Rockies Winter & Pass)
  {
    id: 'rockies-sunshine-powder',
    src: '/photos/rockies-sunshine-powder.jpg',
    chapter: 'rockies',
    chapterLabel: { en: 'Rockies & Outdoors', zh: '落基山脉 · 户外' },
    orientation: 'landscape',
    location: { en: 'Banff Sunshine Village', zh: '班夫 · 阳光村雪场' },
    title: { en: 'Bluebird Alpine Bowl', zh: '晴空下的高山粉雪碗' },
    caption: {
      en: 'Bluebird powder day at Sunshine — cold air, fresh tracks, and zero rush to head back down.',
      zh: '阳光村难得的晴天粉雪，踩着雪板往山谷里滑的时候，脑子里什么杂念都没有。',
    },
    tag: { en: 'SKIING', zh: '滑雪' },
  },
  {
    id: 'rockies-gravel-cycling',
    src: '/photos/rockies-gravel-cycling.jpg',
    chapter: 'rockies',
    chapterLabel: { en: 'Rockies & Outdoors', zh: '落基山脉 · 户外' },
    orientation: 'landscape',
    location: { en: 'Canadian Rockies Pass', zh: '落基山脉 · 盘山垭口' },
    title: { en: 'Two Bikes Above the Valley', zh: '翻越垭口后的山谷俯瞰' },
    caption: {
      en: 'Legs nearly cramping by the last switchback, then we leaned our bikes on the guardrail and saw the valley — completely worth it.',
      zh: '一路爬到垭口腿快抽筋，把车往护栏上一靠回头看脚下那条山谷公路，瞬间觉得全值了。',
    },
    tag: { en: 'CYCLING', zh: '骑行' },
  },
  {
    id: 'rockies-rawson-lake',
    src: '/photos/rockies-rawson-lake.jpg',
    chapter: 'rockies',
    chapterLabel: { en: 'Rockies & Outdoors', zh: '落基山脉 · 户外' },
    orientation: 'landscape',
    location: { en: 'Kananaskis Country, Alberta', zh: '阿尔伯塔 · 卡纳纳斯基斯' },
    title: { en: 'Alpine Limestone Mirror', zh: '峭壁与高山湖泊的对称时刻' },
    caption: {
      en: 'Stepped out of the spruce trees and found the whole limestone cliff sitting upside down in the lake.',
      zh: '走出树林那一刻，整面岩壁完完整整倒扣在湖水里，连水面涟漪都没有。',
    },
    tag: { en: 'TRAIL & STILLNESS', zh: '高山徒步' },
  },

  // Row 5 (3 landscape 4:3 — Expanded: Rockies Summer Valleys & Lakes)
  {
    id: 'rockies-morants-curve',
    src: '/photos/rockies-morants-curve.jpg',
    chapter: 'rockies',
    chapterLabel: { en: 'Rockies & Outdoors', zh: '落基山脉 · 户外' },
    orientation: 'landscape',
    location: { en: 'Bow Valley Parkway, Banff', zh: '班夫 · 弓河弯道' },
    title: { en: 'Glacial River & Pine Ridge', zh: '冷杉林与蜿蜒远去的弓河谷地' },
    caption: {
      en: 'Didn’t wait around for a train, but the clouds and Bow River curve were already enough.',
      zh: '没刻意蹲火车经过，单看弓河沿着铁道拐进雪山深处，就已经很舒服了。',
    },
    tag: { en: 'BOW VALLEY', zh: '河谷远眺' },
  },
  {
    id: 'rockies-lake-louise-summer',
    src: '/photos/rockies-lake-louise-summer.jpg',
    chapter: 'rockies',
    chapterLabel: { en: 'Rockies & Outdoors', zh: '落基山脉 · 户外' },
    orientation: 'landscape',
    location: { en: 'Lake Louise, Alberta', zh: '阿尔伯塔 · 路易斯湖' },
    title: { en: 'Turquoise Glacier Basin', zh: '盛夏翡翠湖面与远方冰川' },
    caption: {
      en: 'No filter needed — glacier silt really turns the water this bright jade green in summer.',
      zh: '不用加任何滤镜，夏天的冰川融水在太阳底下就是这么亮的翡翠绿。',
    },
    tag: { en: 'GLACIER LAKE', zh: '冰川湖泊' },
  },
  {
    id: 'rockies-lake-louise-bike',
    src: '/photos/rockies-lake-louise-bike.jpg',
    chapter: 'rockies',
    chapterLabel: { en: 'Rockies & Outdoors', zh: '落基山脉 · 户外' },
    orientation: 'landscape',
    location: { en: 'Lake Louise, Summer', zh: '路易斯湖 · 盛夏骑行' },
    title: { en: 'Off-Season Timber Lodge & Ride', zh: '无雪季节的木屋与单车小憩' },
    caption: {
      en: 'Rode back to a familiar winter ski lodge in mid-summer — felt strangely fun seeing the runs covered in grass.',
      zh: '冬天常来滑雪的木屋，盛夏骑车过来歇脚，看着雪道变成大片绿草坪有种奇妙的反差感。',
    },
    tag: { en: 'SUMMER CYCLING', zh: '夏日骑行' },
  },

  // Row 6 (3 Portrait 3:4 Triptych II — Expanded)
  {
    id: 'rockies-ski-clouds',
    src: '/photos/rockies-ski-clouds.jpg',
    chapter: 'rockies',
    chapterLabel: { en: 'Rockies & Outdoors', zh: '落基山脉 · 户外' },
    orientation: 'portrait',
    location: { en: 'High Alpine Ridge, Rockies', zh: '落基山脉 · 高海拔雪脊' },
    title: { en: 'Diagonal Slope Through Swirling Cloud', zh: '穿行云雾之上的高海拔雪坡' },
    caption: {
      en: 'Paused halfway down the ridge as cloud blew across the face — half whiteout, half deep blue sky.',
      zh: '滑到半山腰停下来喘口气，云正好从对面山崖涌过来，一半白雾一半蓝天。',
    },
    tag: { en: 'ALPINE SKI', zh: '云端滑雪' },
  },
  {
    id: 'rockies-takakkaw-falls',
    src: '/photos/rockies-takakkaw-falls.jpg',
    chapter: 'rockies',
    chapterLabel: { en: 'Rockies & Outdoors', zh: '落基山脉 · 户外' },
    orientation: 'portrait',
    location: { en: 'Takakkaw Falls, Yoho', zh: '幽鹤国家公园 · 塔卡考瀑布' },
    title: { en: 'Meltwater Plunging Down Sheer Stone', zh: '从绝壁倾泻而下的冰川飞瀑' },
    caption: {
      en: 'Even from across the river you can feel the cold spray drifting off the rock wall.',
      zh: '隔着一条冰川河站着，都能感觉到从绝壁砸下来的清凉水雾扑在脸上。',
    },
    tag: { en: 'YOHO VALLEY', zh: '飞瀑山谷' },
  },
  {
    id: 'jiangnan-leifeng-pagoda',
    src: '/photos/jiangnan-leifeng-pagoda.jpg',
    chapter: 'jiangnan',
    chapterLabel: { en: 'Travels & Stillness', zh: '行旅 · 人文与静谧' },
    orientation: 'portrait',
    location: { en: 'West Lake, Hangzhou', zh: '杭州 · 西湖雷峰塔' },
    title: { en: 'Pagoda Framed by Winter Willows', zh: '冬日柳梢间的西湖与雷峰塔' },
    caption: {
      en: 'Winter walk along the lakefront — bare willow branches happened to frame the pagoda cleanly.',
      zh: '冬天在湖边慢慢溜达，枯柳枝刚好在镜头上方搭了个天然画框。',
    },
    tag: { en: 'WEST LAKE', zh: '西湖冬韵' },
  },

  // Row 7 (3 landscape 4:3 — Expanded: Travels & Heritage)
  {
    id: 'jiangnan-westlake-ink',
    src: '/photos/jiangnan-westlake-ink.jpg',
    chapter: 'jiangnan',
    chapterLabel: { en: 'Travels & Stillness', zh: '行旅 · 人文与静谧' },
    orientation: 'landscape',
    location: { en: 'West Lake, Hangzhou', zh: '杭州 · 西湖' },
    title: { en: 'Ink-Wash Twilight & Birds in Flight', zh: '如水墨长卷般的西湖黄昏' },
    caption: {
      en: 'Not black-and-white edited — dusk really drained all color out of the lake until it looked like wet ink.',
      zh: '没调黑白滤镜，黄昏退光后湖面自然就淡成了水墨色，刚好几只鸟飞过去。',
    },
    tag: { en: 'MINIMALISM', zh: '东方留白' },
  },
  {
    id: 'jiangnan-wuzhen-canal',
    src: '/photos/jiangnan-wuzhen-canal.jpg',
    chapter: 'jiangnan',
    chapterLabel: { en: 'Travels & Stillness', zh: '行旅 · 人文与静谧' },
    orientation: 'landscape',
    location: { en: 'Wuzhen Water Town, Zhejiang', zh: '浙江 · 乌镇水乡' },
    title: { en: 'Timber Eaves Over Quiet Canals', zh: '枕水人家的黛瓦木阁与倒影' },
    caption: {
      en: 'Early morning before the alleys got busy — dark timber, grey tiles, and quiet canal water.',
      zh: '趁着游人还没多起来的时候走过河边，老木阁倒映在微微起皱的水面上。',
    },
    tag: { en: 'HERITAGE', zh: '人文建筑' },
  },
  {
    id: 'jiangnan-nanjing-study',
    src: '/photos/jiangnan-nanjing-study.jpg',
    chapter: 'jiangnan',
    chapterLabel: { en: 'Travels & Stillness', zh: '行旅 · 人文与静谧' },
    orientation: 'landscape',
    location: { en: 'Nanjing, Historic Study', zh: '南京 · 历史旧址书房' },
    title: { en: 'Quiet Light in a Historic Room', zh: '窗纱柔光下的百年书房与墨迹' },
    caption: {
      en: 'Soft afternoon light through tall lace curtains, making a piece of textbook history feel suddenly tangible.',
      zh: '午后柔光透过高窗纱帘照进来，书本里读过的历史突然变得非常具体安静。',
    },
    tag: { en: 'HISTORY & LIGHT', zh: '历史人文' },
  },

  // Row 8 (3 landscape 4:3 — Expanded: Closing Horizon)
  {
    id: 'jiangnan-hangzhou-bluehour',
    src: '/photos/jiangnan-hangzhou-bluehour.jpg',
    chapter: 'jiangnan',
    chapterLabel: { en: 'Travels & Stillness', zh: '行旅 · 人文与静谧' },
    orientation: 'landscape',
    location: { en: 'Hangzhou Skyline & Lake', zh: '杭州 · 蓝调时刻' },
    title: { en: 'Blue Hour Boats Toward the City', zh: '蓝调时刻的游船与远方天际线' },
    caption: {
      en: 'Looking down over West Lake as the last boats drifted home under a cool blue sky.',
      zh: '傍晚从山坡往湖面看，最后一拨游船慢慢往岸边靠，整片天空蓝得很安静。',
    },
    tag: { en: 'BLUE HOUR', zh: '蓝调时刻' },
  },
  {
    id: 'rockies-winter-valley',
    src: '/photos/rockies-winter-valley.jpg',
    chapter: 'rockies',
    chapterLabel: { en: 'Rockies & Outdoors', zh: '落基山脉 · 户外' },
    orientation: 'landscape',
    location: { en: 'Canadian Rockies Summit', zh: '落基山脉 · 雪山之巅' },
    title: { en: 'Monochrome Winter Valley From the Ridge', zh: '雪道山脊俯瞰苍茫林海与群峰' },
    caption: {
      en: 'Two-second breather at the top of the run before dropping in — moody clouds, dark pines, endless snow.',
      zh: '出发前在雪道顶上停了两秒，阴云压着冷杉林海，滑下去之前先记下这一眼。',
    },
    tag: { en: 'WINTER PERSPECTIVE', zh: '冬日山脊' },
  },
  {
    id: 'rockies-sunshine-sign',
    src: '/photos/rockies-sunshine-sign.jpg',
    chapter: 'rockies',
    chapterLabel: { en: 'Rockies & Outdoors', zh: '落基山脉 · 户外' },
    orientation: 'landscape',
    location: { en: 'Banff Sunshine Village', zh: '班夫阳光村 · 山脊' },
    title: { en: 'Sunshine Ridge in Deep Winter', zh: '风雪与云海之间的冬日仪式' },
    caption: {
      en: 'Familiar weekend landmark in Banff — overcast sky, cold wind, and another full day on snow.',
      zh: '班夫雪季最熟的老地标，天阴风冷，但只要站到这儿就知道今天又能滑爽了。',
    },
    tag: { en: 'ALPINE RITUAL', zh: '雪季印记' },
  },
]

export const EXPERIENCE_LEDGER: ExperienceItem[] = [
  {
    period: { en: 'Present', zh: '当下' },
    role: {
      en: 'Cross-Border Finance & Risk Operations',
      zh: '跨境金融运营与风险治理',
    },
    organization: {
      en: 'Multi-Currency Liquidity & Digital Assets',
      zh: '多币种流动性与数字资产领域',
    },
    location: { en: 'Hong Kong', zh: '中国香港' },
    summary: {
      en: 'Working at the intersection of cross-border capital movement, institutional risk architecture, and automated analytical systems across Asia-Pacific and global corridors.',
      zh: '聚焦跨境资金流动、机构级风险架构与自动化分析体系，在亚太及跨区域市场中持续打磨结构化运营能力。',
    },
  },
  {
    period: { en: 'Graduate', zh: '研究生阶段' },
    role: {
      en: 'MSc in Risk, Insurance & Actuarial Analytics',
      zh: '风险、保险与精算分析 硕士',
    },
    organization: {
      en: 'Quantitative Risk & Financial Modeling',
      zh: '量化风险与金融建模方向',
    },
    location: { en: 'Hong Kong', zh: '中国香港' },
    summary: {
      en: 'Advanced study in actuarial analytics, stochastic risk frameworks, and structured financial decision-making.',
      zh: '系统研习精算统计、风险度量模型与结构化金融决策方法，进一步打通数理模型与真实商业世界的边界。',
    },
  },
  {
    period: { en: 'Earlier Chapter', zh: '北美阶段' },
    role: {
      en: 'Supply Chain & Field Operations Leadership',
      zh: '供应链调度与一线运营管理',
    },
    organization: {
      en: 'Energy & Regional Logistics',
      zh: '北美能源与区域物流领域',
    },
    location: { en: 'Western Canada', zh: '加拿大西部' },
    summary: {
      en: 'Four years overseeing multi-site dispatch, partner reliability, and real-world operational resilience — with weekends spent in the Rocky Mountains.',
      zh: '四年扎根加拿大西部实体运营，统筹跨站点调度、履约治理与逆境响应；工作之外的时间大多留给了落基山脉的雪场与山路。',
    },
  },
  {
    period: { en: 'Foundation', zh: '数理起点' },
    role: {
      en: 'BSc in Mathematics',
      zh: '数学 理学学士',
    },
    organization: {
      en: 'Pure, Applied & Quantitative Methods',
      zh: '数理分析与量化金融方法',
    },
    location: { en: 'Canada', zh: '加拿大' },
    summary: {
      en: 'Formal mathematical training paired with ongoing study in quantitative finance, probability, and computational tooling.',
      zh: '系统的数学与概率论训练，并长期延续至量化金融、统计思维与现代计算工具的自主探索。',
    },
  },
]
