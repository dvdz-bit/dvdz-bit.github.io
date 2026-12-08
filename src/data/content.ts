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
    value: { en: 'Perspectives', zh: '思考与方法' },
    journal: { en: 'Field Journal', zh: '影像与生活' },
    trajectory: { en: 'Trajectory', zh: '轨迹' },
    about: { en: 'About', zh: '关于' },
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
    title: { en: 'Perspectives & Systems', zh: '思考与方法' },
    filters: [
      { key: 'all' as WorkCategory, label: { en: 'All', zh: '全部' } },
      { key: 'cross-border' as WorkCategory, label: { en: 'Global Flows', zh: '跨境流动' } },
      { key: 'systems' as WorkCategory, label: { en: 'Risk & Ops', zh: '风控与运营' } },
      { key: 'quant-ai' as WorkCategory, label: { en: 'Quant & AI', zh: '量化与 AI' } },
    ],
    readNote: { en: 'Read Essay', zh: '阅读全文' },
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
    clickHint: {
      en: 'Click any frame to view full resolution',
      zh: '点击任意照片全屏浏览',
    },
  },
  trajectory: {
    index: '03',
    title: { en: 'Trajectory', zh: '轨迹与维度' },
    asideNote: {
      en: 'A path shaped across two continents — moving between mathematical rigor, physical operations, and global capital flows.',
      zh: '横跨北美与亚洲两端的轨迹，在数理推演、实体运转与跨境资本流动之间，逐步形成自己的观察尺度。',
    },
    valueHeading: {
      en: 'Areas of Exchange',
      zh: '交流与共创维度',
    },
    valuePillars: [
      {
        num: '01',
        title: { en: 'Cross-Border Structure', zh: '跨境流动与市场观察' },
        desc: {
          en: 'Notes on multi-currency friction, liquidity timing, and navigating asymmetric market regimes with discipline.',
          zh: '关于多币种结算摩擦、流动性节奏以及在波动市场中保持边界感的长期观察。',
        },
      },
      {
        num: '02',
        title: { en: 'Quiet Automation & AI', zh: '轻量自动化与 AI 协作' },
        desc: {
          en: 'Designing calm, auditable personal tools and analytical workflows that compound judgment over time.',
          zh: '把高频重复的分析、核对与研究工作沉淀为安静、可审计的个人工具与 AI 协作流。',
        },
      },
      {
        num: '03',
        title: { en: 'Selective Collaborations', zh: '同频对话与长期共创' },
        desc: {
          en: 'Open to thoughtful dialogue, independent research exchanges, and projects where craft and substance matter.',
          zh: '乐于与志同道合的朋友交换视角，探索注重质感与长期价值的研究、工具或商业协作。',
        },
      },
    ],
  },
  about: {
    index: '04',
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
 * Row 1 (2 wide 4:3) + Row 2 (3 4:3) + Row 3 (3 vertical 3:4) + Row 4 (3 4:3 HK trilogy)
 * + Row 5 (3 4:3 Rockies summer) + Row 6 (3 vertical 3:4) + Row 7 (3 4:3 Travels) + Row 8 (3 4:3 closing) = 23.
 */
export const PHOTO_JOURNAL: PhotoItem[] = [
  // Row 1 (2 wide 4:3)
  {
    id: 'hk-lantau-cloudwave',
    src: '/photos/hk-lantau-cloudwave.jpg',
    chapter: 'hongkong',
    chapterLabel: { en: 'Hong Kong', zh: '香港 · 城与山海' },
    orientation: 'landscape',
    location: { en: 'Lantau Peak, Hong Kong', zh: '香港 · 大屿山' },
    title: { en: 'Cloud Waterfall & Tian Tan Buddha', zh: '翻越山脊的云瀑与天坛大佛' },
    caption: {
      en: 'A rare cascade of cloud pouring smoothly over the ridge while the Big Buddha sits calmly in clear blue sky — the quiet grandeur just beyond the skyline.',
      zh: '难得一见的云瀑沿着山脊倾泻而下，一旁天坛大佛静立于晴空之中——这是香港高楼之外，最令人屏息的山海张力。',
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
      en: 'Arriving before the wind wakes — glacial turquoise water mirroring the Valley of the Ten Peaks under crisp morning light.',
      zh: '趁着清晨起风前抵达湖畔，冰川融水如镜面般倒映着十峰山脉，世界安静得只剩快门声。',
    },
    tag: { en: 'CANADIAN ROCKIES', zh: '落基山脉' },
  },

  // Row 2 (3 landscape 4:3)
  {
    id: 'rockies-sunshine-powder',
    src: '/photos/rockies-sunshine-powder.jpg',
    chapter: 'rockies',
    chapterLabel: { en: 'Rockies & Outdoors', zh: '落基山脉 · 户外' },
    orientation: 'landscape',
    location: { en: 'Banff Sunshine Village', zh: '班夫 · 阳光村雪场' },
    title: { en: 'Bluebird Alpine Bowl', zh: '晴空下的高山粉雪碗' },
    caption: {
      en: 'High-elevation powder under deep cobalt sky. On snow, attention narrows cleanly to edge, gravity, and line.',
      zh: '深邃蓝天下的高海拔粉雪。滑行在开阔雪道上，所有注意力只剩下雪板刃、重力与下一道弯。',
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
      en: 'Long climbs pay you back at the guardrail — resting at the summit looking back down the thin ribbon of road through pine valleys.',
      zh: '漫长爬坡最好的奖赏，是停在垭口护栏边，回头看蜿蜒穿过针叶林谷底的来时路。',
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
      en: 'Emerging from shaded spruce forest onto a quiet amphitheater of sheer limestone reflected cleanly in glacial water.',
      zh: '穿过静谧云杉林抵达湖畔，整面灰白色岩壁完整地倒映在清冽的高山湖水中，对称得近乎几何建筑。',
    },
    tag: { en: 'TRAIL & STILLNESS', zh: '高山徒步' },
  },

  // Row 3 (3 Portrait 3:4 Triptych I)
  {
    id: 'hk-central-dusk',
    src: '/photos/hk-central-dusk.jpg',
    chapter: 'hongkong',
    chapterLabel: { en: 'Hong Kong', zh: '香港 · 城与山海' },
    orientation: 'portrait',
    location: { en: 'Central Skyline, Hong Kong', zh: '香港 · 中环天际线' },
    title: { en: 'Rose-Gold Dusk Over the Harbour', zh: '维港暮色下的城市天际线' },
    caption: {
      en: 'Glass geometry catching the last pink-gold reflection of sunset over Victoria Harbour — sharp lines softened by evening air.',
      zh: '日落余晖在玻璃幕墙上折出柔和的粉金色，城市的锋利线条在黄昏空气里渐渐柔和下来。',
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
      en: 'Blue hour settling across the frozen lake — a single glowing timber cabin anchoring the immense quiet of dark evergreens and snow-covered cliffs.',
      zh: '蓝调时刻落在冰封的湖面上，一盏木屋暖灯点亮了整片深色冷杉林与雪峰脚下的静谧。',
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
      en: 'Standing at the alpine divide where two narrow gravel trails lead into open meadows beneath drifting clouds.',
      zh: '站在高海拔分水岭的路标前，两条细长土路伸向云层下的旷野草甸，安静而开阔。',
    },
    tag: { en: 'BACKCOUNTRY', zh: '荒野徒步' },
  },

  // Row 4 (3 landscape 4:3 — Hong Kong Noon · Storm · Night Trilogy)
  {
    id: 'hk-harbour-day',
    src: '/photos/hk-harbour-day.jpg',
    chapter: 'hongkong',
    chapterLabel: { en: 'Hong Kong', zh: '香港 · 城与山海' },
    orientation: 'landscape',
    location: { en: 'Victoria Harbour, Clear Noon', zh: '香港 · 维港晴空' },
    title: { en: 'Clear Noon Across the Channel', zh: '晴朗正午的海面与渡轮航迹' },
    caption: {
      en: 'High visibility, cumulus clouds drifting past Kowloon ridges, and vessels tracing quiet white lines across the harbour.',
      zh: '能见度极高的晴朗午后，积云慢悠悠飘过九龙山脊，往来船只在水面划出利落的白色航迹。',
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
      en: 'A fleeting break in heavy clouds pouring metallic light across dark harbour water — coastal weather at its most cinematic.',
      zh: '厚重云层短暂裂开一道缝隙，银白色的光柱直落维港海面，充满香港海岸独有的戏剧张力。',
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
      en: 'Looking down over the illuminated corridor of Central, IFC, and Kowloon at night — dense vertical energy suspended between dark peaks and water.',
      zh: '夜幕下从山顶俯瞰维港两岸，密集的玻璃塔楼与水面灯火铺展开来，展现这座城市独有的垂直能量。',
    },
    tag: { en: 'NIGHT SKYLINE', zh: '维港夜景' },
  },

  // Row 5 (3 landscape 4:3 — Rockies Summer & Glacier Valleys)
  {
    id: 'rockies-morants-curve',
    src: '/photos/rockies-morants-curve.jpg',
    chapter: 'rockies',
    chapterLabel: { en: 'Rockies & Outdoors', zh: '落基山脉 · 户外' },
    orientation: 'landscape',
    location: { en: 'Bow Valley Parkway, Banff', zh: '班夫 · 弓河弯道' },
    title: { en: 'Glacial River & Pine Ridge', zh: '冷杉林与蜿蜒远去的弓河谷地' },
    caption: {
      en: 'Classic Bow Valley sweep — glacial meltwater winding beside the mountain rail line beneath bright summer clouds and towering peaks.',
      zh: '站在高处远眺弓河河谷，冰川融水沿着铁道弯弧缓缓穿行在冷杉林与雪峰之间，开阔而明朗。',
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
      en: 'Rock flour suspended in meltwater turns the entire basin into luminous jade beneath Victoria Glacier and rolling afternoon clouds.',
      zh: '冰川岩粉把整片湖水染成通透的翡翠绿，抬头便是雪山冰川与翻涌的盛夏白云。',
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
      en: 'Returning to a winter mountain lodge in mid-summer on two wheels — green slopes, heavy timber beams, and cool alpine air.',
      zh: '在盛夏骑着单车重返冬日滑雪的木屋山脚，曾经铺满积雪的坡道化作绿茵草坪，换一种方式与同一座山对话。',
    },
    tag: { en: 'SUMMER CYCLING', zh: '夏日骑行' },
  },

  // Row 6 (3 Portrait 3:4 Triptych II)
  {
    id: 'rockies-ski-clouds',
    src: '/photos/rockies-ski-clouds.jpg',
    chapter: 'rockies',
    chapterLabel: { en: 'Rockies & Outdoors', zh: '落基山脉 · 户外' },
    orientation: 'portrait',
    location: { en: 'High Alpine Ridge, Rockies', zh: '落基山脉 · 高海拔雪脊' },
    title: { en: 'Diagonal Slope Through Swirling Cloud', zh: '穿行云雾之上的高海拔雪坡' },
    caption: {
      en: 'A clean white diagonal cutting right into rolling alpine cloud and deep blue sky — high-altitude minimalism at its purest.',
      zh: '利落的纯白雪坡斜线切入翻涌云海与深蓝晴空之间，高海拔独有的极简构图。',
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
      en: 'One of Canada’s tallest waterfalls throwing cool mist across the valley floor before feeding into the rushing glacial river below.',
      zh: '冰川融水从高耸岩壁纵身跃下，水雾弥漫在松林山谷之间，汇入脚下奔涌的淡蓝色河水。',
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
      en: 'Fine willow branches tracing ink lines across clear winter sky, framing the tiered silhouette of Leifeng Pagoda over calm water.',
      zh: '晴冬细长的柳枝在蓝天间勾勒出轻盈线条，恰好框住湖对岸层叠错落的雷峰塔影。',
    },
    tag: { en: 'WEST LAKE', zh: '西湖冬韵' },
  },

  // Row 7 (3 landscape 4:3 — Travels & Heritage)
  {
    id: 'jiangnan-westlake-ink',
    src: '/photos/jiangnan-westlake-ink.jpg',
    chapter: 'jiangnan',
    chapterLabel: { en: 'Travels & Stillness', zh: '行旅 · 人文与静谧' },
    orientation: 'landscape',
    location: { en: 'West Lake, Hangzhou', zh: '杭州 · 西湖' },
    title: { en: 'Ink-Wash Twilight & Birds in Flight', zh: '如水墨长卷般的西湖黄昏' },
    caption: {
      en: 'Color distilled down to charcoal and silver — a distant bridge, bare dawn redwoods, and birds crossing the quiet sky.',
      zh: '暮色褪去色彩，只剩水墨般的灰与黑——远处廊桥、挺拔水杉剪影与掠过天际的飞鸟，是东方美学最克制的留白。',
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
      en: 'Weathered timber facades, grey tile roofs, and soft ripples along the canal — centuries of quiet craftsmanship shaped around water.',
      zh: '饱经岁月肌理的木构长廊与黛瓦屋檐临水而立，微风拂过水面，映出江南延续数百年的生活尺度。',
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
      en: 'Soft daylight filtering through tall curtains onto dark wood furniture and calligraphy — a quiet pause inside modern Chinese history.',
      zh: '柔和天光透过高窗帘幕落在深色木案与「天下为公」墨迹之上，在安静空间里感受时光沉淀的重量。',
    },
    tag: { en: 'HISTORY & LIGHT', zh: '历史人文' },
  },

  // Row 8 (3 landscape 4:3 — Closing Horizon)
  {
    id: 'jiangnan-hangzhou-bluehour',
    src: '/photos/jiangnan-hangzhou-bluehour.jpg',
    chapter: 'jiangnan',
    chapterLabel: { en: 'Travels & Stillness', zh: '行旅 · 人文与静谧' },
    orientation: 'landscape',
    location: { en: 'Hangzhou Skyline & Lake', zh: '杭州 · 蓝调时刻' },
    title: { en: 'Blue Hour Boats Toward the City', zh: '蓝调时刻的游船与远方天际线' },
    caption: {
      en: 'Looking out from hillside pines across West Lake at dusk, where boats drift calmly beneath a cool blue horizon.',
      zh: '从山坡松林间俯瞰蓝调时刻的湖面，小舟缓缓归岸，远处是静谧而克制的城市轮廓。',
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
      en: 'A quiet pause before dropping in — dark evergreen forests cutting through snow-dusted peaks beneath brooding winter clouds.',
      zh: '出发前在雪道高处短暂停留：浓墨般的冷杉林海铺展在山谷之间，对面是被冬云笼罩的巍峨雪峰。',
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
      en: 'Crisp mountain air, shifting clouds over the Continental Divide, and another quiet, focused day on snow.',
      zh: '冷冽清新的高山空气、在大陆分水岭上翻涌的云层，以及又一个纯粹而专注的雪季周末。',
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
