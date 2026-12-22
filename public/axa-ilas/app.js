/* AXA Hong Kong ILAS Research Hub - Trilingual (SC / TC / EN) + Live Yahoo Finance Engine */

const I18N = {
  sc: {
    htmlLang: "zh-CN",
    pageTitle: "AXA 安盛香港 · 投连险量化投研终端 (AXA HK ILAS Hub)",
    brandPerson: "AXA 安盛投连量化投研",
    brandPractice: "HK ILAS Hub",
    appTitle: "AXA 安盛投连量化投研 · HK ILAS Hub",
    appSub: "香港安盛投连险公开数据库直连 × Yahoo Finance 全球大盘 × 含息总回报与五维量化",
    footerCredit: "AXA HK ILAS Hub · 香港安盛投连险量化投研与含息数据平台（仅供研究与一般资讯参考，非投资建议或保单招揽）",
    btnInstallApp: "📱 安装手机 App",
    themeLight: "日间",
    themeDark: "夜间",
    btnMobInfo: "ⓘ 简介",
    mobTabMarket: "全球大盘",
    mobTabFunds: "AXA 基金",
    mobTabCopy: "话术库",
    mobTabSources: "数据方法",
    newsTitle: "市场异动驱动头条 · Why Markets Are Moving",
    newsSub: "CNBC / Yahoo Finance / BBC 免费直读 + WSJ 摘要免登录 · 仅筛选 12 项大盘相关宏观催化 · 每 10 分钟同步",
    btnRefreshNews: "刷新头条",
    goalSectionTitle: "第一步：先选您的投资目标（一键匹配精选方案）",
    goalSectionSub: "无需死记 200 只基金名字，点选最贴合您现阶段心态的目标，系统自动同步 Top 6 精选与参考搭配比例",
    btnToggleCio: "专业 CIO 五维权重参数 ▾",
    goalIncomeTitle: "💰 稳健收息",
    goalIncomeTag: "月月现金流",
    goalIncomeDesc: "主打年化 5%~11% 官方派息基金，用分红平抑净值波动，适合追求现金流、不想天天盯盘的客户",
    goalBalancedTitle: "⚖️ 攻守平衡",
    goalBalancedTag: "核心主力推荐",
    goalBalancedDesc: "股债跨赛道均衡配置，兼顾长期复利与下行抗跌，适合作为投连险长期核心底仓",
    goalGrowthTitle: "🚀 趋势成长",
    goalGrowthTag: "高弹资本增值",
    goalGrowthDesc: "重点捕捉美股、科技、能源与高动量成长机会，适合能承受 15%+ 波动的进取型客户",
    goalShieldTitle: "🛡️ 避险停泊",
    goalShieldTag: "低波避风港",
    goalShieldDesc: "优先锁定货币基金、短债与极低回撤防线，适合市场动荡期暂避风头或保守稳健资金",
    btnShowAllBuckets: "查看全部篮子",
    btnMobFilter: "筛选",
    btnAddCompare: "对比",
    btnAddedCompare: "已选对比",
    cmpModalTitle: "⚖️ 基金横向 PK 对比（白话定位 × 风险 × 含息收益）",
    cmpModalSub: "一眼看清不同基金之间的互补关系，保留官方全称与代码方便实际配置核对",
    pwaModalTitle: "添加到手机主屏幕（独立 App 模式）",
    pwaModalSub: "桌面直接显示专属 Logo，点击全屏秒开、自动同步最新数据",
    btnGotIt: "我知道了",
    btnRefresh: "↻ 刷新实时数据",
    btnRefreshMarket: "↻ 刷新 Yahoo 大盘",
    tabSourcesPublic: "数据源与量化方法论",
    connPublic: "已同步最新公开数据",
    yahooPublicPill: "Yahoo Finance 实时行情（每 20 秒自动同步 · 点击卡片看走势）",
    statusSnapshot: "已同步",
    methodTitle: "量化指标与五维打分方法论",
    methodSub: "基于 AXA 香港官网公开历史日净值与 Yahoo Finance 全球基准序列真算",
    publicNoHist: "AXA 官网暂未返回该基金的日频历史净值（可能为新成立或已停止交易的选项，上方已展示最新官方 NAV 与基础评估）。<br/>您可直接点击右下角进入 <b>AXA 官网核实官方基金单张 PDF</b>。",
    heroTitle: "AXA 香港投连险量化投研与资产配置平台",
    heroDesc: "同步全球 12 项大盘实时行情与一线宏观催化，直连 AXA 香港旗舰计划全量基金净值与官方分红记录，支持任意基金 1Y/2Y 含息真算与互动组合模拟。",
    heroStatPlans: "覆盖计划",
    btnOpenSimQuick: "组合配置模拟器",
    verifyTitle: "AXA 香港官网公开接口实测验证",
    verifySub: "直连 AXA 香港公开净值接口（getLatestFundPrice / getHistoricalFundPrice）与官方派息总览实时核验",
    bridgeTitle: "今日精选直达 · AXA 核心基金预览",
    bridgeSub: "看完全球宏观大盘后，一键切入当前 AXA 计划得分最高的 3 只代表基金，或直接组合模拟测算",
    btnBridgeSynergy: "保单协同测算",
    btnBridgeSim: "一键模拟 Top 3 组合",
    btnBridgeExplore: "进入全部 AXA 基金 →",
    subTabPicks: "01 · 智能选基 & Top 6",
    subTabSynergy: "02 · 进阶规划 & 分红透视",
    subTabExplorer: "03 · 全量基金库",
    nextFromPicksHint: "想看如何用「前期增值 + 后期分红」承接医疗续保、危疾供款或退休现金流？",
    nextFromSynergyHint: "看懂增值与分红数据后，可直接挑选具体 AXA 基金加入组合模拟：",
    nextFromExplorerHint: "勾选 2–5 只心仪基金后，可随时点底部「组合模拟 & PK」或测算保单协同规划：",
    btnGoSynergy: "进入 02 · 进阶规划 & 分红透视 →",
    btnGoExplorer: "逛 03 · 全量基金库 →",
    btnBackPicks: "← 回到 01 · 智能选基 & Top 6",
    subnavGoal: "目标与 Top 6",
    subnavDiv: "分红 vs 波动",
    subnavSynergy: "保单协同规划",
    subnavExplorer: "全量基金库",
    synBadge: "保险进阶玩法 · 增值 × 分红双引擎",
    synTitle: "AXA 投连险进阶规划：家庭保单与长期现金流引擎",
    synStressBase: "基准情景",
    synStress75: "保守压测 ×75%",
    synQuote: "投连险不是拿来像炒股一样追涨杀跌——无论您 20 岁起步还是 40 岁规划，它都是保险体系的进阶工具：前期靠「全球基金增值」把本金池滚大，中后期靠「高息派息」帮您分担医疗续保、危疾供款或退休现金流。",
    synScMedical: "自愿医保 / 医疗险续保",
    synScCiLife: "危疾 / 人寿保费接棒",
    synScSavings: "储蓄险期供协同",
    synSavAgeLbl: "储蓄险购买年龄",
    synSavSameAge: "同岁起投",
    synSavPlus3: "+3 年后买",
    synSavPlus5: "+5 年后买",
    synSavPay5: "5 年缴",
    synSavPay10: "10 年缴",
    synScRetire: "退休被动现金流",
    synScEdu: "教育金 / 自由定制",
    synLblAge: "1. 投保起步年龄（18–60 岁浮动）",
    synAge25: "25 岁 · 职场起步",
    synAge35: "35 岁 · 家庭主力",
    synAge45: "45 岁 · 提前规划",
    synTargetRefNote: "以上档位仅为香港市场常见情景参考，并非任何特定保单官方费率表，可按您实际保单自由输入。",
    synLblPayMode: "3. AXA 投连险供款方式（HKD）",
    synPayRegular: "每年期缴供款",
    synPayLump: "一次性整付",
    synLblEngines: "4. 双引擎参考回报（扣费前）",
    btnSynSyncAxa: "同步当前 AXA 真实基金池",
    synEngine1Lbl: "引擎① 前期增值积累年化",
    synEngine2Lbl: "引擎② 后期派息承接年率",
    synAdvToggle: "高级精算参数（转换年限 · 通胀 · 费率 · 储蓄险对照）",
    synAdvSwitchLbl: "前期增值滚存年数（之后切换派息承接）",
    synAdvInflLbl: "目标支出基准年增幅",
    synAdvFeeLbl: "估算保单综合年费拖累",
    synAdvSavingsRef: "叠加传统储蓄险参考对照线（仅作稳健对照）",
    synCompliance: "情景演示仅供参考（非任何特定产品官方费率表或保单利益说明）；投资回报、派息及医疗续保保费均属非保证，部分派息可能从资本中拨付；实际配置须完成 FNA 与 RPQ 评估。",
    btnSynPickGrowth: "挑前期增值基金（平衡/成长）→",
    btnSynPickIncome: "挑后期高息派息 Top 6 →",
    btnSynWechat: "微信复盘此规划",
    chSynergy: "🛡️ 保单协同破冰科普（医疗/危疾→投连险）",
    chSynergySub: "跳出炒股思维，讲透「增值×分红」双引擎养保单",
    chDualAxa: "🤝 安盛双单协同话术（投连险 × 储蓄险）",
    chDualAxaSub: "不做二选一对比，讲透「投连险出息 × 储蓄险传承」组合打法",
    chObjection: "🎯 一对一异议破解话术（风控 & 储蓄险对比）",
    chObjectionSub: "回应“怕波动风险大”及“为什么不只买储蓄险”",
    simModalTitle: "AXA 组合配置模拟器 & 横向对比",
    simModalSub: "自由调配 2–5 只安盛基金权重与模拟金额，实时合成近 1 年含息回测曲线、月均派息现金流与最大回撤",
    simTabBuilder: "组合模拟器",
    simTabPk: "逐项参数 PK",
    btnSimEqual: "一键等权",
    btnSimShare: "复制专属方案链接",
    simDisclaimer: "按 AXA 官网公开底层基金近 1 年历史日净值与官方分红记录复利测算，未扣除投连险保单平台费及管理费；过往表现不代表未来回报，股息可能从资本中拨付。",
    btnSimWechat: "微信咨询此组合配置细节",
    btnFooterWechat: "微信咨询 / 预约组合复盘",
    wechatModalTitle: "微信咨询 · 专属组合复盘",
    wechatModalSub: "扫码或长按识别微信二维码，一对一沟通 AXA 投连险基金搭配与保单检视",
    wechatAdvisorName: "AXA 理财规划师 · David Zhang",
    wechatScanTip: "手机端可长按图片识别二维码，或截图保存后在微信扫一扫打开",
    wechatSummaryLabel: "当前模拟组合摘要（添加后可直接粘贴发送）",
    btnCopyInquiry: "复制摘要",
    wechatCompliance: "合规提示：本平台数据仅供一般资讯与投研参考，不构成任何投资邀约或保单招揽。实际香港投连险配置须按监管要求完成财务需要分析（FNA）及风险承受能力评估（RPQ）。",
    planPolaris: "星耀 (Polaris)",
    planPulsar2: "隽宇 II (Pulsar II)",
    planOrion2: "盛域 II (Orion II)",
    planSig3: "盛名 III (Signature III)",
    totalPlans: "覆盖 AXA 计划",
    dataSyncTime: "最新同步",
    unitFund: "只",
    unitPlan: "个计划",
    tabMarket: "全球大盘与要闻",
    tabFunds: "AXA 精选与组合模拟",
    tabCopy: "投连险客户高频发文",
    tabSources: "数据源、定时同步与研报箱",
    connLive: "实时直连服务已就绪",
    connOffline: "离线快照模式（双击 start.command 开启实时直连）",
    yahooLivePill: "Yahoo Finance 实时大盘（点击卡片看交互走势）",
    yahooOfflinePill: "Yahoo Finance 快照行情（启动 server.py 可实时刷新）",
    macroPulseTitle: "今日全球大盘速读脉络（基于 Yahoo Finance 实时收盘自动生成）",
    assetStrengthTitle: "全球大类资产涨跌幅强弱对比",
    assetStrengthSub: "绿色走强 · 红色承压 · 随上方 1D / 1M / YTD / 1Y 周期联动",
    cioTitle: "CIO 买方投研五维量化打分模型（满分 100 分）",
    cioSub: "拖动下方权重滑块或切换场景，实时重算当前 AXA 计划全量基金评分与 Top 6 核心精选",
    preBalanced: "⚖️ 攻守均衡",
    preDefense: "🛡️ 动荡防守（重抗跌/派息）",
    preGrowth: "🚀 趋势进攻（重动量/弹性）",
    wMacro: "① 宏观顺风",
    wMacroDesc: "近 30D/6M/1Y 真实动量与当前宏观赛道顺风契合度",
    wSharpe: "② 夏普收益效率",
    wSharpeDesc: "单位波动率带来的超额回报（相对无风险利率真算）",
    wMoat: "③ 资管与赛道护城河",
    wMoatDesc: "国际一线基金公司品牌、净值稳定性与运作延续性",
    wDefense: "④ 下行抗跌与派息",
    wDefenseDesc: "最大回撤（MDD）控制能力与派息份额现金流保护",
    wDiversify: "⑤ 跨象限分散度",
    wDiversifyDesc: "股债/多资产低相关性，避免单一赛道追高套牢",
    top6Sub: "严格按五维综合得分由高到低同步选取 Top 6 核心精选（切换攻守均衡 / 动荡防守 / 趋势进攻实时联动），所有含息总回报与夏普均计入 AXA 官方分红",
    chkDivTop6: "跨赛道分散约束（每赛道最多 2 只）",
    chkHighDiv: "仅看吃分红 (≥4%)",
    divVizTitle: "分红派息 vs. 纯波动收益可视化（含息总回报归因对比）",
    divVizSub: "直观区分「吃分红现金流」与「纯波动资本增值」基金：为什么高派息基金净值微跌，加上官方分红后总回报仍保持稳健",
    styleAll: "全部旗舰",
    styleIncome: "💰 吃分红高息",
    styleGrowth: "📈 纯波动成长",
    decompTitle: "收益拆解：纯净值涨跌 + 12M 官方分红 = 含息总回报",
    scatterTitle: "年化波动率 vs. 1Y 含息总回报分布（金环 = 吃分红）",
    legPrice: "纯净值",
    legDiv: "分红收益",
    legTotal: "含息总回报",
    btnOfficialDivPdf: "📄 AXA 官方派息总览 PDF ↗",
    styleTagIncome: "吃分红",
    styleTagBalanced: "息价兼顾",
    styleTagGrowth: "纯吃波动",
    msTotal1y: "含息 1Y",
    msYtd: "今年 YTD",
    msPrice1y: "纯净值",
    msDivYield: "年化派息",
    top6SortScore: "五维综合分",
    top6SortYtd: "🔥 今年涨幅 YTD ↓",
    top6SortDiv: "💰 派息率 ↓",
    sortScore: "排序：五维综合分（高→低）",
    sortScoreAsc: "五维综合分（低→高）",
    sortYtdDesc: "🔥 今年涨幅 YTD（高→低）",
    sortYtdAsc: "今年涨幅 YTD（低→高）",
    sort1yDesc: "📈 近 1 年含息（高→低）",
    sort1yAsc: "近 1 年含息（低→高）",
    sortDivDesc: "💰 年化派息率（高→低）",
    sortDivAsc: "年化派息率（低→高）",
    kpiTotal1y: "1Y 含息总回报",
    kpiPrice1y: "1Y 纯净值涨跌",
    kpiDivYield: "12M 官方派息率",
    benchNone: "不叠加大盘（看含息总回报 vs 纯净值）",
    searchPlaceholder: "搜索基金代码 / 中英文名 / 基金公司（如 聯博、貝萊德、PIMCO、科技、派息、HKD）...",
    chkActive: "仅看在售活跃",
    chkDiv: "仅看派息份额",
    chkVerified: "仅看已真算历史",
    thCode: "代码",
    thName: "基金名称 / 管理人",
    thSector: "赛道 / 特征",
    thNav: "最新净值 / 估值日",
    thYtd: "今年 YTD",
    th1YCol: "含息 1Y",
    thDiv: "派息率",
    th1Y: "今年 YTD / 含息1Y / 派息率",
    thScore: "五维总分",
    thAction: "按需深拉 & 官方单张",
    scoreCap: "综合得分",
    divTag: "派息份额",
    divShort: "派息",
    lightScreen: "轻索引初筛",
    clickCompute: "点击真算",
    clickComputeLong: "按需点击真算",
    statusActive: "在售",
    statusClosed: "暂停新投",
    btnDeepChart: "深度走势 & 真算",
    btnDeepShort: "深度真算",
    btnFactsheetShort: "安盛官网",
    btnFactsheet: "🏛️ 安盛官网该基金文件页 ↗",
    btnAxaOfficialPage: "🏛️ 安盛官网该基金文件页 ↗",
    btnDirectPdf: "📄 直开基金报告 PDF ↗",
    btnKfs: "📋 产品资料概要 KFS ↗",
    divCurveToggleLabel: "📊 曲线模式（含分红 vs 不含分红）：",
    curveBoth: "双线叠加对比",
    curveWithDiv: "💰 仅看含分红",
    curveNoDiv: "📉 仅看不含分红",
    btnOpenYahoo: "📈 在 Yahoo Finance 查看 ↗",
    btnPull1Y: "1Y 真算",
    btnPull2Y: "2Y 真算",
    benchCompareLabel: "📉 Yahoo Finance 大盘对比：",
    alphaLabel: "相对超额 Alpha",
    kpi30d: "近 30 日",
    kpi6m: "近 6 个月",
    kpiYtd: "年初至今 YTD",
    kpi1y: "近 1 年回报",
    kpiVol: "年化波动率",
    kpiMddSharpe: "最大回撤 / 夏普",
    mkpi1d: "日涨跌",
    mkpi1m: "近 1 个月",
    mkpi3m: "近 3 个月",
    mkpiYtd: "年初至今 YTD",
    mkpi1y: "近 1 年",
    mkpiVolMdd: "年化波动 / 最大回撤",
    ms1y: "近1年",
    msVol: "年化波动",
    msMdd: "最大回撤",
    msSharpe: "夏普",
    yearlyPerfLabel: "区间历年表现",
    tradingDaysUnit: "个交易日真算",
    loadingHistory: "正在直连 AXA 香港官网拉取真实日频净值序列（约 3~6 秒）...",
    loadingMarketHistory: "正在直连 Yahoo Finance 拉取历史大盘走势...",
    offlineNoHist: "当前为离线预览模式，该基金尚未预热历史净值。<br/>请双击项目目录下的 <b>start.command</b> 启动本地实时服务，即可现场秒拉 AXA 官网全部 20+ 计划任意基金的历史净值！",
    offlineNoMarketHist: "当前为离线模式，暂无该周期历史缓存。请运行 start.command 启动本地服务即可实时拉取 Yahoo Finance 任意周期历史走势。",
    noEnoughPts: "暂无足够历史数据点",
    copyStudioTitle: "香港安盛投连险 · 客户高频发文智库",
    copyStudioSub: "自动注入 Yahoo Finance 今日真实大盘行情 + 当前选中 AXA 计划及 Top 精选基金真实净值数据，内置香港合规声明",
    btnRegen: "重新生成",
    btnCopyText: "一键复制全文",
    chWechat: "💬 微信朋友圈速评",
    chWechatSub: "克制专业、有记忆点，适合午间或晚间发圈",
    chWhatsapp: "📱 WhatsApp 客户跟进",
    chWhatsappSub: "适合港人/跨境客户一对一问候与组合检视邀约",
    chArticle: "📰 小红书 / 公众号深度长文",
    chArticleSub: "宏观大盘 + AXA 投连险五维筛选逻辑 + 风险教育",
    chVip: "💎 VIP 持仓检视私信",
    chVipSub: "针对已持有星耀/隽宇II保单客户的再平衡建议",
    srcTitle: "AXA 香港官网公开数据接口 & Yahoo Finance 大盘架构",
    srcSub: "零第三方库依赖 · 纯 Python 标准库直连 · 本地磁盘持久化缓存",
    btnCheckStatus: "检测接口状态",
    srcCol1: "数据源模块",
    srcCol2: "公开接口地址 (Endpoint)",
    srcCol3: "用途说明",
    srcCol4: "状态",
    cronTitle: "每周一 / 三 / 五 自动同步配置 (macOS)",
    cronSub: "自动更新 data/snapshot.json 与 web/initial_data.js",
    btnCopyCmd: "复制命令",
    inboxTitle: "本地研报与晨星 PDF 投喂箱 (inbox/)",
    inboxSub: "放入 ~/Documents/AXA-ILAS-Research/inbox/ 的资料将在此显示",
    statusConnected: "已连通",
    statusNeedServer: "需启动 server.py",
    updatedLabel: "更新时间",
    compliance: "【香港投连险合规免责声明】以上资讯及量化指标仅供内部研究与一般市场资讯参考，并不构成任何投资建议、要约、招揽或保证回报。投资相连寿险计划（ILAS）由安盛保险（百慕达）有限公司承保，涉及投资风险及费用，投资选择之价格可升亦可跌，过往表现并非未来业绩之指引。作出任何投资决定前，请细阅相关产品小册子、产品资料概要及投资选择小册子，并结合个人风险承受能力审慎评估。",
    quadMap: {
      core_alpha: "高夏普核心进攻",
      defensive_yield: "稳健抗跌防线",
      high_beta: "高弹性动量",
      watch: "观察 / 逆向区"
    },
    marketGroups: [
      { code: "all", label: "全部 12 项大盘" },
      { code: "equity", label: "全球股指" },
      { code: "rates_vol", label: "利率 & 恐慌" },
      { code: "comm_fx", label: "黄金 / 原油 / 汇率" }
    ],
    sourceRows: [
      ["AXA 计划目录", "https://www.axa.com.hk/fund-prices/getCategoryList", "获取 AXA 香港全部 20+ 个投连险计划编码与三语名称"],
      ["AXA 最新净值表", "https://www.axa.com.hk/fund-prices/getLatestFundPrice?planName=RP6W", "按计划拉取全部 150~196 只基金最新 NAV / 买入卖出价 / 估值日"],
      ["AXA 日频历史净值", "https://www.axa.com.hk/fund-prices/getHistoricalFundPrice", "按需拉取任意基金真实日频历史价格，用于真算波动率、夏普与最大回撤"],
      ["AXA 基金档案与单张", "https://www.axa.com.hk/fund-prices/getFundList & getFundInfoList", "获取在售活跃状态、派息标志、成立日与官方中英文基金单张直达链接"],
      ["Yahoo Finance 全球大盘", "https://query1.finance.yahoo.com/v8/finance/chart/ (+ query2 备援)", "直连拉取标普 500、纳指 100、道指、恒指、上证、日经、欧股、10Y 美债、VIX、黄金、原油、USD/HKD 及历史走势与 Alpha 对比"]
    ],
    toastNoSnap: "未找到快照数据，请先运行 python3 server.py 或 scripts/sync_axa_cache.py",
    toastCopied: "已复制全文（含香港合规免责声明）",
    toastCronCopied: "已复制同步与定时任务命令",
    toastOfflineRefresh: "当前为离线快照模式；双击 start.command 启动本地服务即可一键实时刷新",
    toastRefreshingAll: "正在实时直连 AXA 官网 & Yahoo Finance 刷新数据...",
    toastRefreshingMarket: "正在直连 Yahoo Finance 刷新全球大盘...",
    toastMarketRefreshed: "Yahoo Finance 全球大盘已更新",
    toastPlanOffline: "该计划未预热，请运行 start.command 启动实时服务以拉取全部 20+ 计划",
    toastOfflineHistHint: "离线模式展示已预热 1Y 历史；启动 start.command 可实时拉取任意基金多年净值",
    toastOfflineStatus: "离线快照模式：双击 start.command 启动本地服务即可开启全部实时接口"
  },

  tc: {
    htmlLang: "zh-HK",
    pageTitle: "AXA 安盛香港 · 投連險量化投研終端 (AXA HK ILAS Hub)",
    brandPerson: "AXA 安盛投連量化投研",
    brandPractice: "HK ILAS Hub",
    appTitle: "AXA 安盛投連量化投研 · HK ILAS Hub",
    appSub: "香港安盛投連險公開數據庫直連 × Yahoo Finance 環球大市 × 含息總回報與五維量化",
    footerCredit: "AXA HK ILAS Hub · 香港安盛投連險量化投研與含息數據平台（僅供研究與一般資訊參考，非投資建議或保單招攬）",
    btnInstallApp: "📱 安裝手機 App",
    themeLight: "日間",
    themeDark: "夜間",
    btnMobInfo: "ⓘ 簡介",
    mobTabMarket: "環球大市",
    mobTabFunds: "AXA 基金",
    mobTabCopy: "話術庫",
    mobTabSources: "數據方法",
    newsTitle: "市場異動驅動頭條 · Why Markets Are Moving",
    newsSub: "CNBC / Yahoo Finance / BBC 免費直讀 + WSJ 摘要免登入 · 僅篩選 12 項大市相關宏觀催化 · 每 10 分鐘同步",
    btnRefreshNews: "刷新頭條",
    goalSectionTitle: "第一步：先選您的投資目標（一鍵匹配精選方案）",
    goalSectionSub: "無需死記 200 隻基金名字，點選最貼合您現階段心態的目標，系統自動同步 Top 6 精選與參考搭配比例",
    btnToggleCio: "專業 CIO 五維權重參數 ▾",
    goalIncomeTitle: "💰 穩健收息",
    goalIncomeTag: "月月現金流",
    goalIncomeDesc: "主打年化 5%~11% 官方派息基金，用分紅平抑淨值波動，適合追求現金流、不想天天盯盤的客戶",
    goalBalancedTitle: "⚖️ 攻守平衡",
    goalBalancedTag: "核心主力推薦",
    goalBalancedDesc: "股債跨賽道均衡配置，兼顧長期複利與下行抗跌，適合作為投連險長期核心底倉",
    goalGrowthTitle: "🚀 趨勢成長",
    goalGrowthTag: "高彈資本增值",
    goalGrowthDesc: "重點捕捉美股、科技、能源與高動量成長機會，適合能承受 15%+ 波動的進取型客戶",
    goalShieldTitle: "🛡️ 避險停泊",
    goalShieldTag: "低波避風港",
    goalShieldDesc: "優先鎖定貨幣基金、短債與極低回撤防線，適合市場動盪期暫避風頭或保守穩健資金",
    btnShowAllBuckets: "查看全部籃子",
    btnMobFilter: "篩選",
    btnAddCompare: "對比",
    btnAddedCompare: "已選對比",
    cmpModalTitle: "⚖️ 基金橫向 PK 對比（白話定位 × 風險 × 含息回報）",
    cmpModalSub: "一眼看清不同基金之間的互補關係，保留官方全稱與代號方便實際配置核對",
    pwaModalTitle: "加入到手機主畫面（獨立 App 模式）",
    pwaModalSub: "桌面直接顯示專屬 Logo，點擊全螢幕秒開、自動同步最新數據",
    btnGotIt: "我知道了",
    btnRefresh: "↻ 刷新即時數據",
    btnRefreshMarket: "↻ 刷新 Yahoo 大市",
    tabSourcesPublic: "數據源與量化方法論",
    connPublic: "已同步最新公開數據",
    yahooPublicPill: "Yahoo Finance 即時行情（每 20 秒自動同步 · 點擊卡片看走勢）",
    statusSnapshot: "已同步",
    methodTitle: "量化指標與五維打分方法論",
    methodSub: "基於 AXA 香港官網公開歷史日淨值與 Yahoo Finance 環球基準序列真算",
    publicNoHist: "AXA 官網暫未返回該基金的日頻歷史淨值（可能為新成立或已停止交易的選項，上方已展示最新官方 NAV 與基礎評估）。<br/>您可直接點擊右下角進入 <b>AXA 官網核實官方基金單張 PDF</b>。",
    heroTitle: "AXA 香港投連險量化投研與資產配置平台",
    heroDesc: "同步環球 12 項大市即時行情與一線宏觀催化，直連 AXA 香港旗艦計劃全量基金淨值與官方分紅記錄，支援任意基金 1Y/2Y 含息真算與互動組合模擬。",
    heroStatPlans: "覆蓋計劃",
    btnOpenSimQuick: "組合配置模擬器",
    verifyTitle: "AXA 香港官網公開接口實測驗證",
    verifySub: "直連 AXA 香港公開淨值接口（getLatestFundPrice / getHistoricalFundPrice）與官方派息總覽即時核驗",
    bridgeTitle: "今日精選直達 · AXA 核心基金預覽",
    bridgeSub: "看完環球宏觀大市後，一鍵切入當前 AXA 計劃得分最高的 3 隻代表基金，或直接組合模擬測算",
    btnBridgeSynergy: "保單協同測算",
    btnBridgeSim: "一鍵模擬 Top 3 組合",
    btnBridgeExplore: "進入全部 AXA 基金 →",
    subTabPicks: "01 · 智能選基 & Top 6",
    subTabSynergy: "02 · 進階規劃 & 分紅透視",
    subTabExplorer: "03 · 全量基金庫",
    nextFromPicksHint: "想睇點樣用「前期增值 + 後期分紅」承接醫療續保、危疾供款或退休現金流？",
    nextFromSynergyHint: "睇明增值與分紅數據後，可直接揀選具體 AXA 基金加入組合模擬：",
    nextFromExplorerHint: "勾選 2–5 隻心儀基金後，可隨時按底部「組合模擬 & PK」或測算保單協同規劃：",
    btnGoSynergy: "進入 02 · 進階規劃 & 分紅透視 →",
    btnGoExplorer: "逛 03 · 全量基金庫 →",
    btnBackPicks: "← 返回 01 · 智能選基 & Top 6",
    subnavGoal: "目標與 Top 6",
    subnavDiv: "分紅 vs 波動",
    subnavSynergy: "保單協同規劃",
    subnavExplorer: "全量基金庫",
    synBadge: "保險進階玩法 · 增值 × 分紅雙引擎",
    synTitle: "AXA 投連險進階規劃：家庭保單與長期現金流引擎",
    synStressBase: "基準情景",
    synStress75: "保守壓測 ×75%",
    synQuote: "投連險唔係拎嚟當股票追升殺跌——無論您 20 歲起步定係 40 歲規劃，佢都係保險體系嘅進階工具：前期靠「環球基金增值」將本金池滾大，中後期靠「高息派息」幫您分擔醫療續保、危疾供款或退休現金流。",
    synScMedical: "自願醫保 / 醫療險續保",
    synScCiLife: "危疾 / 人壽保費接棒",
    synScSavings: "儲蓄險期供協同",
    synSavAgeLbl: "儲蓄險購買年齡",
    synSavSameAge: "同歲起投",
    synSavPlus3: "+3 年後買",
    synSavPlus5: "+5 年後買",
    synSavPay5: "5 年繳",
    synSavPay10: "10 年繳",
    synScRetire: "退休被動現金流",
    synScEdu: "教育金 / 自由訂製",
    synLblAge: "1. 投保起步年齡（18–60 歲浮動）",
    synAge25: "25 歲 · 職場起步",
    synAge35: "35 歲 · 家庭主力",
    synAge45: "45 歲 · 提前規劃",
    synTargetRefNote: "以上檔位僅為香港市場常見情景參考，並非任何特定保單官方費率表，可按您實際保單自由輸入。",
    synLblPayMode: "3. AXA 投連險供款方式（HKD）",
    synPayRegular: "每年期繳供款",
    synPayLump: "一次性整付",
    synLblEngines: "4. 雙引擎參考回報（扣費前）",
    btnSynSyncAxa: "同步當前 AXA 真實基金池",
    synEngine1Lbl: "引擎① 前期增值累積年化",
    synEngine2Lbl: "引擎② 後期派息承接年率",
    synAdvToggle: "高級精算參數（轉換年限 · 通脹 · 費率 · 儲蓄險對照）",
    synAdvSwitchLbl: "前期增值滾存年數（之後切換派息承接）",
    synAdvInflLbl: "目標支出基準年增幅",
    synAdvFeeLbl: "估算保單綜合年費拖累",
    synAdvSavingsRef: "疊加傳統儲蓄險參考對照線（僅作穩健對照）",
    synCompliance: "情景演示僅供參考（非任何特定產品官方費率表或保單利益說明）；投資回報、派息及醫療續保保費均屬非保證，部分派息可能從資本中撥付；實際配置須完成 FNA 與 RPQ 評估。",
    btnSynPickGrowth: "揀前期增值基金（平衡/成長）→",
    btnSynPickIncome: "揀後期高息派息 Top 6 →",
    btnSynWechat: "微信覆盤此規劃",
    chSynergy: "🛡️ 保單協同破冰科普（醫療/危疾→投連險）",
    chSynergySub: "跳出炒股思維，講透「增值×分紅」雙引擎養保單",
    chDualAxa: "🤝 安盛雙單協同話術（投連險 × 儲蓄險）",
    chDualAxaSub: "不做二選一對比，講透「投連險出息 × 儲蓄險傳承」組合打法",
    chObjection: "🎯 一對一異議破解話術（風控 & 儲蓄險對比）",
    chObjectionSub: "回應「怕波動風險大」及「點解唔只買儲蓄險」",
    simModalTitle: "AXA 組合配置模擬器 & 橫向對比",
    simModalSub: "自由調配 2–5 隻安盛基金權重與模擬金額，即時合成近 1 年含息回測曲線、月均派息現金流與最大回撤",
    simTabBuilder: "組合模擬器",
    simTabPk: "逐項參數 PK",
    btnSimEqual: "一鍵等權",
    btnSimShare: "複製專屬方案連結",
    simDisclaimer: "按 AXA 官網公開底層基金近 1 年歷史日淨值與官方分紅記錄複利測算，未扣除投連險保單平台費及管理費；過往表現不代表未來回報，股息可能從資本中撥付。",
    btnSimWechat: "微信諮詢此組合配置細節",
    btnFooterWechat: "微信諮詢 / 預約組合覆盤",
    wechatModalTitle: "微信諮詢 · 專屬組合覆盤",
    wechatModalSub: "掃碼或長按識別微信二維碼，一對一溝通 AXA 投連險基金搭配與保單檢視",
    wechatAdvisorName: "AXA 理財規劃師 · David Zhang",
    wechatScanTip: "手機端可長按圖片識別二維碼，或截圖儲存後在微信掃一掃開啟",
    wechatSummaryLabel: "當前模擬組合摘要（新增後可直接貼上傳送）",
    btnCopyInquiry: "複製摘要",
    wechatCompliance: "合規提示：本平台數據僅供一般資訊與投研參考，不構成任何投資邀約或保單招攬。實際香港投連險配置須按監管要求完成財務需要分析（FNA）及風險承受能力評估（RPQ）。",
    planPolaris: "星耀 (Polaris)",
    planPulsar2: "雋宇 II (Pulsar II)",
    planOrion2: "盛域 II (Orion II)",
    planSig3: "盛名 III (Signature III)",
    totalPlans: "覆蓋 AXA 計劃",
    dataSyncTime: "最新同步",
    unitFund: "隻",
    unitPlan: "個計劃",
    tabMarket: "環球大市與要聞",
    tabFunds: "AXA 精選與組合模擬",
    tabCopy: "投連險客戶高頻發文",
    tabSources: "數據源、定時同步與研報箱",
    connLive: "即時直連服務已就緒",
    connOffline: "離線快照模式（雙擊 start.command 開啟即時直連）",
    yahooLivePill: "Yahoo Finance 即時大市（點擊卡片查閱互動走勢）",
    yahooOfflinePill: "Yahoo Finance 快照行情（啟動 server.py 可即時刷新）",
    macroPulseTitle: "今日環球大市速讀脈絡（基於 Yahoo Finance 即時收盤自動生成）",
    assetStrengthTitle: "環球大類資產漲跌幅強弱對比",
    assetStrengthSub: "綠色走強 · 紅色承壓 · 隨上方 1D / 1M / YTD / 1Y 週期聯動",
    cioTitle: "CIO 買方投研五維量化打分模型（滿分 100 分）",
    cioSub: "拖動下方權重滑塊或切換場景，即時重算當前 AXA 計劃全量基金評分與 Top 6 核心精選",
    preBalanced: "⚖️ 攻守均衡",
    preDefense: "🛡️ 動盪防守（重抗跌/派息）",
    preGrowth: "🚀 趨勢進攻（重動量/彈性）",
    wMacro: "① 宏觀順風",
    wMacroDesc: "近 30D/6M/1Y 真實動量與當前宏觀賽道順風契合度",
    wSharpe: "② 夏普收益效率",
    wSharpeDesc: "單位波動率帶來的超額回報（相對無風險利率真算）",
    wMoat: "③ 資管與賽道護城河",
    wMoatDesc: "國際一線基金公司品牌、淨值穩定性與運作延續性",
    wDefense: "④ 下行抗跌與派息",
    wDefenseDesc: "最大回撤（MDD）控制能力與派息份額現金流保護",
    wDiversify: "⑤ 跨象限分散度",
    wDiversifyDesc: "股債/多資產低相關性，避免單一賽道追高套牢",
    top6Sub: "嚴格按五維綜合得分由高到低同步選取 Top 6 核心精選（切換攻守均衡 / 動盪防守 / 趨勢進攻即時聯動），所有含息總回報與夏普均計入 AXA 官方分紅",
    chkDivTop6: "跨賽道分散約束（每賽道最多 2 隻）",
    chkHighDiv: "僅看吃分紅 (≥4%)",
    divVizTitle: "分紅派息 vs. 純波動收益可視化（含息總回報歸因對比）",
    divVizSub: "直觀區分「吃分紅現金流」與「純波動資本增值」基金：點解高派息基金淨值微跌，加上官方分紅後總回報仍保持穩健",
    styleAll: "全部旗艦",
    styleIncome: "💰 吃分紅高息",
    styleGrowth: "📈 純波動成長",
    decompTitle: "收益拆解：純淨值漲跌 + 12M 官方分紅 = 含息總回報",
    scatterTitle: "年化波動率 vs. 1Y 含息總回報分佈（金環 = 吃分紅）",
    legPrice: "純淨值",
    legDiv: "分紅收益",
    legTotal: "含息總回報",
    btnOfficialDivPdf: "📄 AXA 官方派息總覽 PDF ↗",
    styleTagIncome: "吃分紅",
    styleTagBalanced: "息價兼顧",
    styleTagGrowth: "純吃波動",
    msTotal1y: "含息 1Y",
    msYtd: "今年 YTD",
    msPrice1y: "純淨值",
    msDivYield: "年化派息",
    top6SortScore: "五維綜合分",
    top6SortYtd: "🔥 今年升幅 YTD ↓",
    top6SortDiv: "💰 派息率 ↓",
    sortScore: "排序：五維綜合分（高→低）",
    sortScoreAsc: "五維綜合分（低→高）",
    sortYtdDesc: "🔥 今年升幅 YTD（高→低）",
    sortYtdAsc: "今年升幅 YTD（低→高）",
    sort1yDesc: "📈 近 1 年含息（高→低）",
    sort1yAsc: "近 1 年含息（低→高）",
    sortDivDesc: "💰 年化派息率（高→低）",
    sortDivAsc: "年化派息率（低→高）",
    kpiTotal1y: "1Y 含息總回報",
    kpiPrice1y: "1Y 純淨值漲跌",
    kpiDivYield: "12M 官方派息率",
    benchNone: "不疊加大市（看含息總回報 vs 純淨值）",
    searchPlaceholder: "搜尋基金代號 / 中英文名 / 基金公司（如 聯博、貝萊德、PIMCO、科技、派息、HKD）...",
    chkActive: "僅看在售活躍",
    chkDiv: "僅看派息份額",
    chkVerified: "僅看已真算歷史",
    thCode: "代號",
    thName: "基金名稱 / 管理人",
    thSector: "賽道 / 特徵",
    thNav: "最新淨值 / 估值日",
    thYtd: "今年 YTD",
    th1YCol: "含息 1Y",
    thDiv: "派息率",
    th1Y: "今年 YTD / 含息1Y / 派息率",
    thScore: "五維總分",
    thAction: "按需深拉 & 官方單張",
    scoreCap: "綜合得分",
    divTag: "派息份額",
    divShort: "派息",
    lightScreen: "輕索引初篩",
    clickCompute: "點擊真算",
    clickComputeLong: "按需點擊真算",
    statusActive: "在售",
    statusClosed: "暫停新投",
    btnDeepChart: "深度走勢 & 真算",
    btnDeepShort: "深度真算",
    btnFactsheetShort: "安盛官網",
    btnFactsheet: "🏛️ 安盛官網該基金文件頁 ↗",
    btnAxaOfficialPage: "🏛️ 安盛官網該基金文件頁 ↗",
    btnDirectPdf: "📄 直開基金報告 PDF ↗",
    btnKfs: "📋 產品資料概要 KFS ↗",
    divCurveToggleLabel: "📊 曲線模式（含分紅 vs 不含分紅）：",
    curveBoth: "雙線疊加對比",
    curveWithDiv: "💰 僅看含分紅",
    curveNoDiv: "📉 僅看不含分紅",
    btnOpenYahoo: "📈 在 Yahoo Finance 查看 ↗",
    btnPull1Y: "1Y 真算",
    btnPull2Y: "2Y 真算",
    benchCompareLabel: "📉 Yahoo Finance 大市對比：",
    alphaLabel: "相對超額 Alpha",
    kpi30d: "近 30 日",
    kpi6m: "近 6 個月",
    kpiYtd: "年初至今 YTD",
    kpi1y: "近 1 年回報",
    kpiVol: "年化波動率",
    kpiMddSharpe: "最大回撤 / 夏普",
    mkpi1d: "日漲跌",
    mkpi1m: "近 1 個月",
    mkpi3m: "近 3 個月",
    mkpiYtd: "年初至今 YTD",
    mkpi1y: "近 1 年",
    mkpiVolMdd: "年化波動 / 最大回撤",
    ms1y: "近1年",
    msVol: "年化波動",
    msMdd: "最大回撤",
    msSharpe: "夏普",
    yearlyPerfLabel: "區間歷年表現",
    tradingDaysUnit: "個交易日真算",
    loadingHistory: "正在直連 AXA 香港官網拉取真實日頻淨值序列（約 3~6 秒）...",
    loadingMarketHistory: "正在直連 Yahoo Finance 拉取歷史大市走勢...",
    offlineNoHist: "當前為離線預覽模式，該基金尚未預熱歷史淨值。<br/>請雙擊項目目錄下的 <b>start.command</b> 啟動本地即時服務，即可現場秒拉 AXA 官網全部 20+ 計劃任意基金的歷史淨值！",
    offlineNoMarketHist: "當前為離線模式，暫無該週期歷史緩存。請運行 start.command 啟動本地服務即可即時拉取 Yahoo Finance 任意週期歷史走勢。",
    noEnoughPts: "暫無足夠歷史數據點",
    copyStudioTitle: "香港安盛投連險 · 客戶高頻發文智庫",
    copyStudioSub: "自動注入 Yahoo Finance 今日真實大市行情 + 當前選中 AXA 計劃及 Top 精選基金真實淨值數據，內置香港合規聲明",
    btnRegen: "重新生成",
    btnCopyText: "一鍵複製全文",
    chWechat: "💬 微信朋友圈速評",
    chWechatSub: "克制專業、有記憶點，適合午間或晚間發圈",
    chWhatsapp: "📱 WhatsApp 客戶跟進",
    chWhatsappSub: "適合港人/跨境客戶一對一問候與組合檢視邀約",
    chArticle: "📰 小紅書 / 公眾號深度長文",
    chArticleSub: "宏觀大市 + AXA 投連險五維篩選邏輯 + 風險教育",
    chVip: "💎 VIP 持倉檢視私訊",
    chVipSub: "針對已持有星耀/雋宇II保單客戶的再平衡建議",
    srcTitle: "AXA 香港官網公開數據接口 & Yahoo Finance 大市架構",
    srcSub: "零第三方庫依賴 · 純 Python 標準庫直連 · 本地磁盤持久化緩存",
    btnCheckStatus: "檢測接口狀態",
    srcCol1: "數據源模塊",
    srcCol2: "公開接口地址 (Endpoint)",
    srcCol3: "用途說明",
    srcCol4: "狀態",
    cronTitle: "每周一 / 三 / 五 自動同步配置 (macOS)",
    cronSub: "自動更新 data/snapshot.json 與 web/initial_data.js",
    btnCopyCmd: "複製命令",
    inboxTitle: "本地研報與晨星 PDF 投餵箱 (inbox/)",
    inboxSub: "放入 ~/Documents/AXA-ILAS-Research/inbox/ 的資料將在此顯示",
    statusConnected: "已連通",
    statusNeedServer: "需啟動 server.py",
    updatedLabel: "更新時間",
    compliance: "【香港投連險合規免責聲明】以上資訊及量化指標僅供內部研究與一般市場資訊參考，並不構成任何投資建議、要約、招攬或保證回報。投資相連壽險計劃（ILAS）由安盛保險（百慕達）有限公司承保，涉及投資風險及費用，投資選擇之價格可升亦可跌，過往表現並非未來業績之指引。作出任何投資決定前，請細閱相關產品小冊子、產品資料概要及投資選擇小冊子，並結合個人風險承受能力審慎評估。",
    quadMap: {
      core_alpha: "高夏普核心進攻",
      defensive_yield: "穩健抗跌防線",
      high_beta: "高彈性動量",
      watch: "觀察 / 逆向區"
    },
    marketGroups: [
      { code: "all", label: "全部 12 項大市" },
      { code: "equity", label: "環球股指" },
      { code: "rates_vol", label: "利率 & 恐慌" },
      { code: "comm_fx", label: "黃金 / 原油 / 匯率" }
    ],
    sourceRows: [
      ["AXA 計劃目錄", "https://www.axa.com.hk/fund-prices/getCategoryList", "獲取 AXA 香港全部 20+ 個投連險計劃編碼與三語名稱"],
      ["AXA 最新淨值表", "https://www.axa.com.hk/fund-prices/getLatestFundPrice?planName=RP6W", "按計劃拉取全部 150~196 隻基金最新 NAV / 買入賣出價 / 估值日"],
      ["AXA 日頻歷史淨值", "https://www.axa.com.hk/fund-prices/getHistoricalFundPrice", "按需拉取任意基金真實日頻歷史價格，用於真算波動率、夏普與最大回撤"],
      ["AXA 基金檔案與單張", "https://www.axa.com.hk/fund-prices/getFundList & getFundInfoList", "獲取在售活躍狀態、派息標誌、成立日與官方中英文基金單張直達連結"],
      ["Yahoo Finance 環球大市", "https://query1.finance.yahoo.com/v8/finance/chart/ (+ query2 備援)", "直連拉取標普 500、納指 100、道指、恆指、上證、日經、歐股、10Y 美債、VIX、黃金、原油、USD/HKD 及歷史走勢與 Alpha 對比"]
    ],
    toastNoSnap: "未找到快照數據，請先運行 python3 server.py 或 scripts/sync_axa_cache.py",
    toastCopied: "已複製全文（含香港合規免責聲明）",
    toastCronCopied: "已複製同步與定時任務命令",
    toastOfflineRefresh: "當前為離線快照模式；雙擊 start.command 啟動本地服務即可一鍵即時刷新",
    toastRefreshingAll: "正在即時直連 AXA 官網 & Yahoo Finance 刷新數據...",
    toastRefreshingMarket: "正在直連 Yahoo Finance 刷新環球大市...",
    toastMarketRefreshed: "Yahoo Finance 環球大市已更新",
    toastPlanOffline: "該計劃未預熱，請運行 start.command 啟動即時服務以拉取全部 20+ 計劃",
    toastOfflineHistHint: "離線模式展示已預熱 1Y 歷史；啟動 start.command 可即時拉取任意基金多年淨值",
    toastOfflineStatus: "離線快照模式：雙擊 start.command 啟動本地服務即可開啟全部即時接口"
  },

  en: {
    htmlLang: "en",
    pageTitle: "AXA HK ILAS · Quantitative Research & Dividend Hub",
    brandPerson: "AXA HK ILAS Research",
    brandPractice: "Quant Hub",
    appTitle: "AXA HK ILAS Research · Quant Hub",
    appSub: "AXA HK Public Fund Universe × Yahoo Finance Global Markets × Dividend Total-Return & 5D Scoring",
    footerCredit: "AXA HK ILAS Hub · Independent Quantitative Research & Dividend Analytics (For general information only; not investment advice or solicitation)",
    btnInstallApp: "📱 Install App",
    themeLight: "Light",
    themeDark: "Dark",
    btnMobInfo: "ⓘ Info",
    mobTabMarket: "Markets",
    mobTabFunds: "AXA Funds",
    mobTabCopy: "Scripts",
    mobTabSources: "Data",
    newsTitle: "Why Markets Are Moving · Curated Headlines",
    newsSub: "CNBC / Yahoo Finance / BBC free full articles + WSJ key summaries · Filtered for our 12 benchmarks · Syncs every 10m",
    btnRefreshNews: "Refresh",
    goalSectionTitle: "Step 1: Choose Your Investment Goal (Instant Guided Picks)",
    goalSectionSub: "No need to memorize 200 fund names — pick the goal that matches your mindset to unlock Top 6 picks & a plain-English recipe",
    btnToggleCio: "Pro CIO 5D Quant Weights ▾",
    goalIncomeTitle: "💰 Steady Income",
    goalIncomeTag: "Cashflow Focus",
    goalIncomeDesc: "Highlights 5%–11% trailing official dividend options where regular payouts cushion price swings",
    goalBalancedTitle: "⚖️ Core Balanced",
    goalBalancedTag: "Most Popular",
    goalBalancedDesc: "Cross-sector equity & bond balance targeting high Sharpe efficiency for long-term core holdings",
    goalGrowthTitle: "🚀 High Growth",
    goalGrowthTag: "Capital Upside",
    goalGrowthDesc: "Focuses on US core, tech, energy & high-momentum growth sleeves for investors comfortable with 15%+ volatility",
    goalShieldTitle: "🛡️ Safe Harbor",
    goalShieldTag: "Low-Vol Shield",
    goalShieldDesc: "Prioritizes money market, short-duration bonds & ultra-low drawdown sleeves during turbulent markets",
    btnShowAllBuckets: "Show All Baskets",
    btnMobFilter: "Filters",
    btnAddCompare: "Compare",
    btnAddedCompare: "Comparing",
    cmpModalTitle: "⚖️ Side-by-Side Fund Comparison (Plain-English Role × Risk × Total Return)",
    cmpModalSub: "Compare up to 3 funds side by side with official AXA codes & full names preserved for policy allocation",
    pwaModalTitle: "Add to Home Screen (Full-Screen App)",
    pwaModalSub: "Launches straight into this dashboard with your custom icon and automatic data sync",
    btnGotIt: "Got it",
    btnRefresh: "↻ Refresh Live Data",
    btnRefreshMarket: "↻ Refresh Yahoo Markets",
    tabSourcesPublic: "Data & Methodology",
    connPublic: "Verified Public Snapshot",
    yahooPublicPill: "Yahoo Finance Live (Auto-syncs every 20s · Click card for chart)",
    statusSnapshot: "Synced",
    methodTitle: "Quantitative Metrics & 5D Scoring Methodology",
    methodSub: "Computed directly from public AXA HK daily NAV series and Yahoo Finance global benchmarks",
    publicNoHist: "AXA HK returned no daily NAV history for this option (it may be newly launched or discontinued; latest official NAV is shown above).<br/>Click below to check the <b>official AXA HK Factsheet PDF</b>.",
    heroTitle: "AXA Hong Kong ILAS Quantitative Research & Portfolio Hub",
    heroDesc: "Live 12-benchmark global markets & curated macro catalysts paired with AXA HK flagship fund NAVs, official dividend histories, on-demand 1Y/2Y analytics, and an interactive portfolio simulator.",
    heroStatPlans: "Plans",
    btnOpenSimQuick: "Portfolio Simulator",
    verifyTitle: "AXA HK Public API Verification",
    verifySub: "Direct verification against AXA HK public NAV endpoints (getLatestFundPrice / getHistoricalFundPrice) & official dividend schedules",
    bridgeTitle: "Market to Allocation · Top 3 AXA Picks Preview",
    bridgeSub: "Jump directly from global macro trends into the top-scoring funds for your active AXA plan, or simulate them together",
    btnBridgeSynergy: "Policy Cashflow",
    btnBridgeSim: "Simulate Top 3 Mix",
    btnBridgeExplore: "Explore All AXA Funds →",
    subTabPicks: "01 · Guided Picks & Top 6",
    subTabSynergy: "02 · Cashflow & Dividends",
    subTabExplorer: "03 · Full Fund Library",
    nextFromPicksHint: "Want to see how Early Growth + Later Dividends fund medical renewals, CI premiums, or retirement?",
    nextFromSynergyHint: "Ready to pick concrete AXA funds for your growth and dividend sleeves?",
    nextFromExplorerHint: "Select 2–5 funds to launch the Portfolio Simulator or explore the Policy Cashflow Planner:",
    btnGoSynergy: "Open 02 · Cashflow & Dividends →",
    btnGoExplorer: "Browse 03 · Full Fund Library →",
    btnBackPicks: "← Back to 01 · Guided Picks & Top 6",
    subnavGoal: "Goals & Top 6",
    subnavDiv: "Dividend vs Vol",
    subnavSynergy: "Policy Cashflow",
    subnavExplorer: "Full Fund Library",
    synBadge: "Advanced ILAS Strategy · Growth × Dividend Dual Engine",
    synTitle: "AXA ILAS Lifecycle Planner: Funding Protection & Cashflow",
    synStressBase: "Base Case",
    synStress75: "Conservative ×75%",
    synQuote: "An AXA ILAS isn't built for short-term stock picking—whether starting in your 20s or 40s, Engine 1 (Global Growth) enlarges your capital pool early, while Engine 2 (Dividend Income) helps fund rising medical renewals, CI/Life premiums, or retirement cashflow later.",
    synScMedical: "VHIS / Medical Renewals",
    synScCiLife: "CI / Life Premium Offset",
    synScSavings: "Savings Plan Co-Funding",
    synSavAgeLbl: "Savings Plan Start Age",
    synSavSameAge: "Same Age",
    synSavPlus3: "+3 Yrs Later",
    synSavPlus5: "+5 Yrs Later",
    synSavPay5: "5-Yr Pay",
    synSavPay10: "10-Yr Pay",
    synScRetire: "Retirement Cashflow",
    synScEdu: "Education / Custom",
    synLblAge: "1. Starting Age (Flexible 18–60)",
    synAge25: "Age 25 · Early Career",
    synAge35: "Age 35 · Family Core",
    synAge45: "Age 45 · Pre-Retire",
    synTargetRefNote: "Presets are illustrative Hong Kong market scenarios only (not official tariff schedules of any specific policy). Enter your own figures freely.",
    synLblPayMode: "3. AXA ILAS Contribution Mode (HKD)",
    synPayRegular: "Annual Regular",
    synPayLump: "Lump Sum",
    synLblEngines: "4. Dual-Engine Gross Reference Rates",
    btnSynSyncAxa: "Sync Live AXA Pool Rates",
    synEngine1Lbl: "Engine 1 · Accumulation Annual Growth",
    synEngine2Lbl: "Engine 2 · Payout Reference Yield",
    synAdvToggle: "Advanced Actuarial Controls (Switch Year · Inflation · Fees · Savings Ref)",
    synAdvSwitchLbl: "Accumulation Years Before Switching to Income",
    synAdvInflLbl: "Target Outflow Base Annual Growth",
    synAdvFeeLbl: "Estimated Annual Policy Fee Drag",
    synAdvSavingsRef: "Overlay Traditional Savings Reference Line (Comparison Only)",
    synCompliance: "Illustrative scenario only (not an official product tariff or AXA benefit illustration). Investment returns, dividends, and medical renewal premiums are non-guaranteed; dividends may be paid out of capital. Formal FNA & RPQ required.",
    btnSynPickGrowth: "Pick Growth Funds (Balanced/Growth) →",
    btnSynPickIncome: "Pick Income Funds (Top 6) →",
    btnSynWechat: "Review Plan on WeChat",
    chSynergy: "🛡️ Policy Synergy Icebreaker (Medical/CI → ILAS)",
    chSynergySub: "Reframe ILAS beyond stock picking via Growth × Dividend dual-engine",
    chDualAxa: "🤝 AXA Dual-Policy Playbook (ILAS × Savings)",
    chDualAxaSub: "Zero vs-comparison — frame ILAS cashflow & multi-currency savings as one cohesive portfolio",
    chObjection: "🎯 1-on-1 Objection Playbook (Risk & Savings Comparison)",
    chObjectionSub: "Answer volatility worries and 'Why not just a savings plan?'",
    simModalTitle: "AXA Portfolio Simulator & Comparison",
    simModalSub: "Combine 2–5 AXA funds with custom weights & amount to backtest 1Y dividend-reinvested performance, estimated monthly payouts, and max drawdown",
    simTabBuilder: "Portfolio Simulator",
    simTabPk: "Side-by-Side Table",
    btnSimEqual: "Equal Weight",
    btnSimShare: "Copy Shareable Link",
    simDisclaimer: "Backtested from public AXA HK underlying daily NAV & official dividend payouts (1Y total return) before ILAS policy/platform fees. Past performance is not indicative of future results; dividends may be paid out of capital.",
    btnSimWechat: "Discuss This Mix on WeChat",
    btnFooterWechat: "WeChat · Request Portfolio Review",
    wechatModalTitle: "WeChat Consultation · Portfolio Review",
    wechatModalSub: "Scan or long-press the QR code to discuss AXA ILAS fund allocation and policy review one-on-one",
    wechatAdvisorName: "AXA Wealth Planner · David Zhang",
    wechatScanTip: "On mobile, long-press the QR code to recognize it or save a screenshot to scan in WeChat",
    wechatSummaryLabel: "Your Simulated Portfolio Summary (Copy & Paste After Adding)",
    btnCopyInquiry: "Copy Summary",
    wechatCompliance: "Regulatory Notice: For general information and research only; does not constitute an offer or solicitation. Any Hong Kong ILAS application requires formal Financial Needs Analysis (FNA) and Risk Profile Questionnaire (RPQ).",
    planPolaris: "Polaris",
    planPulsar2: "Pulsar II",
    planOrion2: "Orion II",
    planSig3: "Signature III",
    totalPlans: "AXA Plans Covered",
    dataSyncTime: "Last Synced",
    unitFund: "funds",
    unitPlan: "plans",
    tabMarket: "Global Markets & News",
    tabFunds: "AXA Picks & Simulator",
    tabCopy: "Client Copywriting Studio",
    tabSources: "Data Sources, Cron & Inbox",
    connLive: "Live Local Server Connected",
    connOffline: "Offline Snapshot Mode (Run start.command for Live Feeds)",
    yahooLivePill: "Yahoo Finance Live Markets (Click any card for interactive chart)",
    yahooOfflinePill: "Yahoo Finance Snapshot (Start server.py for live refresh)",
    macroPulseTitle: "Daily Global Market Pulse (Auto-Generated from Live Yahoo Finance Closes)",
    assetStrengthTitle: "Global Asset Class Performance Comparison",
    assetStrengthSub: "Green = Outperforming · Red = Underperforming · Synced with 1D / 1M / YTD / 1Y selector",
    cioTitle: "CIO Buy-Side 5D Quantitative Scoring Model (Out of 100)",
    cioSub: "Adjust factor weights or switch regime presets to recalculate full-plan scores and Top 6 core picks in real time",
    preBalanced: "⚖️ Core Balanced",
    preDefense: "🛡️ Defensive / Income",
    preGrowth: "🚀 Momentum / Growth",
    wMacro: "① Macro Tailwind",
    wMacroDesc: "Realized 30D/6M/1Y momentum and alignment with macro regime",
    wSharpe: "② Sharpe Efficiency",
    wSharpeDesc: "Excess return per unit of annualized volatility vs. risk-free rate",
    wMoat: "③ Manager & Moat",
    wMoatDesc: "Top-tier global asset manager pedigree, stability, and track record",
    wDefense: "④ Downside & Yield",
    wDefenseDesc: "Maximum drawdown (MDD) resilience and dividend share-class cashflow",
    wDiversify: "⑤ Cross-Asset Diversification",
    wDiversifyDesc: "Low cross-quadrant correlation to prevent single-sector crowding",
    top6Sub: "Strictly displays the top 6 highest-scoring funds dynamically across Balanced / Defensive / Growth presets, with AXA official dividends included in Total Return & Sharpe",
    chkDivTop6: "Sector Diversity Cap (Max 2 per Sector)",
    chkHighDiv: "Income-Driven (≥4% Yield)",
    divVizTitle: "Dividend Income vs. Price Volatility Attribution (Total Return Decomposition)",
    divVizSub: "Visually separate cash-yielding income funds from pure capital-appreciation funds — see how official AXA dividends offset ex-dividend NAV drops",
    styleAll: "All Flagships",
    styleIncome: "💰 Income-Driven",
    styleGrowth: "📈 Pure Volatility",
    decompTitle: "Return Decomposition: Price Change + 12M Official Dividends = Total Return",
    scatterTitle: "Ann. Volatility vs. 1Y Total Return (Gold Ring = High Dividend)",
    legPrice: "Price Return",
    legDiv: "Dividend",
    legTotal: "Total Return",
    btnOfficialDivPdf: "📄 Official AXA Dividend Summary PDF ↗",
    styleTagIncome: "Income-Driven",
    styleTagBalanced: "Div + Growth",
    styleTagGrowth: "Price-Driven",
    msTotal1y: "1Y Total",
    msYtd: "YTD",
    msPrice1y: "1Y Price",
    msDivYield: "Div Yield",
    top6SortScore: "5D Score",
    top6SortYtd: "🔥 YTD Return ↓",
    top6SortDiv: "💰 Div Yield ↓",
    sortScore: "Sort: 5D Score (High → Low)",
    sortScoreAsc: "5D Score (Low → High)",
    sortYtdDesc: "🔥 YTD Return (High → Low)",
    sortYtdAsc: "YTD Return (Low → High)",
    sort1yDesc: "📈 1Y Total Return (High → Low)",
    sort1yAsc: "1Y Total Return (Low → High)",
    sortDivDesc: "💰 Div Yield (High → Low)",
    sortDivAsc: "Div Yield (Low → High)",
    kpiTotal1y: "1Y Total Return",
    kpiPrice1y: "1Y Price Return",
    kpiDivYield: "12M Official Yield",
    benchNone: "None (Total Return vs. Price Only)",
    searchPlaceholder: "Search code, fund name, manager, sector, currency (e.g. BlackRock, PIMCO, Tech, Dis, USD)...",
    chkActive: "Active Only",
    chkDiv: "Dividend Classes Only",
    chkVerified: "Verified History Only",
    thCode: "Code",
    thName: "Fund Name / Manager",
    thSector: "Sector / Tags",
    thNav: "Latest NAV / Date",
    thYtd: "YTD",
    th1YCol: "1Y Total",
    thDiv: "Div Yield",
    th1Y: "YTD / 1Y Total / Yield",
    thScore: "5D Score",
    thAction: "Deep Quant & Factsheet",
    scoreCap: "5D Score",
    divTag: "Dividend",
    divShort: "Div",
    lightScreen: "Light Index",
    clickCompute: "Run Quant",
    clickComputeLong: "Click to compute",
    statusActive: "Active",
    statusClosed: "Closed",
    btnDeepChart: "Deep Chart & Quant",
    btnDeepShort: "Deep Quant",
    btnFactsheetShort: "AXA Page",
    btnFactsheet: "🏛️ AXA Official Fund Docs ↗",
    btnAxaOfficialPage: "🏛️ AXA Official Fund Docs ↗",
    btnDirectPdf: "📄 Direct Factsheet PDF ↗",
    btnKfs: "📋 Key Facts Statement (KFS) ↗",
    divCurveToggleLabel: "📊 Curve Mode (With vs Without Dividend):",
    curveBoth: "Both Curves",
    curveWithDiv: "💰 With Dividend",
    curveNoDiv: "📉 Without Dividend",
    btnOpenYahoo: "📈 View on Yahoo Finance ↗",
    btnPull1Y: "1Y Quant",
    btnPull2Y: "2Y Quant",
    benchCompareLabel: "📉 Yahoo Finance Benchmark Overlay:",
    alphaLabel: "Relative Alpha",
    kpi30d: "30-Day Return",
    kpi6m: "6-Month Return",
    kpiYtd: "YTD Return",
    kpi1y: "1-Year Return",
    kpiVol: "Ann. Volatility",
    kpiMddSharpe: "Max DD / Sharpe",
    mkpi1d: "1-Day Chg",
    mkpi1m: "1-Month",
    mkpi3m: "3-Month",
    mkpiYtd: "YTD",
    mkpi1y: "1-Year",
    mkpiVolMdd: "Ann. Vol / Max DD",
    ms1y: "1Y Ret",
    msVol: "Ann. Vol",
    msMdd: "Max DD",
    msSharpe: "Sharpe",
    yearlyPerfLabel: "Calendar Year Returns",
    tradingDaysUnit: "trading days verified",
    loadingHistory: "Fetching live daily NAV series from AXA Hong Kong (3–6s)...",
    loadingMarketHistory: "Fetching live historical market chart from Yahoo Finance...",
    offlineNoHist: "Offline preview mode: historical NAV has not been pre-warmed for this fund.<br/>Double-click <b>start.command</b> to run the local live server and fetch daily NAV history for any fund across all 20+ AXA plans.",
    offlineNoMarketHist: "Offline mode: historical series for this range is not cached locally. Run start.command to fetch live Yahoo Finance charts across all ranges.",
    noEnoughPts: "Insufficient historical data points",
    copyStudioTitle: "AXA HK ILAS · Client Copywriting Studio",
    copyStudioSub: "Auto-injects live Yahoo Finance market closes, active AXA plan, and Top 3 quant-screened funds with HK-compliant ILAS disclosures",
    btnRegen: "Regenerate",
    btnCopyText: "Copy Full Draft",
    chWechat: "💬 Social / LinkedIn / Moments Brief",
    chWechatSub: "Concise, institutional-tone daily market & ILAS note",
    chWhatsapp: "📱 WhatsApp Client Check-In",
    chWhatsappSub: "Warm 1-on-1 message for HK & cross-border portfolio reviews",
    chArticle: "📰 Deep-Dive Research Note / Blog",
    chArticleSub: "Macro backdrop + 5D ILAS fund selection discipline + risk framing",
    chVip: "💎 VIP Policy Rebalancing Note",
    chVipSub: "Tailored check-in for Polaris / Pulsar II policyholders",
    srcTitle: "AXA HK Public Endpoints & Yahoo Finance Market Architecture",
    srcSub: "Zero third-party dependencies · Pure Python stdlib · Persistent local disk cache",
    btnCheckStatus: "Check Endpoints",
    srcCol1: "Data Module",
    srcCol2: "Public Endpoint",
    srcCol3: "Purpose",
    srcCol4: "Status",
    cronTitle: "Automated Mon / Wed / Fri Sync Setup (macOS)",
    cronSub: "Automatically updates data/snapshot.json and web/initial_data.js",
    btnCopyCmd: "Copy Commands",
    inboxTitle: "Local Research & Morningstar PDF Inbox (inbox/)",
    inboxSub: "Files placed in ~/Documents/AXA-ILAS-Research/inbox/ will appear here",
    statusConnected: "Connected",
    statusNeedServer: "Start server.py",
    updatedLabel: "Updated",
    compliance: "[Hong Kong ILAS Regulatory Disclaimer] The above market commentary and quantitative metrics are provided strictly for internal research and general information purposes only, and do not constitute investment advice, an offer, solicitation, or guarantee of returns. Investment-Linked Assurance Schemes (ILAS) are underwritten by AXA China Region Insurance Company (Bermuda) Limited and involve investment risks, fees, and charges. Prices of investment options may go down as well as up, and past performance is not indicative of future performance. Before making any investment decision, please read the Principal Brochure, Product Key Facts Statement, and Investment Options Leaflet carefully and assess your personal risk tolerance.",
    quadMap: {
      core_alpha: "Core Alpha",
      defensive_yield: "Defensive Yield",
      high_beta: "High-Beta Momentum",
      watch: "Watch / Contrarian"
    },
    marketGroups: [
      { code: "all", label: "All 12 Benchmarks" },
      { code: "equity", label: "Global Equities" },
      { code: "rates_vol", label: "Rates & Volatility" },
      { code: "comm_fx", label: "Gold / Oil / FX" }
    ],
    sourceRows: [
      ["AXA Plan Directory", "https://www.axa.com.hk/fund-prices/getCategoryList", "Fetches all 20+ AXA HK ILAS plan codes and multilingual names"],
      ["AXA Latest NAV Table", "https://www.axa.com.hk/fund-prices/getLatestFundPrice?planName=RP6W", "Fetches latest NAV, bid/offer prices, and valuation date for 150–196 funds per plan"],
      ["AXA Daily NAV History", "https://www.axa.com.hk/fund-prices/getHistoricalFundPrice", "On-demand daily historical NAV series for true volatility, Sharpe, and MDD calculation"],
      ["AXA Fund Metadata & PDFs", "https://www.axa.com.hk/fund-prices/getFundList & getFundInfoList", "Fetches active status, dividend flags, inception dates, and official EN/TC factsheet links"],
      ["Yahoo Finance Live Markets", "https://query1.finance.yahoo.com/v8/finance/chart/ (+ query2 failover)", "Live quotes, sparklines, multi-horizon returns & Alpha overlays for S&P 500, Nasdaq 100, Dow, HSI, SSE, Nikkei, Euro Stoxx 50, US 10Y, VIX, Gold, Brent, USD/HKD"]
    ],
    toastNoSnap: "No snapshot found. Please run python3 server.py or scripts/sync_axa_cache.py first.",
    toastCopied: "Copied full text (with HK ILAS disclaimer)",
    toastCronCopied: "Copied sync & crontab commands",
    toastOfflineRefresh: "Offline snapshot mode: double-click start.command to enable live one-click refresh",
    toastRefreshingAll: "Refreshing live data from AXA HK & Yahoo Finance...",
    toastRefreshingMarket: "Fetching live global market quotes from Yahoo Finance...",
    toastMarketRefreshed: "Yahoo Finance global market quotes updated",
    toastPlanOffline: "This plan is not pre-warmed. Run start.command to fetch all 20+ AXA plans live.",
    toastOfflineHistHint: "Offline mode shows pre-warmed 1Y history; start start.command to pull multi-year live history",
    toastOfflineStatus: "Offline snapshot mode: run start.command to enable all live endpoints"
  }
};

const SECTORS = [
  { code: "all", sc: "全部赛道", tc: "全部賽道", en: "All Sectors" },
  { code: "tech", sc: "科技 / 主题成长", tc: "科技 / 主題成長", en: "Tech / Growth" },
  { code: "us_eq", sc: "美股核心", tc: "美股核心", en: "US Core Equity" },
  { code: "global_eq", sc: "环球股票", tc: "環球股票", en: "Global Equity" },
  { code: "apac_em", sc: "亚太 / 大中华", tc: "亞太 / 大中華", en: "APAC / China / EM" },
  { code: "europe", sc: "欧洲股票", tc: "歐洲股票", en: "Europe Equity" },
  { code: "bond", sc: "美元债 / 派息", tc: "美元債 / 派息", en: "USD Bonds / Income" },
  { code: "multi", sc: "多元平衡", tc: "多元平衡", en: "Multi-Asset" },
  { code: "real_assets", sc: "黄金 / 资源", tc: "黃金 / 資源", en: "Gold / Real Assets" },
  { code: "cash", sc: "货币 / 防守", tc: "貨幣 / 防守", en: "Cash / Defensive" }
];

const BENCHMARKS = [
  { symbol: "^GSPC", sc: "标普 500 (^GSPC)", tc: "標普 500 (^GSPC)", en: "S&P 500 (^GSPC)" },
  { symbol: "^NDX", sc: "纳斯达克 100 (^NDX)", tc: "納斯達克 100 (^NDX)", en: "Nasdaq 100 (^NDX)" },
  { symbol: "^HSI", sc: "恒生指数 (^HSI)", tc: "恆生指數 (^HSI)", en: "Hang Seng Index (^HSI)" },
  { symbol: "000001.SS", sc: "上证综指 (000001.SS)", tc: "上證綜指 (000001.SS)", en: "SSE Composite (000001.SS)" },
  { symbol: "^N225", sc: "日经 225 (^N225)", tc: "日經 225 (^N225)", en: "Nikkei 225 (^N225)" },
  { symbol: "^STOXX50E", sc: "欧洲斯托克 50 (^STOXX50E)", tc: "歐洲斯托克 50 (^STOXX50E)", en: "Euro Stoxx 50 (^STOXX50E)" },
  { symbol: "URTH", sc: "MSCI 全球指数 ETF (URTH)", tc: "MSCI 環球指數 ETF (URTH)", en: "MSCI World ETF (URTH)" },
  { symbol: "GC=F", sc: "现货黄金 (GC=F)", tc: "現貨黃金 (GC=F)", en: "Spot Gold (GC=F)" }
];

const SECTOR_EN_FALLBACK = Object.fromEntries(SECTORS.map(s => [s.code, s.en]));

const CLOUD_MARKET_API = "https://axa-ilas-market.axa-ilas-market.workers.dev";

function getMarketApiBase() {
  if (state.liveServer && !state.publicMode) return "";
  return CLOUD_MARKET_API;
}

let marketPollTimer = null;
let newsPollTimer = null;
function startMarketLivePolling() {
  if (marketPollTimer) clearInterval(marketPollTimer);
  // Auto-sync live Yahoo Finance quotes every 20 seconds when tab/app is visible
  marketPollTimer = setInterval(() => {
    if (!document.hidden) refreshMarketLive(true);
  }, 20000);
}

function startNewsLivePolling() {
  if (newsPollTimer) clearInterval(newsPollTimer);
  // Refresh curated WSJ / CNBC market-moving news every 10 minutes (institutional cadence, zero layout churn)
  newsPollTimer = setInterval(() => {
    if (!document.hidden) refreshMarketNews(true);
  }, 600000);
}

const _urlLang = new URLSearchParams(window.location.search).get("lang");
const state = {
  lang: (["sc", "tc", "en"].includes(_urlLang) ? _urlLang : localStorage.getItem("axa_ilas_lang")) || "sc",
  liveServer: false,
  publicMode: false,
  currentPlan: "RP6W",
  clientGoal: "balanced",
  shelfBucket: "all",
  cioDrawerOpen: false,
  compareList: [],
  simWeights: {},
  simCurrency: "USD",
  simAmount: 100000,
  compareModalTab: "sim",
  fundsSubView: "picks",
  top6Sort: "score",
  fundSort: "score_desc",
  wechatInquiryText: "",
  synergy: {
    scene: "medical",
    age: 35,
    savingsAge: 35,
    savingsAgeUserEdited: false,
    savingsPayYears: 10,
    targetAnnual: 10000,
    targetUserEdited: false,
    payMode: "regular",
    annualContrib: 36000,
    payYears: 10,
    lumpSum: 250000,
    growthGross: 7.5,
    divGross: 7.5,
    switchYears: 12,
    switchUserEdited: false,
    baseInfl: 6.5,
    feeRate: 1.35,
    stress: 1.0,
    advOpen: false
  },
  sectorFilter: "all",
  divVizFilter: "all",
  marketGroup: "all",
  marketHorizon: "1d",
  channel: "wechat",
  weights: { macro: 22, sharpe: 22, moat: 18, defense: 24, diversify: 14 },
  plans: [],
  plansFunds: {},
  histories: {},
  dividendsByFund: {},
  market: { items: [], fetched_iso: "--" },
  prevMarketPrices: {},
  marketTickDir: {},
  mobFilterOpen: false,
  marketHistories: {},
  news: { items: [], fetched_iso: "", loading: false },
  newsExpanded: false,
  dividendSummary: {},
  verification: {},
  generatedAt: "--",
  modalFund: null,
  modalBenchmark: "",
  divCurveMode: "both",
  marketModalItem: null,
  marketModalRange: "1y",
  statusInfo: null
};

if (!["sc", "tc", "en"].includes(state.lang)) state.lang = "sc";

const t = (k) => (I18N[state.lang] && I18N[state.lang][k]) || I18N.sc[k] || k;
const pick = (obj) => obj[state.lang] ?? obj.sc ?? obj.en ?? "";

function getPlanName(p) {
  if (!p) return "";
  if (state.lang === "en") return p.name_en || p.name_tc || p.plan_id;
  if (state.lang === "sc") return p.name_sc || p.name_tc || p.name_en || p.plan_id;
  return p.name_tc || p.name_en || p.plan_id;
}

function getFundPrimaryName(f) {
  if (!f) return "";
  if (state.lang === "en") return f.name_en || f.name_tc || f.fund_id;
  return f.name_tc || f.name_en || f.fund_id;
}

function getManagerName(f) {
  if (!f) return "";
  if (state.lang === "en") return f.manager_en || (f.manager || "").replace(/\s*\([^)]*\)\s*$/, "") || "Global Manager";
  if (state.lang === "tc") return f.manager_tc || f.manager || "";
  return f.manager_sc || f.manager || "";
}

function getSectorName(f) {
  if (!f) return "";
  if (state.lang === "en") return f.sector_en || SECTOR_EN_FALLBACK[f.sector_code] || "Global Equity";
  if (state.lang === "tc") return f.sector_tc || f.sector_sc || "";
  return f.sector_sc || f.sector_tc || "";
}

function getAxaPageUrl(f) {
  if (!f) return "";
  if (state.lang === "en") return f.axa_page_en || f.axa_page_tc || f.doc_page_en || f.doc_en || "";
  return f.axa_page_tc || f.axa_page_en || f.doc_page_tc || f.doc_tc || "";
}

function getDocUrl(f) {
  if (!f) return "";
  if (state.lang === "en") return f.doc_en || f.doc_tc || "";
  return f.doc_tc || f.doc_en || "";
}

function getKfsUrl(f) {
  if (!f) return "";
  if (state.lang === "en") return f.kfs_en || f.kfs_tc || "";
  return f.kfs_tc || f.kfs_en || "";
}

function getTickerName(item) {
  if (!item) return "";
  if (state.lang === "en") return item.name_en || item.symbol;
  if (state.lang === "tc") return item.name_tc || item.name_en || item.symbol;
  return item.name_sc || item.name_tc || item.name_en || item.symbol;
}

function buildChartSkeletonHtml(caption) {
  const heights = [38, 52, 46, 64, 58, 72, 66, 78, 70, 84, 79, 90];
  const bars = heights.map(h => `<span class="sk-shimmer" style="height:${h}%;"></span>`).join("");
  return `
    <div class="sk-wrap" role="status" aria-live="polite">
      <div class="sk-shimmer" style="height:12px; width:42%;"></div>
      <div class="sk-chart-bars">${bars}</div>
      <div class="sk-caption">${escHtml(caption || "")}</div>
    </div>
  `;
}

function toggleMobFilterDrawer() {
  state.mobFilterOpen = !state.mobFilterOpen;
  document.getElementById("explorerFilterDrawer")?.classList.toggle("open", state.mobFilterOpen);
  document.getElementById("btnMobFilterDrawer")?.classList.toggle("primary", state.mobFilterOpen);
}

function updateMobFilterBadge() {
  const badge = document.getElementById("mobFilterBadge");
  if (!badge) return;
  let cnt = 0;
  if (state.shelfBucket && state.shelfBucket !== "all") cnt++;
  if (state.sectorFilter && state.sectorFilter !== "all") cnt++;
  if (document.getElementById("chkHighDivOnly")?.checked) cnt++;
  if (document.getElementById("chkDivOnly")?.checked) cnt++;
  if (document.getElementById("chkVerifiedOnly")?.checked) cnt++;
  if (document.getElementById("chkActiveOnly") && !document.getElementById("chkActiveOnly").checked) cnt++;
  badge.textContent = String(cnt);
  badge.style.display = cnt > 0 ? "inline-flex" : "none";
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove("show"), 2800);
}

function fmtPct(v, showPlus = true) {
  if (v === null || v === undefined || Number.isNaN(Number(v))) return "--";
  const num = Number(v);
  const sign = showPlus && num > 0 ? "+" : "";
  return `${sign}${num.toFixed(2)}%`;
}

function fmtNum(v, digits = 2) {
  if (v === null || v === undefined || Number.isNaN(Number(v))) return "--";
  return Number(v).toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

function escHtml(str) {
  return String(str ?? "").replace(/[&<>"']/g, s => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[s]));
}

async function initApp() {
  let data = null;
  if (window.location.protocol.startsWith("http")) {
    try {
      const r = await fetch("/api/bootstrap");
      if (r.ok) {
        data = await r.json();
        state.liveServer = true;
      }
    } catch (e) {
      console.warn("Local API unavailable, fallback to offline snapshot.", e);
    }
  }
  if (!data && window.__AXA_INITIAL_DATA__) {
    data = window.__AXA_INITIAL_DATA__;
    state.liveServer = false;
  }

  if (!data) {
    showToast(t("toastNoSnap"));
    return;
  }

  state.plans = data.plans || [];
  state.plansFunds = data.plans_funds || {};
  state.histories = data.histories || {};
  state.dividendsByFund = data.dividends_by_fund || {};
  state.market = data.market || { items: [] };
  state.marketHistories = data.market_histories || {};
  state.dividendSummary = data.dividend_summary || {};
  state.verification = data.verification || {};
  state.generatedAt = data.generated_at || "--";
  state.currentPlan = data.default_plan || "RP6W";

  const forcedPublic = new URLSearchParams(window.location.search).get("mode") === "public";
  state.publicMode = forcedPublic || (!state.liveServer && window.location.protocol.startsWith("http"));
  applyModeLayout();

  setTheme(getInitialTheme(), true);
  setLang(state.lang, true);
  if (state.liveServer && !forcedPublic) {
    checkServerStatus(true);
  }
  // Always pull fresh live Yahoo Finance quotes (20s) and curated CNBC/Yahoo/BBC/WSJ market-moving news (10m)
  if (window.location.protocol.startsWith("http")) {
    refreshMarketLive(true);
    startMarketLivePolling();
    refreshMarketNews(true);
    startNewsLivePolling();
  }
  hydrateSharedPortfolioFromUrl();
}

function getInitialTheme() {
  try {
    const q = new URLSearchParams(window.location.search).get("theme");
    if (q === "light" || q === "dark") return q;
    const saved = localStorage.getItem("axa_ilas_theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch (_) {}
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

function setTheme(theme, isInit = false) {
  const next = theme === "light" ? "light" : "dark";
  state.theme = next;
  document.documentElement.setAttribute("data-theme", next);
  try { localStorage.setItem("axa_ilas_theme", next); } catch (_) {}
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", next === "light" ? "#ffffff" : "#060b16");
  document.getElementById("btnThemeLight")?.classList.toggle("active", next === "light");
  document.getElementById("btnThemeDark")?.classList.toggle("active", next === "dark");
  const mobThemeBtn = document.getElementById("btnMobTheme");
  if (mobThemeBtn) mobThemeBtn.textContent = next === "light" ? "🌙" : "☀️";
  if (!isInit) {
    renderMarket();
    renderFundsView();
    const fundModalOpen = document.getElementById("fundModal")?.classList.contains("open");
    if (fundModalOpen && state.modalFund) {
      const key = `${state.currentPlan}:${state.modalFund.fund_id}`;
      if (state.histories[key]) renderModalHistory(state.modalFund, state.histories[key]);
    }
    const mktModalOpen = document.getElementById("marketModal")?.classList.contains("open");
    if (mktModalOpen && state.modalMarketItem) {
      const sym = state.modalMarketItem.symbol;
      const cacheKey = `${sym}:${state.modalMarketRange}`;
      const cached = state.marketHistories[cacheKey] || state.marketHistories[`${sym}:1y`] || state.marketHistories[sym];
      if (cached) renderMarketModalData(state.modalMarketItem, cached);
    }
    if (document.getElementById("compareModal")?.classList.contains("open") && state.compareModalTab === "sim") {
      renderPortfolioSimulator();
    }
    renderPolicySynergy();
  }
}

function toggleThemeQuick() {
  setTheme(state.theme === "light" ? "dark" : "light");
}

function cycleLangQuick() {
  const order = ["sc", "tc", "en"];
  const next = order[(order.indexOf(state.lang) + 1) % order.length];
  setLang(next);
}

function toggleMobileHero() {
  const hero = document.getElementById("heroSection");
  if (!hero) return;
  const open = hero.classList.toggle("mobile-open");
  const btn = document.getElementById("btnMobHeroToggle");
  if (btn) {
    btn.textContent = open
      ? pick({ sc: "收起 ▴", tc: "收起 ▴", en: "Hide ▴" })
      : t("btnMobInfo");
  }
}

function isStandaloneApp() {
  return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
}

let deferredInstallPrompt = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
});

function handleInstallApp() {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    deferredInstallPrompt.userChoice.finally(() => { deferredInstallPrompt = null; });
    return;
  }
  const body = document.getElementById("pwaStepsBody");
  if (body) {
    body.innerHTML = pick({
      sc: `
        <div class="pwa-step"><span class="pwa-num">1</span><div><strong>iPhone（Safari 浏览器）</strong>：用 Safari 打开本网址，点击底部工具栏的 <strong>分享按钮 ⬆️</strong>。</div></div>
        <div class="pwa-step"><span class="pwa-num">2</span><div>向下滑动菜单，点击 <strong>「添加到主屏幕」</strong> → 点击右上角 <strong>「添加」</strong>。</div></div>
        <div class="pwa-step"><span class="pwa-num">3</span><div><strong>Android（Chrome 浏览器）</strong>：点击右上角 <strong>⋮ 菜单</strong> → 选择 <strong>「安装应用 / 添加到主屏幕」</strong>。完成后桌面即显示专属 App 图标，全屏打开并自动同步最新数据。</div></div>`,
      tc: `
        <div class="pwa-step"><span class="pwa-num">1</span><div><strong>iPhone（Safari 瀏覽器）</strong>：以 Safari 開啟本網址，點擊底部工具列的 <strong>分享按鈕 ⬆️</strong>。</div></div>
        <div class="pwa-step"><span class="pwa-num">2</span><div>向下滑動選單，點擊 <strong>「加入主畫面」</strong> → 點擊右上角 <strong>「加入」</strong>。</div></div>
        <div class="pwa-step"><span class="pwa-num">3</span><div><strong>Android（Chrome 瀏覽器）</strong>：點擊右上角 <strong>⋮ 選單</strong> → 選擇 <strong>「安裝應用程式 / 加入主畫面」</strong>。完成後桌面即顯示專屬 App 圖示，全螢幕開啟並自動同步最新數據。</div></div>`,
      en: `
        <div class="pwa-step"><span class="pwa-num">1</span><div><strong>iPhone (Safari)</strong>: Open this link in Safari and tap the <strong>Share button ⬆️</strong> at the bottom bar.</div></div>
        <div class="pwa-step"><span class="pwa-num">2</span><div>Scroll down and tap <strong>"Add to Home Screen"</strong> → tap <strong>"Add"</strong> in the top-right corner.</div></div>
        <div class="pwa-step"><span class="pwa-num">3</span><div><strong>Android (Chrome)</strong>: Tap the <strong>⋮ menu</strong> → select <strong>"Install app"</strong> or <strong>"Add to Home screen"</strong>. The app opens full-screen with your custom icon and auto-syncs data.</div></div>`
    });
  }
  document.getElementById("pwaModal")?.classList.add("open");
}

function closePwaModal() {
  document.getElementById("pwaModal")?.classList.remove("open");
}

function applyModeLayout() {
  const pub = state.publicMode;
  const standalone = isStandaloneApp();
  const setDisp = (id, show, disp = "") => {
    const el = document.getElementById(id);
    if (el) el.style.display = show ? disp : "none";
  };
  const studioUnlocked = new URLSearchParams(window.location.search).get("studio") === "1";
  setDisp("btnRefresh", !pub);
  setDisp("btnInstallApp", pub && !standalone, "inline-flex");
  setDisp("btnFooterInstall", !standalone, "inline-flex");
  setDisp("btnRefreshMarket", true);
  const showCopy = !pub || studioUnlocked;
  setDisp("navTabCopy", showCopy);
  setDisp("mobTabCopy", showCopy, "flex");
  const mBar = document.getElementById("mobileTabBar");
  if (mBar) mBar.style.gridTemplateColumns = showCopy ? "repeat(4, 1fr)" : "repeat(3, 1fr)";
  setDisp("btnCheckStatus", !pub);
  setDisp("localAdminGrid", !pub);
  setDisp("publicMethodCard", pub, "block");
  setDisp("btnPull2Y", true);
}

function getLiveSyncIso() {
  const mIso = state.market && state.market.fetched_iso;
  if (mIso && mIso.length >= 19) return mIso;
  return state.generatedAt || "";
}

function updateConnPill() {
  const pill = document.getElementById("connPill");
  const text = document.getElementById("connText");
  const liveIso = getLiveSyncIso();
  const hhmmss = liveIso.length >= 19 ? liveIso.slice(11, 19) : "";
  const isCloudLive = !!(state.market && state.market.source && /Live/i.test(state.market.source) && hhmmss);
  if (state.liveServer && !state.publicMode) {
    pill.className = "pill live";
    text.textContent = hhmmss ? `${t("connLive")} · ${hhmmss}` : t("connLive");
  } else if (state.publicMode) {
    pill.className = "pill live";
    text.innerHTML = isCloudLive
      ? `<span class="conn-prefix">${pick({ sc: "实时同步 · ", tc: "即時同步 · ", en: "Live · " })}</span>${hhmmss}`
      : `${t("connPublic")} · ${(state.generatedAt || "").slice(5, 10)}`;
  } else {
    pill.className = "pill offline";
    text.textContent = t("connOffline");
  }
}

const PLAN_META = {
  RP6W: { sc: "主力全能期缴", tc: "主力全能期繳", en: "Flagship Regular" },
  RP3W: { sc: "整付大额旗舰", tc: "整付大額旗艦", en: "Lump-Sum Flagship" },
  PU2W: { sc: "经典灵活配置", tc: "經典靈活配置", en: "Flexible Core" },
  OR2W: { sc: "稳健均衡配置", tc: "穩健均衡配置", en: "Balanced Core" },
  APES: { sc: "精简优选池", tc: "精簡優選池", en: "Curated Select" },
  APEX: { sc: "精简精选池", tc: "精簡精選池", en: "Curated Core" }
};

function populatePlanSelect() {
  const selects = [document.getElementById("planSelect"), document.getElementById("planSelectMobile")].filter(Boolean);
  const loadedPlans = state.plans.filter(p => (state.plansFunds[p.plan_id] || []).length > 0);
  const legacyPlans = state.plans.filter(p => (state.plansFunds[p.plan_id] || []).length === 0);

  const tier1 = loadedPlans.filter(p => ["RP6W", "RP3W"].includes(p.plan_id));
  const tier2 = loadedPlans.filter(p => ["PU2W", "OR2W"].includes(p.plan_id));
  const tier3 = loadedPlans.filter(p => !["RP6W", "RP3W", "PU2W", "OR2W"].includes(p.plan_id));

  const makeOpt = (p) => {
    const opt = document.createElement("option");
    opt.value = p.plan_id;
    const cnt = state.plansFunds[p.plan_id] ? state.plansFunds[p.plan_id].length : (p.fund_count || "");
    const tag = PLAN_META[p.plan_id] ? ` · ${pick(PLAN_META[p.plan_id])}` : "";
    const cntStr = cnt ? ` (${cnt}${state.lang === "en" ? " " : ""}${t("unitFund")})` : "";
    opt.textContent = `${getPlanName(p)} · ${p.plan_id}${tag}${cntStr}`;
    if (p.plan_id === state.currentPlan) opt.selected = true;
    return opt;
  };

  selects.forEach(sel => {
    sel.innerHTML = "";
    const addGroup = (label, list) => {
      if (!list.length) return;
      const g = document.createElement("optgroup");
      g.label = label;
      list.forEach(p => g.appendChild(makeOpt(p)));
      sel.appendChild(g);
    };
    addGroup(pick({
      sc: "⭐ 新客旗舰首选（基金库一致 · 含 57 只月派息）",
      tc: "⭐ 新客旗艦首選（基金庫一致 · 含 57 隻月派息）",
      en: "⭐ Flagship Core (Identical 189+ Library · 57 Income Funds)"
    }), tier1);
    addGroup(pick({
      sc: "📘 经典成长型中档池（141 只 · 仅 5 只派息）",
      tc: "📘 經典成長型中檔池（141 隻 · 僅 5 隻派息）",
      en: "📘 Classic Growth Pool (141 Active · 5 Income Funds)"
    }), tier2);
    addGroup(pick({
      sc: "🗂️ 存量老保单保障池（63–84 只）",
      tc: "🗂️ 存量老保單保障池（63–84 隻）",
      en: "🗂️ Legacy InvestLife Pools (63–84 Funds)"
    }), tier3);
    if (!state.publicMode && legacyPlans.length) {
      addGroup(pick({
        sc: `🗂️ 其他历史 AXA 计划（${legacyPlans.length} 个 · 本地按需直连）`,
        tc: `🗂️ 其他歷史 AXA 計劃（${legacyPlans.length} 個 · 本地按需直連）`,
        en: `🗂️ Other Legacy AXA Plans (${legacyPlans.length} · Local Live Pull)`
      }), legacyPlans);
    }
    sel.value = state.currentPlan;
  });
}

function populateBenchSelect() {
  const sel = document.getElementById("benchSelect");
  if (!sel) return;
  const prev = state.modalBenchmark || "";
  sel.innerHTML = `<option value="">${escHtml(t("benchNone"))}</option>` +
    BENCHMARKS.map(b => `<option value="${b.symbol}">${escHtml(b[state.lang] || b.en)}</option>`).join("");
  sel.value = prev;
}

function renderVerifyBox() {
  const v = state.verification || {};
  const u = t("unitFund");
  const sep = state.lang === "en" ? " " : " ";
  document.getElementById("vPolaris").textContent = (v.polaris_count || (state.plansFunds.RP6W || []).length || "--") + sep + u;
  document.getElementById("vPulsar2").textContent = (v.pulsar2_count || (state.plansFunds.PU2W || []).length || "--") + sep + u;
  document.getElementById("vOrion2").textContent = (v.orion2_count || (state.plansFunds.OR2W || []).length || "--") + sep + u;
  document.getElementById("vSig3").textContent = (v.signature3_count || (state.plansFunds.RP3W || []).length || "--") + sep + u;
  document.getElementById("vTotalPlans").textContent = `${state.plans.length} ${t("unitPlan")}`;
  const liveIso = getLiveSyncIso();
  document.getElementById("vSyncTime").textContent = liveIso ? liveIso.slice(5, 19) : "--";
}

function setLang(lang, isInit = false) {
  if (!I18N[lang]) lang = "sc";
  state.lang = lang;
  try { localStorage.setItem("axa_ilas_lang", lang); } catch (_) {}

  document.documentElement.lang = t("htmlLang");
  document.title = t("pageTitle");
  document.getElementById("btnLangSC").classList.toggle("active", lang === "sc");
  document.getElementById("btnLangTC").classList.toggle("active", lang === "tc");
  document.getElementById("btnLangEN").classList.toggle("active", lang === "en");
  const mobLangBtn = document.getElementById("btnMobLang");
  if (mobLangBtn) mobLangBtn.textContent = lang === "sc" ? "简" : lang === "tc" ? "繁" : "EN";

  applyI18n();
  updateConnPill();
  populatePlanSelect();
  populateBenchSelect();
  renderVerifyBox();
  renderMarketGroupChips();
  renderMarket();
  renderMarketNews();
  renderSectorChips();
  renderFundsView();
  regenerateCopy();
  renderSourcesTab();

  // Re-render open modals in the newly selected language
  if (!isInit && document.getElementById("fundModal").classList.contains("open") && state.modalFund) {
    const key = `${state.currentPlan}:${state.modalFund.fund_id}`;
    renderModalSkeleton(state.modalFund);
    if (state.histories[key]) renderModalHistory(state.modalFund, state.histories[key]);
  }
  if (!isInit && document.getElementById("marketModal").classList.contains("open") && state.marketModalItem) {
    const mKey = `${state.marketModalItem.symbol}:${state.marketModalRange}`;
    if (state.marketHistories[mKey]) renderMarketModalData(state.marketModalItem, state.marketHistories[mKey]);
  }
}

function applyI18n() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (I18N[state.lang][key]) el.textContent = I18N[state.lang][key];
  });
  const searchEl = document.getElementById("searchInput");
  if (searchEl) searchEl.placeholder = t("searchPlaceholder");
  const srcTabLbl = document.getElementById("tabSourcesLabel");
  if (srcTabLbl && state.publicMode) srcTabLbl.textContent = t("tabSourcesPublic");
  const guideEl = document.getElementById("guideBannerText");
  if (guideEl) {
    const planCnt = (state.plansFunds[state.currentPlan] || []).length || 200;
    guideEl.innerHTML = pick({
      sc: `💡 <strong>30 秒看懂安盛基金库（消除选择困难）</strong>：为什么安盛有 20 个计划、上千个代码？其实各计划<strong>共用同一套约 ${planCnt} 只全球一线底层基金</strong>（联博、贝莱德、富达、施罗德、富兰克林等），只是保单外壳不同。先按下方<strong>四大目标</strong>或<strong>五大资产篮子</strong>筛选，点击任意基金即可看白话解读，并保留完整官方名称与代码方便核对下单。`,
      tc: `💡 <strong>30 秒看懂安盛基金庫（消除選擇困難）</strong>：點解安盛有 20 個計劃、上千個代號？其實各計劃<strong>共用同一套約 ${planCnt} 隻環球一線底層基金</strong>（聯博、貝萊德、富達、施羅德、富蘭克林等），只是保單外殼不同。先按下方<strong>四大目標</strong>或<strong>五大資產籃子</strong>篩選，點擊任意基金即可看白話解讀，並保留完整官方名稱與代號方便核對下單。`,
      en: `💡 <strong>Understand AXA's Fund Library in 30 Seconds</strong>: Why do 20 AXA plans look like 1,000+ funds? All plans <strong>share the same ~${planCnt} core institutional underlying funds</strong> (AB, BlackRock, Fidelity, Schroders, Franklin Templeton, etc.) inside different policy wrappers. Start with the <strong>4 Goals</strong> or <strong>5 Asset Baskets</strong> below — every fund includes a plain-English role guide while preserving its exact official code & name.`
    });
  }
  document.getElementById("complianceBox").textContent = t("compliance");
  renderCompareDock();
}

function switchTab(tabId) {
  document.querySelectorAll(".nav-tab").forEach(btn => btn.classList.toggle("active", btn.dataset.tab === tabId));
  document.querySelectorAll(".mob-tab-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.tab === tabId));
  document.querySelectorAll(".tab-pane").forEach(p => p.classList.toggle("active", p.id === `tab-${tabId}`));
  if (window.innerWidth <= 768) {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
}

async function onPlanChange(planId) {
  state.currentPlan = planId;
  const s1 = document.getElementById("planSelect");
  const s2 = document.getElementById("planSelectMobile");
  if (s1 && s1.value !== planId) s1.value = planId;
  if (s2 && s2.value !== planId) s2.value = planId;
  state.compareList = [];
  state.shelfBucket = "all";
  renderCompareDock();
  if (!state.plansFunds[planId]) {
    if (!state.liveServer || state.publicMode) {
      showToast(state.publicMode ? pick({
        sc: "在线展示版已预载 6 大主流旗舰计划（星耀、隽宇 II、盛域 II、盛名 III、骏岭、骏富），请优先切换这 6 个计划浏览。",
        tc: "在線展示版已預載 6 大主流旗艦計劃（星耀、雋宇 II、盛域 II、盛名 III、駿嶺、駿富），請優先切換這 6 個計劃瀏覽。",
        en: "The public showcase pre-loads all 6 flagship plans (Polaris, Pulsar II, Orion II, Signature III, Apex, Apex Select)."
      }) : t("toastPlanOffline"));
      return;
    }
    showToast(pick({
      sc: `正在直连 AXA 官网拉取 ${planId} 全量基金...`,
      tc: `正在直連 AXA 官網拉取 ${planId} 全量基金...`,
      en: `Fetching live fund universe for ${planId} from AXA HK...`
    }));
    try {
      const r = await fetch(`/api/funds?plan=${encodeURIComponent(planId)}`);
      const j = await r.json();
      if (j.ok) {
        state.plansFunds[planId] = j.funds;
        populatePlanSelect();
        showToast(pick({
          sc: `已拉取 ${planId}：${j.count} 只真实基金`,
          tc: `已拉取 ${planId}：${j.count} 隻真實基金`,
          en: `Loaded ${planId}: ${j.count} live AXA funds`
        }));
      } else {
        showToast(pick({ sc: "拉取失败：", tc: "拉取失敗：", en: "Fetch failed: " }) + j.error);
      }
    } catch (e) {
      showToast(pick({ sc: "请求异常：", tc: "請求異常：", en: "Request error: " }) + e.message);
    }
  }
  renderFundsView();
  regenerateCopy();
}

async function refreshAllLive() {
  if (!state.liveServer) {
    showToast(t("toastOfflineRefresh"));
    return;
  }
  const btn = document.getElementById("btnRefresh");
  btn.disabled = true;
  showToast(t("toastRefreshingAll"));
  try {
    const r = await fetch("/api/refresh", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan: state.currentPlan })
    });
    const j = await r.json();
    if (j.ok) {
      state.plansFunds[state.currentPlan] = j.funds;
      state.market = j.market;
      state.generatedAt = j.refreshed_at;
      renderVerifyBox();
      renderMarket();
      renderFundsView();
      regenerateCopy();
      showToast(pick({
        sc: `实时刷新完成 (${j.refreshed_at}) · ${j.funds_count} 只基金`,
        tc: `即時刷新完成 (${j.refreshed_at}) · ${j.funds_count} 隻基金`,
        en: `Live refresh complete (${j.refreshed_at}) · ${j.funds_count} funds`
      }));
    } else {
      showToast(pick({ sc: "刷新失败：", tc: "刷新失敗：", en: "Refresh failed: " }) + j.error);
    }
  } catch (e) {
    showToast(pick({ sc: "刷新异常：", tc: "刷新異常：", en: "Refresh error: " }) + e.message);
  } finally {
    btn.disabled = false;
  }
}

async function refreshMarketLive(silent = false) {
  if (!window.location.protocol.startsWith("http")) {
    if (!silent) showToast(t("toastOfflineRefresh"));
    return;
  }
  const btn = document.getElementById("btnRefreshMarket");
  if (btn && !silent) btn.disabled = true;
  if (!silent) showToast(t("toastRefreshingMarket"));
  try {
    const base = getMarketApiBase();
    const qs = base
      ? (silent ? "" : `?_t=${Date.now()}`)
      : `?force=${silent ? "0" : "1"}`;
    const r = await fetch(`${base}/api/market${qs}`, { cache: "no-store" });
    const j = await r.json();
    if (j.ok && Array.isArray(j.items) && j.items.some(x => x.live)) {
      const nextDirs = {};
      for (const it of j.items) {
        const prevP = state.prevMarketPrices[it.symbol];
        if (typeof prevP === "number" && typeof it.price === "number" && it.price !== prevP) {
          nextDirs[it.symbol] = it.price > prevP ? "up" : "down";
        }
        if (typeof it.price === "number") state.prevMarketPrices[it.symbol] = it.price;
      }
      state.marketTickDir = nextDirs;
      state.market = j;
      renderVerifyBox();
      updateConnPill();
      renderMarket();
      state.marketTickDir = {};
      if (!state.publicMode) regenerateCopy();
      renderSourcesTab();
      if (!silent) showToast(`${t("toastMarketRefreshed")} (${j.fetched_iso})`);
    } else if (!silent) {
      showToast(pick({ sc: "Yahoo 刷新失败：", tc: "Yahoo 刷新失敗：", en: "Yahoo refresh failed: " }) + (j.error || "Unknown"));
    }
  } catch (e) {
    if (!silent) showToast(pick({ sc: "Yahoo 请求异常：", tc: "Yahoo 請求異常：", en: "Yahoo request error: " }) + e.message);
  } finally {
    if (btn) btn.disabled = false;
  }
}

/* ---------------- TAB 1: YAHOO FINANCE GLOBAL MARKETS ---------------- */
function renderMarketGroupChips() {
  const wrap = document.getElementById("marketGroupChips");
  if (!wrap) return;
  const groups = I18N[state.lang].marketGroups;
  wrap.innerHTML = groups.map(g => `
    <button class="chip ${state.marketGroup === g.code ? "active" : ""}" onclick="setMarketGroup('${g.code}')">${escHtml(g.label)}</button>
  `).join("");
}

function setMarketGroup(code) {
  state.marketGroup = code;
  state.newsExpanded = false;
  renderMarketGroupChips();
  renderMarket();
  renderMarketNews();
}

const NEWS_TAG_META = {
  us_eq:   { cls: "nt-us",    sc: "美股",          tc: "美股",          en: "US Equities" },
  rates:   { cls: "nt-rates", sc: "利率 / 央行",    tc: "利率 / 央行",    en: "Rates & CBs" },
  apac_eu: { cls: "nt-apac",  sc: "亚太 / 欧股",    tc: "亞太 / 歐股",    en: "APAC & Europe" },
  comm_fx: { cls: "nt-comm",  sc: "黄金 / 原油 / 汇率", tc: "黃金 / 原油 / 匯率", en: "Gold / Oil / FX" }
};

function formatNewsAgo(tsSec) {
  if (!tsSec) return "";
  const diff = Math.max(0, Math.floor(Date.now() / 1000) - Number(tsSec));
  if (diff < 120) return pick({ sc: "刚刚", tc: "剛剛", en: "Just now" });
  if (diff < 3600) {
    const m = Math.floor(diff / 60);
    return pick({ sc: `${m} 分钟前`, tc: `${m} 分鐘前`, en: `${m}m ago` });
  }
  if (diff < 86400) {
    const h = Math.floor(diff / 3600);
    return pick({ sc: `${h} 小时前`, tc: `${h} 小時前`, en: `${h}h ago` });
  }
  const d = Math.floor(diff / 86400);
  return pick({ sc: `${d} 天前`, tc: `${d} 天前`, en: `${d}d ago` });
}

function buildNewsRowHtml(item) {
  const tm = NEWS_TAG_META[item.tag] || NEWS_TAG_META.us_eq;
  const tagTxt = tm[state.lang] || tm.en;
  const ago = formatNewsAgo(item.published_ts);
  if (item.paywalled) {
    const gnewsUrl = `https://news.google.com/search?q=${encodeURIComponent(item.title)}&hl=en-US&gl=US&ceid=US:en`;
    const wsjBadge = pick({ sc: "WSJ · 摘要免登录", tc: "WSJ · 摘要免登入", en: "WSJ · Free Summary" });
    const freeAltLabel = pick({ sc: "🔍 免费同类报道 ↗", tc: "🔍 免費同類報道 ↗", en: "🔍 Free Coverage ↗" });
    const origLabel = pick({ sc: "WSJ 原文 🔒", tc: "WSJ 原文 🔒", en: "WSJ 🔒" });
    const sumHtml = item.summary
      ? `<div class="news-summary">${escHtml(item.summary)}</div>`
      : "";
    return `
      <div class="news-row news-row-pay">
        <div class="news-line1">
          <span class="news-tag ${tm.cls}">${escHtml(tagTxt)}</span>
          <span class="news-title">${escHtml(item.title)}</span>
        </div>
        ${sumHtml}
        <div class="news-meta">
          <span class="news-src wsj-pay">${escHtml(wsjBadge)}</span>
          <span>${escHtml(ago)}</span>
          <span class="news-actions">
            <a class="news-act-btn" href="${gnewsUrl}" target="_blank" rel="noopener noreferrer">${escHtml(freeAltLabel)}</a>
            <a class="news-act-btn wsj-orig" href="${escHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escHtml(origLabel)}</a>
          </span>
        </div>
      </div>
    `;
  }
  const freeLabel = pick({ sc: "免费全文", tc: "免費全文", en: "Free" });
  return `
    <a class="news-row" href="${escHtml(item.url)}" target="_blank" rel="noopener noreferrer">
      <div class="news-line1">
        <span class="news-tag ${tm.cls}">${escHtml(tagTxt)}</span>
        <span class="news-title">${escHtml(item.title)}</span>
      </div>
      <div class="news-meta">
        <span class="news-src free-src">${escHtml(item.source)}</span>
        <span class="news-free-pill">${escHtml(freeLabel)}</span>
        <span>${escHtml(ago)}</span>
        <span style="margin-left:auto; opacity:0.75;">↗</span>
      </div>
    </a>
  `;
}

async function refreshMarketNews(silent = false) {
  const btn = document.getElementById("btnRefreshNews");
  if (btn && !silent) btn.disabled = true;
  state.news.loading = true;
  if (!state.news.items.length) renderMarketNews();
  try {
    const qs = silent ? "" : `?_t=${Date.now()}`;
    const r = await fetch(`${CLOUD_MARKET_API}/api/news${qs}`, { cache: "no-store" });
    const j = await r.json();
    if (j.ok && Array.isArray(j.items)) {
      state.news = { items: j.items, fetched_iso: j.fetched_iso || "", loading: false };
      renderMarketNews();
      if (document.getElementById("marketModal")?.classList.contains("open") && state.marketModalItem) {
        renderMarketModalNews(state.marketModalItem);
      }
      if (!silent) {
        showToast(pick({
          sc: `已更新 CNBC / Yahoo / BBC / WSJ 精选头条（${j.items.length} 条）`,
          tc: `已更新 CNBC / Yahoo / BBC / WSJ 精選頭條（${j.items.length} 條）`,
          en: `Updated CNBC / Yahoo / BBC / WSJ headlines (${j.items.length})`
        }));
      }
    }
  } catch (e) {
    state.news.loading = false;
    if (!silent) showToast(pick({ sc: "新闻刷新失败", tc: "新聞刷新失敗", en: "News refresh failed" }));
  } finally {
    state.news.loading = false;
    if (btn) btn.disabled = false;
  }
}

function toggleMoreNews() {
  state.newsExpanded = !state.newsExpanded;
  renderMarketNews();
}

function renderMarketNews() {
  const listEl = document.getElementById("marketNewsList");
  const expandWrap = document.getElementById("newsExpandWrap");
  const expandBtn = document.getElementById("btnToggleMoreNews");
  const metaEl = document.getElementById("newsSourceMeta");
  if (!listEl) return;

  if (metaEl && state.news.fetched_iso) {
    metaEl.textContent = pick({
      sc: `CNBC / Yahoo Finance / BBC 免费直读 + WSJ 摘要免登录 · 每 10 分钟同步 · 最近更新 ${state.news.fetched_iso.slice(11, 19)} HKT`,
      tc: `CNBC / Yahoo Finance / BBC 免費直讀 + WSJ 摘要免登入 · 每 10 分鐘同步 · 最近更新 ${state.news.fetched_iso.slice(11, 19)} HKT`,
      en: `CNBC / Yahoo / BBC free full articles + WSJ summaries · Syncs every 10m · Updated ${state.news.fetched_iso.slice(11, 19)} HKT`
    });
  }

  const all = state.news.items || [];
  if (!all.length) {
    listEl.innerHTML = `<div class="muted" style="font-size:12.5px; padding:10px 4px;">${
      state.news.loading
        ? pick({ sc: "正在从 CNBC / Yahoo Finance / BBC / WSJ 同步市场异动头条...", tc: "正在從 CNBC / Yahoo Finance / BBC / WSJ 同步市場異動頭條...", en: "Loading curated CNBC / Yahoo / BBC / WSJ catalysts..." })
        : pick({ sc: "暂无匹配头条，点击右上角刷新重试。", tc: "暫無匹配頭條，點擊右上角刷新重試。", en: "No matching headlines yet — click Refresh." })
    }</div>`;
    if (expandWrap) expandWrap.style.display = "none";
    return;
  }

  const grp = state.marketGroup || "all";
  let filtered = grp === "all"
    ? all
    : all.filter(it => (it.groups || []).includes(grp));
  if (!filtered.length) filtered = all;

  const isMobile = window.innerWidth <= 768;
  const baseLimit = isMobile ? 4 : 5;
  const maxLimit = Math.min(12, filtered.length);
  const shown = state.newsExpanded ? filtered.slice(0, maxLimit) : filtered.slice(0, baseLimit);

  listEl.innerHTML = shown.map(buildNewsRowHtml).join("");
  if (expandWrap && expandBtn) {
    if (filtered.length > baseLimit) {
      expandWrap.style.display = "block";
      expandBtn.textContent = state.newsExpanded
        ? pick({ sc: "收起头条 ▴", tc: "收起頭條 ▴", en: "Show Less ▴" })
        : pick({ sc: `展开更多（共 ${maxLimit} 条）▾`, tc: `展開更多（共 ${maxLimit} 條）▾`, en: `Show More (${maxLimit}) ▾` });
    } else {
      expandWrap.style.display = "none";
    }
  }
}

function renderMarketModalNews(item) {
  const box = document.getElementById("mModalNewsBox");
  if (!box || !item) return;
  const all = state.news.items || [];
  if (!all.length) {
    box.style.display = "none";
    return;
  }
  let matched = all.filter(n => (n.symbols || []).includes(item.symbol));
  if (matched.length < 2) {
    const grpKey = (item.group === "rates" || item.group === "volatility")
      ? "rates_vol"
      : (item.group === "commodity" || item.group === "fx")
        ? "comm_fx"
        : "equity";
    const extra = all.filter(n => !matched.includes(n) && (n.groups || []).includes(grpKey));
    matched = [...matched, ...extra];
  }
  const top = matched.slice(0, 3);
  if (!top.length) {
    box.style.display = "none";
    return;
  }
  box.style.display = "block";
  box.innerHTML = `
    <div class="modal-news-head">
      <span>📰 ${pick({ sc: "相关异动驱动头条（CNBC / Yahoo / BBC 免费直读 + WSJ 摘要）", tc: "相關異動驅動頭條（CNBC / Yahoo / BBC 免費直讀 + WSJ 摘要）", en: "Related Market Catalysts (CNBC / Yahoo / BBC + WSJ Summary)" })}</span>
      <span class="muted" style="font-size:11px;">${pick({ sc: "点击直达 ↗", tc: "點擊直達 ↗", en: "Click to read ↗" })}</span>
    </div>
    <div class="news-list">${top.map(buildNewsRowHtml).join("")}</div>
  `;
}

function setMarketHorizon(h) {
  state.marketHorizon = h;
  ["1d", "1m", "ytd", "1y"].forEach(k => {
    const id = "btnHorizon" + (k === "1d" ? "1d" : k === "1m" ? "1m" : k === "ytd" ? "Ytd" : "1y");
    const el = document.getElementById(id);
    if (el) el.classList.toggle("active", k === h);
  });
  renderMarket();
}

function getHorizonMetric(item, horizon) {
  if (horizon === "1m") return item.ret_1m ?? item.chg_pct ?? 0;
  if (horizon === "ytd") return item.ret_ytd ?? item.chg_pct ?? 0;
  if (horizon === "1y") return item.ret_1y ?? item.chg_pct ?? 0;
  return item.chg_pct ?? 0;
}

function buildSparklineSvg(points) {
  if (!Array.isArray(points) || points.length < 2) return "";
  const W = 82, H = 28, pad = 2;
  const min = Math.min(...points), max = Math.max(...points);
  const span = Math.max(1e-6, max - min);
  const coords = points.map((v, i) => {
    const x = pad + (i / (points.length - 1)) * (W - pad * 2);
    const y = pad + (1 - (v - min) / span) * (H - pad * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  const up = points[points.length - 1] >= points[0];
  const isLight = state.theme === "light";
  const color = up ? (isLight ? "#15803d" : "#22c55e") : (isLight ? "#dc2626" : "#f43f5e");
  return `<svg class="m-spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><polyline points="${coords}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

function renderMarket() {
  const allItems = (state.market && state.market.items) || [];
  const items = allItems.filter(item => {
    if (state.marketGroup === "all") return true;
    if (state.marketGroup === "equity") return item.group === "equity";
    if (state.marketGroup === "rates_vol") return item.group === "rates" || item.group === "volatility";
    if (state.marketGroup === "comm_fx") return item.group === "commodity" || item.group === "fx";
    return true;
  });

  const yfPill = document.getElementById("yahooStatusPill");
  const yfText = document.getElementById("yahooStatusText");
  const anyLive = allItems.some(x => x.live);
  const liveIso = getLiveSyncIso();
  const hhmmss = liveIso.length >= 19 ? liveIso.slice(11, 19) : "";
  if (yfPill && yfText) {
    if (state.liveServer && anyLive && !state.publicMode) {
      yfPill.className = "pill live";
      yfText.textContent = hhmmss ? `${t("yahooLivePill")} · ${hhmmss} HKT` : t("yahooLivePill");
    } else if (state.publicMode) {
      yfPill.className = "pill live";
      yfText.textContent = hhmmss
        ? pick({
            sc: `Yahoo Finance 实时行情 · ${hhmmss} HKT（每 20s 自动同步）`,
            tc: `Yahoo Finance 即時行情 · ${hhmmss} HKT（每 20s 自動同步）`,
            en: `Yahoo Finance Live · ${hhmmss} HKT (Auto-syncs every 20s)`
          })
        : t("yahooPublicPill");
    } else {
      yfPill.className = "pill offline";
      yfText.textContent = t("yahooOfflinePill");
    }
  }

  const grid = document.getElementById("marketGrid");
  grid.innerHTML = "";
  const h = state.marketHorizon;
  const hTag = h.toUpperCase();

  items.forEach(item => {
    const name = getTickerName(item);
    const val = getHorizonMetric(item, h);
    const isUp = val > 0;
    const isDown = val < 0;
    const badgeCls = isUp ? "badge-up" : (isDown ? "badge-down" : "badge-flat");
    let chgText = fmtPct(val);
    if (h === "1d" && item.id === "us10y" && item.chg_bps !== null && item.chg_bps !== undefined) {
      chgText = `${item.chg_bps > 0 ? "+" : ""}${item.chg_bps} bps`;
    } else if (h !== "1d") {
      chgText = `${hTag} ${fmtPct(val)}`;
    }
    const secMetric = h === "1d"
      ? (item.ret_ytd !== null && item.ret_ytd !== undefined ? `YTD ${fmtPct(item.ret_ytd)}` : "")
      : `1D ${fmtPct(item.chg_pct)}`;

    const digits = item.id === "usdhkd" ? 4 : 2;
    const priceStr = item.price !== null && item.price !== undefined ? `${fmtNum(item.price, digits)}${item.unit || ""}` : "--";
    const yfUrl = item.yahoo_url || `https://finance.yahoo.com/quote/${encodeURIComponent(item.symbol)}`;

    const tickDir = state.marketTickDir[item.symbol];
    const tickCls = tickDir === "up" ? " tick-up" : (tickDir === "down" ? " tick-down" : "");
    const div = document.createElement("div");
    div.className = "m-card";
    div.onclick = () => openMarketModal(item.symbol);
    div.innerHTML = `
      <div class="m-top">
        <span class="m-name" title="${escHtml(name)}">${escHtml(name)}</span>
        <span class="m-sym code-mono">${escHtml(item.symbol)}</span>
      </div>
      <div class="m-mid">
        <div class="m-price mono${tickCls}">${priceStr}</div>
        ${buildSparklineSvg(item.sparkline)}
      </div>
      <div class="m-foot">
        <div class="m-foot-left">
          <span class="${badgeCls} mono">${chgText}</span>
          ${secMetric ? `<span class="m-sub-pill mono">${secMetric}</span>` : ""}
        </div>
        <div style="display:flex; align-items:center; gap:4px;">
          <span class="muted mono">${item.trade_date ? item.trade_date.slice(5) : "--"}</span>
          <a class="m-yf-link" href="${yfUrl}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" title="Yahoo Finance">↗</a>
        </div>
      </div>
    `;
    grid.appendChild(div);
  });

  document.getElementById("marketSourceMeta").textContent =
    `${state.market.source || "Yahoo Finance"} · ${t("updatedLabel")}: ${state.market.fetched_iso || state.generatedAt}`;

  // Dynamic Macro Commentary in 3 languages
  const byId = Object.fromEntries(allItems.map(x => [x.id, x]));
  const sp = byId.sp500, ndx = byId.ndx, hsi = byId.hsi, ssec = byId.ssec, tn = byId.us10y, vix = byId.vix, gold = byId.gold, oil = byId.brent;
  const lines = [];
  if (sp && ndx) {
    const techLead = (ndx.chg_pct ?? 0) >= (sp.chg_pct ?? 0);
    const tone = techLead
      ? pick({ sc: "科技成长领跑美股大盘", tc: "科技成長領跑美股大市", en: "tech and growth are leading US equities" })
      : pick({ sc: "大盘价值风格相对占优", tc: "大市價值風格相對佔優", en: "broad value/defensive sectors are relatively firmer" });
    lines.push(pick({
      sc: `• <strong>美股风向</strong>：标普 500 报 <span class="mono">${fmtNum(sp.price)}</span>（1D ${fmtPct(sp.chg_pct)} / YTD ${fmtPct(sp.ret_ytd)}），纳指 100 报 <span class="mono">${fmtNum(ndx.price)}</span>（1D ${fmtPct(ndx.chg_pct)} / YTD ${fmtPct(ndx.ret_ytd)}），${tone}。投连险进攻仓可继续围绕美股核心与全球科技赛道筛选高夏普标的。`,
      tc: `• <strong>美股風向</strong>：標普 500 報 <span class="mono">${fmtNum(sp.price)}</span>（1D ${fmtPct(sp.chg_pct)} / YTD ${fmtPct(sp.ret_ytd)}），納指 100 報 <span class="mono">${fmtNum(ndx.price)}</span>（1D ${fmtPct(ndx.chg_pct)} / YTD ${fmtPct(ndx.ret_ytd)}），${tone}。投連險進攻倉可繼續圍繞美股核心與環球科技賽道篩選高夏普標的。`,
      en: `• <strong>US Equities</strong>: S&P 500 closed at <span class="mono">${fmtNum(sp.price)}</span> (1D ${fmtPct(sp.chg_pct)} / YTD ${fmtPct(sp.ret_ytd)}) and Nasdaq 100 at <span class="mono">${fmtNum(ndx.price)}</span> (1D ${fmtPct(ndx.chg_pct)} / YTD ${fmtPct(ndx.ret_ytd)}), indicating ${tone}. Growth sleeves in ILAS portfolios can remain focused on high-Sharpe US core and global tech funds.`
    }));
  }
  if (tn) {
    const rateDown = (tn.chg_pct ?? 0) < 0;
    const rateNote = rateDown
      ? pick({ sc: "长端美债收益率回落，利好美元投资级债及高息债估值修复", tc: "長端美債收益率回落，利好美元投資級債及高息債估值修復", en: "easing long-end yields support valuation recovery in USD investment-grade and income bonds" })
      : pick({ sc: "长端收益率维持高位震荡，优先关注中短久期及月派息美元收益债", tc: "長端收益率維持高位震盪，優先關注中短久期及月派息美元收益債", en: "elevated yields favor short-to-intermediate duration and monthly-dividend USD income bond funds" });
    const vixStr = vix && vix.price !== null ? ` · VIX <span class="mono">${fmtNum(vix.price)}</span>` : "";
    lines.push(pick({
      sc: `• <strong>利率与波动率</strong>：10 年期美债收益率报 <span class="mono">${fmtNum(tn.price)}%</span>（${tn.chg_bps > 0 ? "+" : ""}${tn.chg_bps ?? 0} bps）${vixStr}，${rateNote}。`,
      tc: `• <strong>利率與波動率</strong>：10 年期美債收益率報 <span class="mono">${fmtNum(tn.price)}%</span>（${tn.chg_bps > 0 ? "+" : ""}${tn.chg_bps ?? 0} bps）${vixStr}，${rateNote}。`,
      en: `• <strong>Rates & Volatility</strong>: US 10Y Treasury yield sits at <span class="mono">${fmtNum(tn.price)}%</span> (${tn.chg_bps > 0 ? "+" : ""}${tn.chg_bps ?? 0} bps)${vixStr}; ${rateNote}.`
    }));
  }
  if (hsi && gold && oil) {
    const ssecText = ssec && ssec.price !== null
      ? pick({
          sc: `；上证综指报 <span class="mono">${fmtNum(ssec.price)}</span>（${fmtPct(ssec.chg_pct)}）`,
          tc: `；上證綜指報 <span class="mono">${fmtNum(ssec.price)}</span>（${fmtPct(ssec.chg_pct)}）`,
          en: `; SSE Composite at <span class="mono">${fmtNum(ssec.price)}</span> (${fmtPct(ssec.chg_pct)})`
        })
      : "";
    lines.push(pick({
      sc: `• <strong>中港大盘与商品</strong>：恒指报 <span class="mono">${fmtNum(hsi.price)}</span>（${fmtPct(hsi.chg_pct)}）${ssecText}；现货黄金报 <span class="mono">${fmtNum(gold.price)}</span>（${fmtPct(gold.chg_pct)}）；布伦特原油报 <span class="mono">${fmtNum(oil.price)}</span>（${fmtPct(oil.chg_pct)}）。建议在 AXA 组合中保持「核心股 + 美元派息债 + 黄金/多元平衡」的跨象限配置纪律。`,
      tc: `• <strong>中港大市與商品</strong>：恆指報 <span class="mono">${fmtNum(hsi.price)}</span>（${fmtPct(hsi.chg_pct)}）${ssecText}；現貨黃金報 <span class="mono">${fmtNum(gold.price)}</span>（${fmtPct(gold.chg_pct)}）；布蘭特原油報 <span class="mono">${fmtNum(oil.price)}</span>（${fmtPct(oil.chg_pct)}）。建議在 AXA 組合中保持「核心股 + 美元派息債 + 黃金/多元平衡」的跨象限配置紀律。`,
      en: `• <strong>Greater China & Commodities</strong>: Hang Seng Index closed at <span class="mono">${fmtNum(hsi.price)}</span> (${fmtPct(hsi.chg_pct)})${ssecText}; Spot Gold at <span class="mono">${fmtNum(gold.price)}</span> (${fmtPct(gold.chg_pct)}); Brent Crude at <span class="mono">${fmtNum(oil.price)}</span> (${fmtPct(oil.chg_pct)}). Maintain cross-quadrant discipline across core equities, USD dividend bonds, and gold/multi-asset sleeves.`
    }));
  }
  document.getElementById("macroCommentary").innerHTML = lines.map(l => `<div>${l}</div>`).join("");

  // Strength bars synced with active horizon
  const barItems = allItems
    .filter(x => x.id !== "usdhkd" && x.id !== "vix")
    .map(x => ({ ...x, _val: getHorizonMetric(x, h) }))
    .sort((a, b) => (b._val || 0) - (a._val || 0));
  const maxAbs = Math.max(1.5, ...barItems.map(x => Math.abs(x._val || 0)));
  const bars = document.getElementById("strengthBars");
  bars.innerHTML = barItems.map(x => {
    const w = Math.min(100, Math.round(Math.abs(x._val || 0) / maxAbs * 100));
    const col = (x._val || 0) >= 0 ? "var(--up)" : "var(--down)";
    const nm = getTickerName(x);
    return `
      <div class="bar-row" style="cursor:pointer;" onclick="openMarketModal('${x.symbol}')">
        <span style="color:var(--text-2); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${escHtml(nm)}">${escHtml(nm)}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${w}%; background:${col};"></div></div>
        <span class="mono" style="text-align:right; color:${col}; font-weight:700;">${fmtPct(x._val)}</span>
      </div>
    `;
  }).join("");
}

/* ---------------- YAHOO FINANCE MARKET CHART MODAL ---------------- */
async function openMarketModal(symbol) {
  const item = ((state.market && state.market.items) || []).find(x => x.symbol === symbol) || { symbol, name_en: symbol, name_sc: symbol, name_tc: symbol };
  state.marketModalItem = item;
  state.marketModalRange = "1y";
  document.getElementById("marketModal").classList.add("open");
  updateMarketRangeButtons("1y");
  renderMarketModalNews(item);
  await loadMarketModalRange("1y");
}

function closeMarketModal() {
  document.getElementById("marketModal").classList.remove("open");
}

function updateMarketRangeButtons(rng) {
  document.querySelectorAll("#mRangeSeg button").forEach(b => {
    b.classList.toggle("active", b.dataset.range === rng);
  });
}

function sliceMarketSeries(fullHist, rangeStr) {
  const all = fullHist.series || [];
  if (!all.length || rangeStr === "1y") return { ...fullHist, range: rangeStr };
  const lastDate = all[all.length - 1].date;
  const endDt = new Date(lastDate + "T00:00:00Z");
  let cutStr = all[0].date;
  if (rangeStr === "ytd") {
    cutStr = `${endDt.getUTCFullYear()}-01-01`;
  } else {
    const days = rangeStr === "1mo" ? 31 : rangeStr === "3mo" ? 92 : rangeStr === "6mo" ? 183 : 366;
    const startDt = new Date(endDt.getTime() - days * 86400000);
    cutStr = startDt.toISOString().slice(0, 10);
  }
  const sliced = all.filter(pt => pt.date >= cutStr);
  const series = sliced.length >= 2 ? sliced : all.slice(-22);
  const prices = series.map(p => p.price);
  return {
    ...fullHist,
    range: rangeStr,
    series,
    metrics: {
      ...(fullHist.metrics || {}),
      high: Math.max(...prices),
      low: Math.min(...prices)
    }
  };
}

async function loadMarketModalRange(rangeStr) {
  const item = state.marketModalItem;
  if (!item) return;
  state.marketModalRange = rangeStr;
  updateMarketRangeButtons(rangeStr);

  const sym = item.symbol;
  const yfUrl = item.yahoo_url || `https://finance.yahoo.com/quote/${encodeURIComponent(sym)}`;
  document.getElementById("mModalTitle").textContent = getTickerName(item);
  document.getElementById("mModalSub").textContent = `${sym}${item.exchange ? " · " + item.exchange : ""}${item.currency ? " · " + item.currency : ""} · Yahoo Finance`;
  document.getElementById("mModalTags").innerHTML = `
    <span class="tag mono">${escHtml(sym)}</span>
    <span class="tag verified">Yahoo Finance</span>
    <span class="tag mono">${item.price !== null && item.price !== undefined ? fmtNum(item.price, item.id === "usdhkd" ? 4 : 2) + (item.unit || "") : "--"}</span>
  `;
  document.getElementById("mModalYahooLink").href = yfUrl;

  const cacheKey = `${sym}:${rangeStr}`;
  if (state.marketHistories[cacheKey] && (state.marketHistories[cacheKey].series || []).length > 2) {
    renderMarketModalData(item, state.marketHistories[cacheKey]);
    return;
  }
  if (!window.location.protocol.startsWith("http")) {
    const snap1y = state.marketHistories[`${sym}:1y`] || state.marketHistories[sym];
    if (snap1y && (snap1y.series || []).length > 2) {
      renderMarketModalData(item, sliceMarketSeries(snap1y, rangeStr));
      return;
    }
    document.getElementById("mSvgChartBox").innerHTML =
      `<div style="height:240px; display:grid; place-items:center; color:var(--gold-text); font-size:13px; text-align:center; padding:20px;">${t("offlineNoMarketHist")}</div>`;
    return;
  }

  document.getElementById("mSvgChartBox").innerHTML = buildChartSkeletonHtml(t("loadingMarketHistory"));
  try {
    const base = getMarketApiBase();
    const r = await fetch(`${base}/api/market-history?symbol=${encodeURIComponent(sym)}&range=${encodeURIComponent(rangeStr)}`);
    const j = await r.json();
    if (!j.ok) throw new Error(j.error || "API error");
    state.marketHistories[cacheKey] = j;
    renderMarketModalData(item, j);
  } catch (e) {
    const snap1y = state.marketHistories[`${sym}:1y`] || state.marketHistories[sym];
    if (snap1y && (snap1y.series || []).length > 2) {
      renderMarketModalData(item, sliceMarketSeries(snap1y, rangeStr));
    } else {
      document.getElementById("mSvgChartBox").innerHTML =
        `<div style="height:240px; display:grid; place-items:center; color:var(--down); font-size:13px;">${escHtml(e.message)}</div>`;
    }
  }
}

function renderMarketModalData(item, hist) {
  const m = hist.metrics || {};
  const series = hist.series || [];
  const clr = v => v === null || v === undefined ? "muted" : (v >= 0 ? "text-up" : "text-down");
  const d1 = item.id === "us10y" && hist.chg_bps !== null && hist.chg_bps !== undefined
    ? `${hist.chg_bps > 0 ? "+" : ""}${hist.chg_bps} bps`
    : fmtPct(hist.chg_pct);

  document.getElementById("mModalKpis").innerHTML = `
    <div class="kpi-box"><div class="kpi-label">${t("mkpi1d")}</div><div class="kpi-value mono ${clr(hist.chg_pct)}">${d1}</div></div>
    <div class="kpi-box"><div class="kpi-label">${t("mkpi1m")}</div><div class="kpi-value mono ${clr(m.ret_1m)}">${fmtPct(m.ret_1m)}</div></div>
    <div class="kpi-box"><div class="kpi-label">${t("mkpi3m")}</div><div class="kpi-value mono ${clr(m.ret_3m)}">${fmtPct(m.ret_3m)}</div></div>
    <div class="kpi-box"><div class="kpi-label">${t("mkpiYtd")}</div><div class="kpi-value mono ${clr(m.ret_ytd)}">${fmtPct(m.ret_ytd)}</div></div>
    <div class="kpi-box"><div class="kpi-label">${t("mkpi1y")}</div><div class="kpi-value mono ${clr(m.ret_1y)}">${fmtPct(m.ret_1y)}</div></div>
    <div class="kpi-box"><div class="kpi-label">${t("mkpiVolMdd")}</div><div class="kpi-value mono">${m.ann_vol !== null ? m.ann_vol + "%" : "--"} <span class="muted">/</span> <span class="text-down">${m.max_dd ?? "--"}%</span></div></div>
  `;

  document.getElementById("mChartRangeInfo").textContent =
    series.length ? `${series[0].date} → ${series[series.length - 1].date} (${series.length} pts · ${hist.range.toUpperCase()})` : "--";
  document.getElementById("mModalFooterText").textContent =
    `Range High: ${fmtNum(m.high, item.id === "usdhkd" ? 4 : 2)}  |  Range Low: ${fmtNum(m.low, item.id === "usdhkd" ? 4 : 2)}  ·  Yahoo Finance (${hist.fetched_iso || "--"})`;

  drawGenericSvgChart({
    containerId: "mSvgChartBox",
    hoverElId: "mChartHoverVal",
    series,
    unitLabel: hist.currency || item.unit || "",
    digits: item.id === "usdhkd" ? 4 : 2
  });
}

/* ---------------- TAB 2: GUIDED NAVIGATOR, DECODER & CIO 5D SCORING ---------------- */
const SHELF_BUCKETS = [
  {
    id: "cash",
    icon: "🛡️",
    risk: "R1",
    riskCls: "risk-r1",
    sectors: ["cash"],
    sc: "货币与避风港",
    tc: "貨幣與避風港",
    en: "Cash & Safe Harbor",
    desc_sc: "极低波动，市场震荡时暂避风头、随时待命换仓",
    desc_tc: "極低波動，市場震盪時暫避風頭、隨時待命換倉",
    desc_en: "Ultra-low volatility cash parking during turbulent markets"
  },
  {
    id: "income_bond",
    icon: "💰",
    risk: "R2",
    riskCls: "risk-r2",
    sectors: ["bond"],
    sc: "债基与月度派息",
    tc: "債基與月度派息",
    en: "Bonds & Monthly Income",
    desc_sc: "主打美元债与高息派息，用现金流分红缓冲净值波动",
    desc_tc: "主打美元債與高息派息，用現金流分紅緩衝淨值波動",
    desc_en: "USD bond & dividend funds cushioning swings via steady payouts"
  },
  {
    id: "balanced",
    icon: "⚖️",
    risk: "R3",
    riskCls: "risk-r3",
    sectors: ["multi"],
    sc: "股债一站式平衡",
    tc: "股債一站式平衡",
    en: "All-in-One Balanced",
    desc_sc: "基金经理自动动态配股配债，省心稳健底仓之选",
    desc_tc: "基金經理自動動態配股配債，省心穩健底倉之選",
    desc_en: "Manager-rebalanced stock/bond sleeves for hands-off stability"
  },
  {
    id: "core_eq",
    icon: "🌍",
    risk: "R4",
    riskCls: "risk-r4",
    sectors: ["us_eq", "global_eq", "europe"],
    sc: "欧美与全球核心股",
    tc: "歐美與環球核心股",
    en: "US & Global Core Equity",
    desc_sc: "美股、全球龙头与欧洲蓝筹，长期复利增长主引擎",
    desc_tc: "美股、環球龍頭與歐洲藍籌，長期複利增長主引擎",
    desc_en: "US, Global & European blue-chip compounders for core growth"
  },
  {
    id: "thematic",
    icon: "🚀",
    risk: "R5",
    riskCls: "risk-r5",
    sectors: ["tech", "apac_em", "real_assets"],
    sc: "科技亚太与资源主题",
    tc: "科技亞太與資源主題",
    en: "Tech, APAC & Resources",
    desc_sc: "科技、印度/亚太、黄金能源高弹性仓，适合卫星增强",
    desc_tc: "科技、印度/亞太、黃金能源高彈性倉，適合衛星增強",
    desc_en: "High-beta tech, APAC/India, gold & energy satellite boosters"
  }
];

function getFundBucketId(f) {
  const s = f.sector_code || "global_eq";
  const found = SHELF_BUCKETS.find(b => b.sectors.includes(s));
  return found ? found.id : "core_eq";
}

function decodeFundProfile(f) {
  const m = f.metrics || {};
  const sec = f.sector_code || "global_eq";
  const nm = `${f.name_en || ""} ${f.name_tc || ""}`.toLowerCase();
  const yld = (m.div_yield_12m !== undefined ? m.div_yield_12m : f.div_yield_12m) || 0;
  const vol = m.verified_history && m.ann_vol !== null && m.ann_vol !== undefined ? Number(m.ann_vol) : null;
  const mdd = m.verified_history && m.max_dd !== null && m.max_dd !== undefined ? Number(m.max_dd) : null;
  const bucketId = getFundBucketId(f);

  // 1. Risk Tier R1 - R5 (prefer real verified volatility, fallback to sector/risk_level)
  let rNum = 3;
  if (sec === "cash" || (vol !== null && vol <= 2.5)) rNum = 1;
  else if ((vol !== null && vol <= 7.0) || (vol === null && sec === "bond" && !/high yield|高收益|emerging|新興/i.test(nm))) rNum = 2;
  else if ((vol !== null && vol <= 12.5) || (vol === null && (sec === "multi" || sec === "bond"))) rNum = 3;
  else if ((vol !== null && vol <= 18.5) || (vol === null && ["us_eq", "global_eq", "europe"].includes(sec))) rNum = 4;
  else rNum = 5;

  const riskMap = {
    1: { code: "R1", cls: "risk-r1", sc: "R1 极低波", tc: "R1 極低波", en: "R1 Very Low" },
    2: { code: "R2", cls: "risk-r2", sc: "R2 稳健中低", tc: "R2 穩健中低", en: "R2 Low-Med" },
    3: { code: "R3", cls: "risk-r3", sc: "R3 均衡中波", tc: "R3 均衡中波", en: "R3 Balanced" },
    4: { code: "R4", cls: "risk-r4", sc: "R4 进取中高", tc: "R4 進取中高", en: "R4 Med-High" },
    5: { code: "R5", cls: "risk-r5", sc: "R5 高波弹性", tc: "R5 高波彈性", en: "R5 High Beta" }
  }[rNum];

  // 2. Specific plain-English theme ("what does it actually invest in?")
  let investsIn;
  if (sec === "cash" || /money market|cash|貨幣/i.test(nm)) {
    investsIn = pick({ sc: `${f.ccy} 货币市场与超短期存款/国库券，主打资金避风港与稳健利息`, tc: `${f.ccy} 貨幣市場與超短期存款/國庫券，主打資金避風港與穩健利息`, en: `${f.ccy} money-market & short-term deposits acting as a capital safe harbor` });
  } else if (/short duration|短期債|短債/i.test(nm)) {
    investsIn = pick({ sc: "中短久期企业债与政府债，利率敏感度低、净值曲线平稳", tc: "中短久期企業債與政府債，利率敏感度低、淨值曲線平穩", en: "Short-duration bonds with low rate sensitivity and smooth NAV behavior" });
  } else if (/high yield|高收益|高息債/i.test(nm)) {
    investsIn = pick({ sc: "全球/美国高收益企业债，票息显著高于国债，但随经济周期有一定波动", tc: "環球/美國高收益企業債，票息顯著高於國債，但隨經濟週期有一定波動", en: "High-yield corporate credit paying elevated coupons with moderate credit-cycle swings" });
  } else if (/gold|precious|黃金|貴金屬/i.test(nm)) {
    investsIn = pick({ sc: "全球金矿与贵金属龙头企业股票，与通胀及避险情绪高度联动", tc: "環球金礦與貴金屬龍頭企業股票，與通脹及避險情緒高度聯動", en: "Global gold & precious metals miners closely linked to gold and inflation hedges" });
  } else if (/energy|能源/i.test(nm)) {
    investsIn = pick({ sc: "全球油气与能源产业链龙头股，受国际油价与大宗商品周期驱动", tc: "環球油氣與能源產業鏈龍頭股，受國際油價與大宗商品週期驅動", en: "Global oil, gas & energy majors driven by crude oil and commodity cycles" });
  } else if (/tech|ai|semiconductor|innovation|科技|數碼|創新/i.test(nm)) {
    investsIn = pick({ sc: "全球科技、AI 算力与创新龙头企业，成长爆发力强但回撤也相对大", tc: "環球科技、AI 算力與創新龍頭企業，成長爆發力強但回撤也相對大", en: "Global tech, AI & innovation leaders with high upside and sharper pullbacks" });
  } else if (/india|印度/i.test(nm)) {
    investsIn = pick({ sc: "印度高增长消费、金融与科技蓝筹股，属于高弹性单一新兴市场", tc: "印度高增長消費、金融與科技藍籌股，屬於高彈性單一新興市場", en: "Indian growth equities across financials, consumption & tech (high-beta single market)" });
  } else if (/china|greater china|hong kong|中國|中華|香港/i.test(nm)) {
    investsIn = pick({ sc: "大中华区（中港台）核心股票，受政策周期与估值修复影响明显", tc: "大中華區（中港台）核心股票，受政策週期與估值修復影響明顯", en: "Greater China equities sensitive to policy catalysts and valuation rebounds" });
  } else if (/japan|日本/i.test(nm)) {
    investsIn = pick({ sc: "日本大型出口、工业与科技企业，受益于日企治理改革与盈利增长", tc: "日本大型出口、工業與科技企業，受益於日企治理改革與盈利增長", en: "Japanese industrial, export & tech leaders supported by corporate reform" });
  } else if (/health|biotech|醫|健康/i.test(nm)) {
    investsIn = pick({ sc: "全球创新药、医疗器械与生命科学企业，具备刚需属性与中长期防御力", tc: "環球創新藥、醫療器械與生命科學企業，具備剛需屬性與中長期防禦力", en: "Global pharma, medtech & healthcare innovators with secular demand" });
  } else if ((/\beq\b|equity|股票/i.test(nm)) && /high inc|dividend|income|高息|股息|入息/i.test(nm)) {
    investsIn = pick({ sc: "全球高股息蓝筹股票（以股票为底层，兼顾高额派息现金流与股市弹性）", tc: "環球高股息藍籌股票（以股票為底層，兼顧高額派息現金流與股市彈性）", en: "Global high-dividend blue-chip equities combining elevated cash payouts with equity upside" });
  } else if ((/multi-asset|balanced|多元資產|多元资产|股債|股债/i.test(nm) || (/income fund|入息基金/i.test(nm) && !/bond|債券|债券/i.test(nm))) && sec !== "cash") {
    investsIn = pick({ sc: "股债混合收息组合（股票 + 债券灵活配比），用高派息平滑波动、兼顾适度增值", tc: "股債混合收息組合（股票 + 債券靈活配比），用高派息平滑波動、兼顧適度增值", en: "Flexible equity-bond income mix balancing high regular payouts with moderate growth" });
  } else if (/income|dividend|高息|入息|收益/i.test(nm) && sec !== "bond") {
    investsIn = pick({ sc: "高股息蓝筹股或股债混合资产，兼顾定期派息与适度资本增值", tc: "高股息藍籌股或股債混合資產，兼顧定期派息與適度資本增值", en: "High-dividend equities or equity-bond income mix balancing payouts and moderate growth" });
  } else if (sec === "bond") {
    investsIn = pick({ sc: "全球/美元多元债券组合（国债 + 投资级债 + 信用债），主打票息与防守", tc: "環球/美元多元債券組合（國債 + 投資級債 + 信用債），主打票息與防守", en: "Diversified USD/global bond portfolio focused on coupon income and stability" });
  } else if (sec === "multi") {
    investsIn = pick({ sc: "基金经理动态配置全球股票与债券的混合组合，一站式自动平衡风险", tc: "基金經理動態配置環球股票與債券的混合組合，一站式自動平衡風險", en: "Actively rebalanced multi-asset stock & bond mix for all-in-one diversification" });
  } else if (sec === "us_eq") {
    investsIn = pick({ sc: "美国核心上市公司股票，紧贴全球最大资本市场的长期盈利增长", tc: "美國核心上市公司股票，緊貼全球最大資本市場的長期盈利增長", en: "Core US equities capturing long-term earnings growth of the world's largest market" });
  } else if (sec === "europe") {
    investsIn = pick({ sc: "欧洲跨国消费、工业与金融蓝筹，适合用于分散单一美股集中风险", tc: "歐洲跨國消費、工業與金融藍籌，適合用於分散單一美股集中風險", en: "European multinational blue-chips helping diversify US equity concentration" });
  } else if (sec === "apac_em") {
    investsIn = pick({ sc: "亚太及新兴市场成长股，弹性高于成熟市场，适合逢低分批配置", tc: "亞太及新興市場成長股，彈性高於成熟市場，適合逢低分批配置", en: "Asia-Pacific & emerging market equities offering higher cyclical upside" });
  } else if (sec === "real_assets") {
    investsIn = pick({ sc: "黄金、能源或基础设施等实物资产板块，与传统股债相关性低", tc: "黃金、能源或基礎設施等實物資產板塊，與傳統股債相關性低", en: "Gold, energy or real-asset equities with low correlation to traditional stocks/bonds" });
  } else {
    investsIn = pick({ sc: "全球跨区域精选龙头股票，由国际资管团队分散布局多国核心行业", tc: "環球跨區域精選龍頭股票，由國際資管團隊分散佈局多國核心行業", en: "Diversified global blue-chip equities managed across developed sectors" });
  }

  // 3. Return engine ("how does it make money?")
  let returnEngine;
  if (yld >= 4.0) {
    returnEngine = pick({
      sc: `主打「吃分红现金流」：过去 12 个月官方派息率约 ${yld.toFixed(1)}%，即使净值小幅波动，加上派息后仍能稳健增厚总回报`,
      tc: `主打「吃分紅現金流」：過去 12 個月官方派息率約 ${yld.toFixed(1)}%，即使淨值小幅波動，加上派息後仍能穩健增厚總回報`,
      en: `Cashflow-driven: ~${yld.toFixed(1)}% trailing official dividend yield cushions price dips and drives total return`
    });
  } else if (f.is_dividend || yld > 0) {
    returnEngine = pick({
      sc: `「息价兼顾」：带有派息机制${yld > 0 ? `（近 12M 约 ${yld.toFixed(1)}%）` : ""}，收益同时来自定期分红与净值增值`,
      tc: `「息價兼顧」：帶有派息機制${yld > 0 ? `（近 12M 約 ${yld.toFixed(1)}%）` : ""}，回報同時來自定期分紅與淨值增值`,
      en: `Hybrid income + growth${yld > 0 ? ` (~${yld.toFixed(1)}% trailing yield)` : ""}: combines payouts with NAV appreciation`
    });
  } else {
    returnEngine = pick({
      sc: "主打「纯波动资本增值」：无现金派息，所有收益全部复利滚存入每日基金净值（适合中长期持有）",
      tc: "主打「純波動資本增值」：無現金派息，所有回報全部複利滾存入每日基金淨值（適合中長期持有）",
      en: "Pure capital growth (accumulating): no cash payout; 100% of returns compound directly into NAV"
    });
  }

  // 4. Role in portfolio
  let roleBadge, roleFit;
  if (bucketId === "cash") {
    roleBadge = pick({ sc: "🛡️ 现金避风港", tc: "🛡️ 現金避風港", en: "🛡️ Safe Harbor" });
    roleFit = pick({ sc: "建议占组合 10%–30%（市场看不清时停泊资金，随时零摩擦切换回股票/债券）", tc: "建議佔組合 10%–30%（市場看不清時停泊資金，隨時零摩擦切換回股票/債券）", en: "Suggested 10%–30% parking sleeve for capital preservation & dry powder" });
  } else if (yld >= 4.0 || bucketId === "income_bond") {
    roleBadge = pick({ sc: "💰 现金流引擎", tc: "💰 現金流引擎", en: "💰 Income Engine" });
    roleFit = pick({ sc: "建议占组合 30%–60% 作为稳健收息底仓，平滑整体账户波动并提供现金流", tc: "建議佔組合 30%–60% 作為穩健收息底倉，平滑整體帳戶波動並提供現金流", en: "Suggested 30%–60% core income ballast to steady portfolio volatility" });
  } else if (bucketId === "balanced") {
    roleBadge = pick({ sc: "⚖️ 省心平衡仓", tc: "⚖️ 省心平衡倉", en: "⚖️ Balanced Core" });
    roleFit = pick({ sc: "适合不想频繁调仓的客户，单只即可覆盖股债双引擎，建议占核心仓 30%–50%", tc: "適合不想頻繁調倉的客戶，單隻即可覆蓋股債雙引擎，建議佔核心倉 30%–50%", en: "Hands-off 30%–50% core holding with built-in stock/bond rebalancing" });
  } else if (bucketId === "core_eq") {
    roleBadge = pick({ sc: "⚓ 核心成长底仓", tc: "⚓ 核心成長底倉", en: "⚓ Core Growth" });
    roleFit = pick({ sc: "适合做长期复利主引擎（建议占 25%–45%），建议搭配债券或货币仓对冲回撤", tc: "適合做長期複利主引擎（建議佔 25%–45%），建議搭配債券或貨幣倉對沖回撤", en: "Suggested 25%–45% long-term growth anchor paired with defensive bonds" });
  } else {
    roleBadge = pick({ sc: "🚀 卫星高弹增强", tc: "🚀 衛星高彈增強", en: "🚀 Satellite Alpha" });
    roleFit = pick({ sc: "弹性高但波动也大，建议控制单只比例在 10%–20% 作为组合进攻增强仓，避免全仓追高", tc: "彈性高但波動也大，建議控制單隻比例在 10%–20% 作為組合進攻增強倉，避免全倉追高", en: "High-beta satellite (suggested 10%–20% max per theme) to boost upside without over-concentrating" });
  }

  // 5. Risk plain-English note
  const riskNote = vol !== null
    ? pick({
        sc: `${riskMap.sc}：近一年真实年化波动约 ${vol}%，最差时历史最大回撤 ${mdd}%（如投入 10 万，最差阶段浮亏约 ${Math.round(Math.abs(mdd || 0) * 1000).toLocaleString()}）`,
        tc: `${riskMap.tc}：近一年真實年化波動約 ${vol}%，最差時歷史最大回撤 ${mdd}%（如投入 10 萬，最差階段浮虧約 ${Math.round(Math.abs(mdd || 0) * 1000).toLocaleString()}）`,
        en: `${riskMap.en}: ~${vol}% realized annual vol with ${mdd}% 1Y max drawdown (~$${Math.round(Math.abs(mdd || 0) * 1000).toLocaleString()} worst dip per $100k)`
      })
    : pick({
        sc: `${riskMap.sc}（按同类资产历史区间估算；点击下方可随时查看 AXA 官方基金单张核实）`,
        tc: `${riskMap.tc}（按同類資產歷史區間估算；點擊下方可隨時查閱 AXA 官方基金單張核實）`,
        en: `${riskMap.en} (estimated by asset class; check the official AXA factsheet below for full history)`
      });

  // 6. Concise 1-liner for Top 6 cards & Explorer table
  const oneLiner = yld >= 4.0
    ? pick({
        sc: `${investsIn}；近 12M 官方派息 ${yld.toFixed(1)}%，适合当「${roleBadge.replace(/^[^\s]+\s/, "")}」。`,
        tc: `${investsIn}；近 12M 官方派息 ${yld.toFixed(1)}%，適合當「${roleBadge.replace(/^[^\s]+\s/, "")}」。`,
        en: `${investsIn}; ~${yld.toFixed(1)}% trailing yield — ideal as a ${roleBadge.replace(/^[^\s]+\s/, "")}.`
      })
    : pick({
        sc: `${investsIn}；适合作为组合中的「${roleBadge.replace(/^[^\s]+\s/, "")}」。`,
        tc: `${investsIn}；適合作為組合中的「${roleBadge.replace(/^[^\s]+\s/, "")}」。`,
        en: `${investsIn} — best used as a ${roleBadge.replace(/^[^\s]+\s/, "")}.`
      });

  return { bucketId, rNum, riskMap, investsIn, returnEngine, roleBadge, roleFit, riskNote, oneLiner };
}

function toggleCioDrawer() {
  state.cioDrawerOpen = !state.cioDrawerOpen;
  const body = document.getElementById("cioDrawerBody");
  const btn = document.getElementById("btnToggleCio");
  if (body) body.style.display = state.cioDrawerOpen ? "block" : "none";
  if (btn) {
    btn.innerHTML = state.cioDrawerOpen
      ? `🎛️ ${pick({ sc: "收起 CIO 五维权重参数 ▴", tc: "收起 CIO 五維權重參數 ▴", en: "Hide CIO 5D Weights ▴" })}`
      : `🎛️ ${t("btnToggleCio")}`;
  }
}

function selectClientGoal(goal) {
  state.clientGoal = goal;
  if (state.top6Sort !== "score") {
    state.top6Sort = "score";
    document.getElementById("btnTop6Score")?.classList.add("active");
    document.getElementById("btnTop6Ytd")?.classList.remove("active");
    document.getElementById("btnTop6Div")?.classList.remove("active");
  }
  ["income", "balanced", "growth", "shield"].forEach(g => {
    const id = "goal" + g.charAt(0).toUpperCase() + g.slice(1);
    document.getElementById(id)?.classList.toggle("active", g === goal);
  });
  const weightMap = {
    income:   { macro: 8,  sharpe: 22, moat: 18, defense: 40, diversify: 12 },
    balanced: { macro: 22, sharpe: 22, moat: 18, defense: 24, diversify: 14 },
    growth:   { macro: 34, sharpe: 28, moat: 16, defense: 10, diversify: 12 },
    shield:   { macro: 6,  sharpe: 18, moat: 20, defense: 44, diversify: 12 }
  };
  state.weights = { ...(weightMap[goal] || weightMap.balanced) };
  document.getElementById("slMacro").value = state.weights.macro;
  document.getElementById("slSharpe").value = state.weights.sharpe;
  document.getElementById("slMoat").value = state.weights.moat;
  document.getElementById("slDefense").value = state.weights.defense;
  document.getElementById("slDiversify").value = state.weights.diversify;
  ["preBalanced", "preDefense", "preGrowth"].forEach(id => document.getElementById(id)?.classList.remove("active"));
  if (goal === "balanced") document.getElementById("preBalanced")?.classList.add("active");
  if (goal === "income" || goal === "shield") document.getElementById("preDefense")?.classList.add("active");
  if (goal === "growth") document.getElementById("preGrowth")?.classList.add("active");
  onWeightChange(false);
}

function renderGoalRecipeBar() {
  const bar = document.getElementById("goalRecipeBar");
  if (!bar) return;
  const recipes = {
    income: pick({
      sc: "💰 <strong>稳健收息参考搭配</strong>：<strong>60%</strong> 高息派息债/股债收息 + <strong>25%</strong> 股债平衡底仓 + <strong>15%</strong> 货币避风港（优先筛选官方派息 ≥4% 标的）",
      tc: "💰 <strong>穩健收息參考搭配</strong>：<strong>60%</strong> 高息派息債/股債收息 + <strong>25%</strong> 股債平衡底倉 + <strong>15%</strong> 貨幣避風港（優先篩選官方派息 ≥4% 標的）",
      en: "💰 <strong>Steady Income Recipe</strong>: <strong>60%</strong> High-Yield/Monthly Income + <strong>25%</strong> Multi-Asset Core + <strong>15%</strong> Cash Shield (prioritizing ≥4% official dividend funds)"
    }),
    balanced: pick({
      sc: "⚖️ <strong>攻守平衡参考搭配</strong>：<strong>40%</strong> 欧美/全球核心股票 + <strong>40%</strong> 美元派息债 + <strong>20%</strong> 多元平衡或黄金防线（兼顾复利与睡眠质量）",
      tc: "⚖️ <strong>攻守平衡參考搭配</strong>：<strong>40%</strong> 歐美/環球核心股票 + <strong>40%</strong> 美元派息債 + <strong>20%</strong> 多元平衡或黃金防線（兼顧複利與睡眠質素）",
      en: "⚖️ <strong>Core Balanced Recipe</strong>: <strong>40%</strong> US/Global Core Equity + <strong>40%</strong> USD Income Bonds + <strong>20%</strong> Multi-Asset or Gold Shield"
    }),
    growth: pick({
      sc: "🚀 <strong>趋势成长参考搭配</strong>：<strong>55%</strong> 美股/科技核心成长 + <strong>25%</strong> 能源/亚太高弹性卫星 + <strong>20%</strong> 美元稳健债压舱（控制单只主题仓位，不盲目满仓）",
      tc: "🚀 <strong>趨勢成長參考搭配</strong>：<strong>55%</strong> 美股/科技核心成長 + <strong>25%</strong> 能源/亞太高彈性衛星 + <strong>20%</strong> 美元穩健債壓倉（控制單隻主題倉位，不盲目滿倉）",
      en: "🚀 <strong>High Growth Recipe</strong>: <strong>55%</strong> US/Tech Core Growth + <strong>25%</strong> Energy/APAC Satellites + <strong>20%</strong> Defensive USD Bond Anchor"
    }),
    shield: pick({
      sc: "🛡️ <strong>避险停泊参考搭配</strong>：<strong>50%</strong> 货币/短久期低波债 + <strong>30%</strong> 稳健高息债 + <strong>20%</strong> 黄金/低波平衡（优先筛选 R1–R2 极低回撤防线）",
      tc: "🛡️ <strong>避險停泊參考搭配</strong>：<strong>50%</strong> 貨幣/短久期低波債 + <strong>30%</strong> 穩健高息債 + <strong>20%</strong> 黃金/低波平衡（優先篩選 R1–R2 極低回撤防線）",
      en: "🛡️ <strong>Safe Harbor Recipe</strong>: <strong>50%</strong> Cash/Short-Duration Bonds + <strong>30%</strong> Steady Income Bonds + <strong>20%</strong> Gold/Low-Vol Balanced (prioritizing R1–R2)"
    })
  };
  bar.innerHTML = `
    <div>${recipes[state.clientGoal] || recipes.balanced}</div>
    <button type="button" class="btn sm primary" onclick="compareTop3()">⚖️ ${pick({ sc: "一键横向 PK 当前 Top 3", tc: "一鍵橫向 PK 當前 Top 3", en: "Compare Top 3 Side-by-Side" })}</button>
  `;
}

function setShelfBucket(bucketId) {
  state.shelfBucket = bucketId;
  if (bucketId !== "all") state.sectorFilter = "all";
  renderShelfMap();
  renderSectorChips();
  renderFundTable();
}

function renderShelfMap() {
  const grid = document.getElementById("shelfGrid");
  if (!grid) return;
  const all = (state.plansFunds[state.currentPlan] || []).filter(f => f.is_active);
  const resetBtn = document.getElementById("btnResetShelf");
  if (resetBtn) resetBtn.style.display = state.shelfBucket === "all" ? "none" : "inline-flex";

  grid.innerHTML = SHELF_BUCKETS.map(b => {
    const cnt = all.filter(f => b.sectors.includes(f.sector_code)).length;
    const isAct = state.shelfBucket === b.id;
    const label = b[state.lang] || b.sc;
    const desc = b[`desc_${state.lang}`] || b.desc_sc;
    return `
      <button type="button" class="shelf-card ${isAct ? "active" : ""}" onclick="setShelfBucket('${isAct ? "all" : b.id}')">
        <div class="shelf-top">
          <span>${b.icon} ${escHtml(label)}</span>
          <span class="shelf-cnt mono">${cnt}${state.lang === "en" ? "" : t("unitFund")}</span>
        </div>
        <div><span class="risk-pill ${b.riskCls}">${b.risk}</span></div>
        <div class="shelf-desc">${escHtml(desc)}</div>
      </button>
    `;
  }).join("");
}

function getNormalizedWeights() {
  const w = state.weights;
  const sum = Math.max(1, w.macro + w.sharpe + w.moat + w.defense + w.diversify);
  return {
    macro: w.macro / sum,
    sharpe: w.sharpe / sum,
    moat: w.moat / sum,
    defense: w.defense / sum,
    diversify: w.diversify / sum
  };
}

function scoreFund(fund) {
  const nw = getNormalizedWeights();
  const f = fund.factors || { macro: 65, sharpe: 65, moat: 75, defense: 65, diversify: 75 };
  const raw = f.macro * nw.macro + f.sharpe * nw.sharpe + f.moat * nw.moat + f.defense * nw.defense + f.diversify * nw.diversify;
  const bonus = fund.metrics && fund.metrics.verified_history ? 1.5 : 0;
  return Math.min(99.5, Number((raw + bonus).toFixed(1)));
}

function applyPreset(name) {
  const goalMap = { balanced: "balanced", defense: "shield", growth: "growth" };
  state.clientGoal = goalMap[name] || "balanced";
  ["income", "balanced", "growth", "shield"].forEach(g => {
    const id = "goal" + g.charAt(0).toUpperCase() + g.slice(1);
    document.getElementById(id)?.classList.toggle("active", g === state.clientGoal);
  });
  const map = {
    balanced: { macro: 22, sharpe: 22, moat: 18, defense: 24, diversify: 14 },
    defense:  { macro: 12, sharpe: 18, moat: 18, defense: 38, diversify: 14 },
    growth:   { macro: 34, sharpe: 28, moat: 16, defense: 10, diversify: 12 }
  };
  state.weights = { ...map[name] };
  document.getElementById("slMacro").value = state.weights.macro;
  document.getElementById("slSharpe").value = state.weights.sharpe;
  document.getElementById("slMoat").value = state.weights.moat;
  document.getElementById("slDefense").value = state.weights.defense;
  document.getElementById("slDiversify").value = state.weights.diversify;
  ["preBalanced", "preDefense", "preGrowth"].forEach(id => document.getElementById(id).classList.remove("active"));
  document.getElementById(name === "balanced" ? "preBalanced" : name === "defense" ? "preDefense" : "preGrowth").classList.add("active");
  onWeightChange(false);
}

function onWeightChange(clearPreset = true) {
  if (clearPreset) {
    ["preBalanced", "preDefense", "preGrowth"].forEach(id => document.getElementById(id).classList.remove("active"));
  }
  state.weights = {
    macro: Number(document.getElementById("slMacro").value),
    sharpe: Number(document.getElementById("slSharpe").value),
    moat: Number(document.getElementById("slMoat").value),
    defense: Number(document.getElementById("slDefense").value),
    diversify: Number(document.getElementById("slDiversify").value)
  };
  const nw = getNormalizedWeights();
  document.getElementById("valMacro").textContent = Math.round(nw.macro * 100) + "%";
  document.getElementById("valSharpe").textContent = Math.round(nw.sharpe * 100) + "%";
  document.getElementById("valMoat").textContent = Math.round(nw.moat * 100) + "%";
  document.getElementById("valDefense").textContent = Math.round(nw.defense * 100) + "%";
  document.getElementById("valDiversify").textContent = Math.round(nw.diversify * 100) + "%";
  renderFundsView();
  regenerateCopy();
}

function renderSectorChips() {
  const wrap = document.getElementById("sectorChips");
  wrap.innerHTML = SECTORS.map(s => `
    <button class="chip ${state.sectorFilter === s.code ? "active" : ""}" onclick="setSector('${s.code}')">
      ${escHtml(s[state.lang] || s.en)}
    </button>
  `).join("");
}

function setSector(code) {
  state.sectorFilter = code;
  if (code !== "all") state.shelfBucket = "all";
  renderShelfMap();
  renderSectorChips();
  renderFundTable();
}

function getCurrentPlanFundsScored() {
  const funds = state.plansFunds[state.currentPlan] || [];
  return funds.map(f => ({ ...f, total_score: scoreFund(f) }))
    .sort((a, b) => b.total_score - a.total_score);
}

function getReturnStyleBadge(f) {
  const m = f.metrics || {};
  const yld = m.div_yield_12m ?? f.div_yield_12m ?? 0;
  const style = m.return_style || f.return_style || (yld >= 4.0 ? "income" : (yld >= 0.5 || f.is_dividend ? "balanced_div" : "growth"));
  if (style === "income" || yld >= 4.0) {
    return `<span class="tag income">💰 ${t("styleTagIncome")} ${yld > 0 ? yld.toFixed(1) + "%" : ""}</span>`;
  }
  if (style === "balanced_div" && (yld > 0 || f.is_dividend)) {
    return `<span class="tag div">⚖️ ${t("styleTagBalanced")}${yld > 0 ? " " + yld.toFixed(1) + "%" : ""}</span>`;
  }
  return `<span class="tag growth">📈 ${t("styleTagGrowth")}</span>`;
}

function getFundVerifiedMetric(f, key) {
  const m = f.metrics;
  if (!m || !m.verified_history) return null;
  const v = m[key];
  return typeof v === "number" && Number.isFinite(v) ? v : null;
}

function sortFundsByMode(list, mode) {
  const arr = [...list];
  if (mode === "ytd_desc" || mode === "ytd_asc") {
    const dir = mode === "ytd_desc" ? -1 : 1;
    return arr.sort((a, b) => {
      const va = getFundVerifiedMetric(a, "ret_ytd");
      const vb = getFundVerifiedMetric(b, "ret_ytd");
      if (va !== null && vb !== null) return (va - vb) * dir || b.total_score - a.total_score;
      if (va !== null) return -1;
      if (vb !== null) return 1;
      return b.total_score - a.total_score;
    });
  }
  if (mode === "ret1y_desc" || mode === "ret1y_asc") {
    const dir = mode === "ret1y_desc" ? -1 : 1;
    return arr.sort((a, b) => {
      const va = getFundVerifiedMetric(a, "ret_1y");
      const vb = getFundVerifiedMetric(b, "ret_1y");
      if (va !== null && vb !== null) return (va - vb) * dir || b.total_score - a.total_score;
      if (va !== null) return -1;
      if (vb !== null) return 1;
      return b.total_score - a.total_score;
    });
  }
  if (mode === "div_desc" || mode === "div_asc") {
    const dir = mode === "div_desc" ? -1 : 1;
    return arr.sort((a, b) => {
      const ya = (a.metrics?.div_yield_12m ?? a.div_yield_12m) || 0;
      const yb = (b.metrics?.div_yield_12m ?? b.div_yield_12m) || 0;
      return (ya - yb) * dir || b.total_score - a.total_score;
    });
  }
  if (mode === "score_asc") {
    return arr.sort((a, b) => a.total_score - b.total_score);
  }
  return arr.sort((a, b) => b.total_score - a.total_score);
}

function setTop6Sort(mode) {
  state.top6Sort = ["score", "ytd_desc", "div_desc"].includes(mode) ? mode : "score";
  document.getElementById("btnTop6Score")?.classList.toggle("active", state.top6Sort === "score");
  document.getElementById("btnTop6Ytd")?.classList.toggle("active", state.top6Sort === "ytd_desc");
  document.getElementById("btnTop6Div")?.classList.toggle("active", state.top6Sort === "div_desc");
  renderFundsView();
}

const VALID_FUND_SORTS = ["score_desc", "score_asc", "ytd_desc", "ytd_asc", "ret1y_desc", "ret1y_asc", "div_desc", "div_asc"];

function setFundSort(mode) {
  const normalized = mode === "score" ? "score_desc" : mode;
  state.fundSort = VALID_FUND_SORTS.includes(normalized) ? normalized : "score_desc";
  const sel = document.getElementById("fundSortSelect");
  if (sel && sel.value !== state.fundSort) sel.value = state.fundSort;
  syncFundSortHeaders();
  renderFundTable();
}

function toggleFundColSort(col) {
  const descKey = `${col}_desc`;
  const ascKey = `${col}_asc`;
  const next = state.fundSort === descKey ? ascKey : descKey;
  setFundSort(next);
}

function syncFundSortHeaders() {
  const mode = state.fundSort === "score" ? "score_desc" : state.fundSort;
  const cols = [
    { key: "ytd", th: "thSortYtd", mob: "mobSortYtd", arr: "mobSortYtdArr" },
    { key: "ret1y", th: "thSort1y", mob: "mobSort1y", arr: "mobSort1yArr" },
    { key: "div", th: "thSortDiv", mob: "mobSortDiv", arr: "mobSortDivArr" },
    { key: "score", th: "thSortScore", mob: "mobSortScore", arr: "mobSortScoreArr" }
  ];
  cols.forEach(c => {
    const isDesc = mode === `${c.key}_desc`;
    const isAsc = mode === `${c.key}_asc`;
    const isAct = isDesc || isAsc;
    const thEl = document.getElementById(c.th);
    if (thEl) {
      thEl.classList.toggle("sorted", isAct);
      thEl.classList.toggle("sorted-desc", isDesc);
      thEl.classList.toggle("sorted-asc", isAsc);
      thEl.setAttribute("aria-sort", isDesc ? "descending" : isAsc ? "ascending" : "none");
    }
    const mobBtn = document.getElementById(c.mob);
    if (mobBtn) mobBtn.classList.toggle("active", isAct);
    const arrEl = document.getElementById(c.arr);
    if (arrEl) arrEl.textContent = isDesc ? "↓" : isAsc ? "↑" : "⇅";
  });
}

function getTop6Funds() {
  let scored = getCurrentPlanFundsScored().filter(f => f.is_active && f.nav !== null);
  if (state.top6Sort === "ytd_desc") {
    scored = sortFundsByMode(scored, "ytd_desc");
  } else if (state.top6Sort === "div_desc") {
    scored = sortFundsByMode(scored, "div_desc");
  } else {
    // Prefer funds with mature >= 60 trading-day track records so brand-new 3-day launches don't skew Core Top 6
    const maturePool = scored.filter(f => !f.metrics?.is_frozen && (f.metrics?.points_count || 0) >= 60);
    if (maturePool.length >= 6) scored = maturePool;
    if (state.clientGoal === "income") {
      const incPool = scored.filter(f => ((f.metrics?.div_yield_12m ?? f.div_yield_12m ?? 0) >= 4.0) || f.is_dividend);
      if (incPool.length >= 6) scored = incPool;
    } else if (state.clientGoal === "shield") {
      const shieldPool = scored.filter(f => {
        const p = decodeFundProfile(f);
        return p.rNum <= 2 || f.sector_code === "cash" || f.sector_code === "bond" || f.sector_code === "multi";
      });
      if (shieldPool.length >= 6) scored = shieldPool;
    }
  }
  const diversify = state.top6Sort === "score" && (document.getElementById("chkDiversifyTop6")?.checked ?? true);
  if (!diversify) return scored.slice(0, 6);
  const picks = [];
  const secCount = {};
  for (const f of scored) {
    const sc = f.sector_code || "other";
    if ((secCount[sc] || 0) >= 2) continue;
    picks.push(f);
    secCount[sc] = (secCount[sc] || 0) + 1;
    if (picks.length >= 6) break;
  }
  return picks;
}

function setDivVizFilter(mode) {
  state.divVizFilter = mode;
  ["All", "Income", "Growth"].forEach(k => {
    const el = document.getElementById("btnStyle" + k);
    if (el) el.classList.toggle("active", k.toLowerCase() === mode);
  });
  renderDividendVisuals();
}

function renderDividendVisuals() {
  const decompBox = document.getElementById("decompChartBox");
  const scatterBox = document.getElementById("scatterSvgBox");
  const citeEl = document.getElementById("divSourceCitation");
  const pdfEl = document.getElementById("divOfficialPdfLink");
  if (!decompBox || !scatterBox) return;

  const allVerified = getCurrentPlanFundsScored().filter(
    f => f.is_active && f.metrics && f.metrics.verified_history && f.metrics.ret_1y !== null
  );

  const ds = state.dividendSummary || {};
  const asOf = ds.as_of || (allVerified.find(f => f.div_as_of)?.div_as_of) || "2026-10-31";
  const pdfUrl = ds.source_url || (allVerified.find(f => f.div_source_url)?.div_source_url) || "https://www.axa.com.hk/en/downloads/investment/polaris-investment-insurance-plan";
  if (pdfEl) pdfEl.href = pdfUrl;
  if (citeEl) {
    citeEl.textContent = pick({
      sc: `官方派息数据来源：AXA 香港《股息分派投资选择派息总览》（截至 ${asOf}）｜提示：正派息率并不代表正回报，股息可能从资本中拨付。`,
      tc: `官方派息數據來源：AXA 香港《股息分派投資選擇派息總覽》（截至 ${asOf}）｜提示：正派息率並不代表正回報，股息可能從資本中撥付。`,
      en: `Official Dividend Source: AXA HK Dividend Payout Summary (as of ${asOf}) | Note: Positive distribution yield does not imply positive return; dividends may be paid out of capital.`
    });
  }

  let items = allVerified;
  if (state.divVizFilter === "income") {
    items = allVerified.filter(f => (f.metrics.div_yield_12m ?? f.div_yield_12m ?? 0) >= 4.0);
  } else if (state.divVizFilter === "growth") {
    items = allVerified.filter(f => (f.metrics.div_yield_12m ?? f.div_yield_12m ?? 0) < 1.0);
  }

  if (!items.length) {
    decompBox.innerHTML = `<div class="muted" style="padding:20px; text-align:center; font-size:13px;">${t("noEnoughPts")}</div>`;
    scatterBox.innerHTML = `<div class="muted" style="height:280px; display:grid; place-items:center; font-size:13px;">${t("noEnoughPts")}</div>`;
    return;
  }

  // Pick up to 10 most illustrative funds (balanced between top dividend & top total return in 'all' mode)
  let shown = [...items];
  if (state.divVizFilter === "all" && shown.length > 10) {
    const topIncome = shown.filter(f => (f.metrics.div_yield_12m || 0) >= 4.0).sort((a, b) => (b.metrics.ret_1y || 0) - (a.metrics.ret_1y || 0)).slice(0, 5);
    const topGrowth = shown.filter(f => (f.metrics.div_yield_12m || 0) < 1.0).sort((a, b) => (b.metrics.ret_1y || 0) - (a.metrics.ret_1y || 0)).slice(0, 5);
    const seen = new Set([...topIncome, ...topGrowth].map(x => x.fund_id));
    shown = [...topIncome, ...topGrowth, ...shown.filter(x => !seen.has(x.fund_id))].slice(0, 10);
  } else {
    shown = shown.sort((a, b) => (b.metrics.ret_1y || 0) - (a.metrics.ret_1y || 0)).slice(0, 10);
  }

  // Compute shared horizontal scale across Price, Div, and Total
  const extremes = shown.flatMap(f => {
    const m = f.metrics;
    const pr = m.ret_1y_price ?? m.ret_1y ?? 0;
    const dv = m.ret_1y_div ?? 0;
    const tot = m.ret_1y ?? pr;
    return [pr, tot, pr + dv, dv, 0];
  });
  const minVal = Math.min(-12, ...extremes);
  const maxVal = Math.max(14, ...extremes);
  const range = Math.max(10, maxVal - minVal);
  const pctX = v => Math.max(0, Math.min(100, ((v - minVal) / range) * 100));
  const zeroPct = pctX(0);

  decompBox.innerHTML = shown.map(f => {
    const m = f.metrics;
    const pr = m.ret_1y_price ?? m.ret_1y ?? 0;
    const dv = m.ret_1y_div ?? 0;
    const tot = m.ret_1y ?? pr;
    const yld = m.div_yield_12m ?? f.div_yield_12m ?? 0;
    const nm = getFundPrimaryName(f);

    const pLeft = Math.min(zeroPct, pctX(pr));
    const pWidth = Math.max(0.8, Math.abs(pctX(pr) - zeroPct));
    const pCol = pr >= 0 ? "var(--chart-line-up)" : "var(--chart-line-down)";

    // Dividend bar starts from max(0, pr) when pr >= 0, or overlays upward from 0 so its positive cashflow contribution is unmistakably visible!
    const dStart = pr >= 0 ? pctX(pr) : zeroPct;
    const dEnd = pr >= 0 ? pctX(pr + dv) : pctX(dv);
    const dWidth = dv > 0 ? Math.max(1.2, Math.abs(dEnd - dStart)) : 0;
    const totX = pctX(tot);
    const styleMini = yld >= 4.0
      ? `<span style="color:var(--gold-text); font-weight:700;">💰 ${yld.toFixed(1)}%</span>`
      : `<span style="color:var(--sky-text);">📈 ${t("styleTagGrowth")}</span>`;

    return `
      <div class="decomp-row" onclick="openFundModal('${f.fund_id}')" title="${escHtml(nm)}">
        <div style="min-width:0;">
          <div class="decomp-name">${escHtml(nm)}</div>
          <div class="decomp-meta mono"><span>${escHtml(f.fund_id)}</span><span>·</span>${styleMini}</div>
        </div>
        <div class="decomp-track">
          <div class="decomp-zero" style="left:${zeroPct.toFixed(1)}%;"></div>
          <div class="decomp-bar" style="left:${pLeft.toFixed(1)}%; width:${pWidth.toFixed(1)}%; background:${pCol}; opacity:0.88;"></div>
          ${dv > 0 ? `<div class="decomp-bar" style="left:${dStart.toFixed(1)}%; width:${dWidth.toFixed(1)}%; background:linear-gradient(90deg,#f59e0b,#fbbf24); top:4px; height:8px; z-index:2;"></div>` : ""}
          <div class="decomp-total-dot" style="left:${totX.toFixed(1)}%; background:${tot >= 0 ? "var(--up)" : "var(--down)"};"></div>
        </div>
        <div class="decomp-vals mono">
          <div style="font-weight:800; color:${tot >= 0 ? "var(--up)" : "var(--down)"};">${fmtPct(tot)}</div>
          <div class="muted" style="font-size:10px;">${pick({ sc: "价", tc: "價", en: "P" })}${fmtPct(pr)} ${dv > 0 ? `<span style="color:var(--gold-text);">+${dv.toFixed(1)}%</span>` : ""}</div>
        </div>
      </div>
    `;
  }).join("");

  // Right panel: Interactive SVG Scatter Plot (X = Ann. Vol %, Y = 1Y Total Return %)
  const pts = items.filter(f => f.metrics.ann_vol !== null && f.metrics.ret_1y !== null);
  const W = 520, H = 282, padL = 46, padR = 18, padT = 18, padB = 34;
  const maxVol = Math.max(20, ...pts.map(f => f.metrics.ann_vol)) * 1.08;
  const minR = Math.min(-10, ...pts.map(f => f.metrics.ret_1y)) - 3;
  const maxR = Math.max(12, ...pts.map(f => f.metrics.ret_1y)) + 3;
  const xAt = v => padL + (v / maxVol) * (W - padL - padR);
  const yAt = r => padT + (1 - (r - minR) / Math.max(1, maxR - minR)) * (H - padT - padB);
  const zeroY = yAt(0);

  const gridY = [minR, 0, maxR].map(r => {
    const y = yAt(r);
    return `
      <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="${r === 0 ? "var(--chart-zero)" : "var(--chart-grid)"}" ${r === 0 ? "" : 'stroke-dasharray="4 4"'}/>
      <text x="${padL - 7}" y="${y + 4}" text-anchor="end" fill="var(--chart-text)" font-size="10.5" font-family="monospace">${r > 0 ? "+" : ""}${Math.round(r)}%</text>
    `;
  }).join("");

  const gridX = [0, 0.33, 0.66, 1].map(k => {
    const v = maxVol * k;
    const x = xAt(v);
    return `
      <line x1="${x}" y1="${padT}" x2="${x}" y2="${H - padB}" stroke="var(--chart-grid-soft)" stroke-dasharray="3 3"/>
      <text x="${x}" y="${H - 14}" text-anchor="middle" fill="var(--chart-text)" font-size="10.5" font-family="monospace">${Math.round(v)}%</text>
    `;
  }).join("");

  const xLabel = pick({ sc: "年化波动率 (风险 →)", tc: "年化波動率 (風險 →)", en: "Ann. Volatility (Risk →)" });
  const circles = pts.map((f, idx) => {
    const m = f.metrics;
    const cx = xAt(m.ann_vol).toFixed(1);
    const cy = yAt(m.ret_1y).toFixed(1);
    const yld = m.div_yield_12m ?? f.div_yield_12m ?? 0;
    const isInc = yld >= 4.0;
    const r = isInc ? Math.min(11, 6 + yld * 0.42).toFixed(1) : "6";
    const fill = isInc ? "#d97706" : (state.theme === "light" ? "#0284c7" : "#38bdf8");
    const ring = isInc ? `<circle cx="${cx}" cy="${cy}" r="${(Number(r) + 3.5).toFixed(1)}" fill="none" stroke="#f59e0b" stroke-opacity="0.55" stroke-width="1.5"/>` : "";
    return `
      <g class="sc-pt" data-idx="${idx}" style="cursor:pointer;" onclick="openFundModal('${f.fund_id}')">
        ${ring}
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" fill-opacity="0.9" stroke="#fff" stroke-width="1.4"/>
      </g>
    `;
  }).join("");

  scatterBox.innerHTML = `
    <svg id="divScatterSvg" viewBox="0 0 ${W} ${H}" style="width:100%; height:290px; display:block;">
      ${gridY}
      ${gridX}
      <text x="${(padL + W - padR) / 2}" y="${H - 2}" text-anchor="middle" fill="var(--chart-axis-cap)" font-size="10">${escHtml(xLabel)}</text>
      ${circles}
    </svg>
  `;

  const hoverEl = document.getElementById("scatterHoverInfo");
  const defaultPt = pts[0];
  const fmtHover = f => {
    const m = f.metrics;
    const yld = m.div_yield_12m ?? f.div_yield_12m ?? 0;
    return `${f.fund_id} · ${t("msTotal1y")} ${fmtPct(m.ret_1y)} | ${t("msPrice1y")} ${fmtPct(m.ret_1y_price ?? m.ret_1y)} | ${t("msDivYield")} ${yld.toFixed(1)}% | Vol ${m.ann_vol}%`;
  };
  if (hoverEl && defaultPt) hoverEl.textContent = fmtHover(defaultPt);
  scatterBox.querySelectorAll(".sc-pt").forEach(g => {
    g.addEventListener("mouseenter", () => {
      const f = pts[Number(g.dataset.idx)];
      if (f && hoverEl) hoverEl.textContent = fmtHover(f);
    });
  });
}

function renderFundsView() {
  const planObj = state.plans.find(p => p.plan_id === state.currentPlan);
  const planLabel = planObj ? getPlanName(planObj) : state.currentPlan;
  const goalLabels = {
    income: pick({ sc: "稳健收息", tc: "穩健收息", en: "Steady Income" }),
    balanced: pick({ sc: "攻守平衡", tc: "攻守平衡", en: "Core Balanced" }),
    growth: pick({ sc: "趋势成长", tc: "趨勢成長", en: "High Growth" }),
    shield: pick({ sc: "避险停泊", tc: "避險停泊", en: "Safe Harbor" })
  };
  const sortTitleSuffix = state.top6Sort === "ytd_desc"
    ? pick({ sc: "🔥 今年涨幅榜 Top 6（由高到低）", tc: "🔥 今年升幅榜 Top 6（由高到低）", en: "🔥 Top 6 YTD Leaders (High → Low)" })
    : state.top6Sort === "div_desc"
    ? pick({ sc: "💰 年化派息榜 Top 6（由高到低）", tc: "💰 年化派息榜 Top 6（由高到低）", en: "💰 Top 6 Dividend Yields (High → Low)" })
    : pick({
      sc: `「${goalLabels[state.clientGoal] || ""}」Top 6 核心精选`,
      tc: `「${goalLabels[state.clientGoal] || ""}」Top 6 核心精選`,
      en: `${goalLabels[state.clientGoal] || ""} Top 6 Picks`
    });
  document.getElementById("top6Title").textContent = `${planLabel} (${state.currentPlan}) · ${sortTitleSuffix}`;
  const top6SubEl = document.getElementById("top6SubText");
  if (top6SubEl) {
    top6SubEl.textContent = state.top6Sort === "ytd_desc"
      ? pick({
        sc: "直接按今年以来（YTD 含息总回报）由高到低直排，直观呈现今年表现最强的已真算基金（点击「03 · 全量基金库」可查看完整 YTD 排行榜）",
        tc: "直接按今年以來（YTD 含息總回報）由高到低直排，直觀呈現今年表現最強的已真算基金（點擊「03 · 全量基金庫」可查看完整 YTD 排行榜）",
        en: "Ranked strictly by Year-to-Date (YTD) Total Return from highest to lowest across verified funds (open 03 · Full Fund Library for the full YTD ranking)"
      })
      : state.top6Sort === "div_desc"
      ? pick({
        sc: "按 AXA 官方 12 个月年化派息率由高到低直排，快速锁定高息现金流主力基金",
        tc: "按 AXA 官方 12 個月年化派息率由高到低直排，快速鎖定高息現金流主力基金",
        en: "Ranked strictly by AXA official 12M annualized dividend yield from highest to lowest"
      })
      : t("top6Sub");
  }
  document.getElementById("explorerTitle").textContent = pick({
    sc: `第二步：${planLabel} · 按 5 大资产篮子逛全量基金库`,
    tc: `第二步：${planLabel} · 按 5 大資產籃子逛全量基金庫`,
    en: `Step 2: ${planLabel} · Browse All Funds by 5 Plain-English Baskets`
  });

  renderGoalRecipeBar();
  renderShelfMap();

  const top6 = getTop6Funds();
  const grid = document.getElementById("top6Grid");
  const qMap = I18N[state.lang].quadMap;

  grid.innerHTML = top6.map((f, idx) => {
    const m = f.metrics;
    const verified = m && m.verified_history;
    const secLabel = getSectorName(f);
    const quadLabel = verified && m.quadrant ? qMap[m.quadrant] : t("lightScreen");
    const docUrl = getDocUrl(f);
    const prof = decodeFundProfile(f);
    const isCmp = state.compareList.includes(f.fund_id);
    const r1yVal = (m && typeof m.ret_1y === "number" && Number.isFinite(m.ret_1y)) ? m.ret_1y : 0;
    const r1yTot = fmtPct(r1yVal);
    const r1yLbl = m?.is_short_history
      ? pick({ sc: `成立 ${m.points_count}日`, tc: `成立 ${m.points_count}日`, en: `Since Launch (${m.points_count}d)` })
      : (m?.is_frozen ? pick({ sc: "暂停估值", tc: "暫停估值", en: "Suspended" }) : t("msTotal1y"));
    const hasYtd = m && typeof m.ret_ytd === "number" && Number.isFinite(m.ret_ytd);
    const rYtdVal = hasYtd ? m.ret_ytd : 0;
    const rYtdStr = fmtPct(rYtdVal);
    const rYtdCls = rYtdVal > 0 ? "text-up" : (rYtdVal < 0 ? "text-down" : "muted");
    const divYldVal = (m && m.div_yield_12m !== undefined ? m.div_yield_12m : f.div_yield_12m) || 0;
    const divYldStr = divYldVal > 0 ? `${divYldVal.toFixed(1)}%` : "0%";
    const vol = m && typeof m.ann_vol === "number" ? `${m.ann_vol}%` : "0%";
    const mdd = m && typeof m.max_dd === "number" ? `${m.max_dd}%` : "0%";
    const r1yCls = r1yVal > 0 ? "text-up" : (r1yVal < 0 ? "text-down" : "muted");
    const primaryNm = getFundPrimaryName(f);
    const subNm = state.lang === "en" ? getManagerName(f) : f.name_en;
    const isYtdMode = state.top6Sort === "ytd_desc";
    const isDivMode = state.top6Sort === "div_desc";
    const ringVal = isYtdMode && hasYtd ? rYtdStr : (isDivMode && divYldVal > 0 ? divYldStr : f.total_score);
    const ringCap = isYtdMode && hasYtd ? t("msYtd") : (isDivMode && divYldVal > 0 ? t("msDivYield") : t("scoreCap"));
    const ringCls = isYtdMode && hasYtd ? rYtdCls : "";
    const ringStyle = isDivMode && divYldVal > 0 ? ' style="color:var(--gold-text);"' : "";
    const firstStatHtml = isYtdMode
      ? `<div><div class="ms-k" style="color:var(--blue-text); font-weight:700;">${t("msYtd")}</div><div class="ms-v mono ${rYtdCls}">${rYtdStr}</div></div>
         <div><div class="ms-k">${r1yLbl}</div><div class="ms-v mono ${r1yCls}">${r1yTot}</div></div>`
      : `<div><div class="ms-k">${r1yLbl}</div><div class="ms-v mono ${r1yCls}">${r1yTot}</div></div>
         <div><div class="ms-k">${t("msYtd")}</div><div class="ms-v mono ${rYtdCls}">${rYtdStr}</div></div>`;

    const thirdStatHtml = (isDivMode || divYldVal >= 4)
      ? `<div><div class="ms-k">${t("msDivYield")}</div><div class="ms-v mono" style="color:var(--gold-text);">${divYldStr}</div></div>`
      : `<div><div class="ms-k">${t("msMdd")}</div><div class="ms-v mono text-down">${mdd}</div></div>`;

    return `
      <div class="pick-card">
        <div>
          <div class="pick-top">
            <span class="rank-badge code-mono">TOP ${idx + 1} · ${escHtml(f.fund_id)}</span>
            <div class="score-ring">
              <div class="score-num mono ${ringCls}"${ringStyle}>${ringVal}</div>
              <div class="score-cap">${ringCap}</div>
            </div>
          </div>
          <div class="pick-name">${escHtml(primaryNm)}</div>
          <div class="pick-en">${escHtml(getManagerName(f))} · ${escHtml(f.ccy)}</div>
          <div class="tag-row">
            <span class="risk-pill ${prof.riskMap.cls}">${escHtml(prof.riskMap[state.lang] || prof.riskMap.sc)}</span>
            ${getReturnStyleBadge(f)}
          </div>
          <div class="pick-oneliner">${escHtml(prof.oneLiner)}</div>
        </div>

        <div class="mini-stats cols-3">
          ${firstStatHtml}
          ${thirdStatHtml}
        </div>

        <div class="pick-actions">
          <button class="btn sm primary" onclick="openFundModal('${f.fund_id}')">${t("btnDeepChart")}</button>
          <button class="btn sm btn-cmp ${isCmp ? "selected" : ""}" style="flex:0 0 auto;" onclick="toggleCompareFund('${f.fund_id}')">${isCmp ? "✓ " + t("btnAddedCompare") : "+ " + t("btnAddCompare")}</button>
          ${getAxaPageUrl(f) ? `<a class="btn sm" style="flex:0 0 auto;" href="${getAxaPageUrl(f)}" target="_blank" rel="noopener noreferrer" title="${escHtml(t("btnAxaOfficialPage"))}">${t("btnFactsheetShort")} ↗</a>` : ""}
        </div>
      </div>
    `;
  }).join("");

  renderDividendVisuals();
  renderPolicySynergy();
  renderFundTable();
  renderCompareDock();
  renderMarketAxaBridge();
}

function setFundsSubView(viewId) {
  const next = ["picks", "synergy", "explorer"].includes(viewId) ? viewId : "picks";
  state.fundsSubView = next;
  ["picks", "synergy", "explorer"].forEach(v => {
    document.getElementById(`fundsView-${v}`)?.classList.toggle("active", v === next);
    const btnId = v === "picks" ? "subTabPicks" : v === "synergy" ? "subTabSynergy" : "subTabExplorer";
    document.getElementById(btnId)?.classList.toggle("active", v === next);
  });
  if (next === "synergy") {
    renderPolicySynergy();
    renderDividendVisuals();
  } else if (next === "explorer") {
    renderShelfMap();
    renderFundTable();
  }
  const subnav = document.getElementById("fundsSubnav");
  if (subnav) {
    const top = Math.max(0, subnav.getBoundingClientRect().top + window.scrollY - 76);
    window.scrollTo({ top, behavior: "smooth" });
  }
}

function scrollToFundsSection(sectionId) {
  if (sectionId === "secGoalTop6") { setFundsSubView("picks"); return; }
  if (sectionId === "secPolicySynergy" || sectionId === "divVisualCard") { setFundsSubView("synergy"); return; }
  if (sectionId === "secFundExplorer") { setFundsSubView("explorer"); return; }
  const el = document.getElementById(sectionId);
  if (!el) return;
  const offset = window.innerWidth <= 768 ? 112 : 124;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
}

function renderMarketAxaBridge() {
  const grid = document.getElementById("marketBridgeGrid");
  if (!grid) return;
  const top3 = getTop6Funds().slice(0, 3);
  const planObj = state.plans.find(p => p.plan_id === state.currentPlan);
  const titleEl = document.getElementById("bridgeTitle");
  if (titleEl && planObj) {
    titleEl.textContent = pick({
      sc: `今日精选直达 · ${getPlanName(planObj)} Top 3 核心预览`,
      tc: `今日精選直達 · ${getPlanName(planObj)} Top 3 核心預覽`,
      en: `Market to Allocation · ${getPlanName(planObj)} Top 3 Picks`
    });
  }
  grid.innerHTML = top3.map((f, idx) => {
    const m = f.metrics || {};
    const verified = !!m.verified_history;
    const prof = decodeFundProfile(f);
    const yld = (m.div_yield_12m ?? f.div_yield_12m) || 0;
    const r1y = verified ? fmtPct(m.ret_1y) : "--";
    const rCls = verified && m.ret_1y >= 0 ? "text-up" : "text-down";
    return `
      <div class="bridge-pick" onclick="openFundModal('${f.fund_id}')">
        <div class="bridge-pick-top">
          <span class="mono" style="font-weight:700; color:var(--blue-text);">TOP ${idx + 1} · ${escHtml(f.fund_id)}</span>
          <span class="risk-pill ${prof.riskMap.cls}">${escHtml(prof.riskMap[state.lang] || prof.riskMap.sc)}</span>
        </div>
        <div class="bridge-pick-name" title="${escHtml(getFundPrimaryName(f))}">${escHtml(getFundPrimaryName(f))}</div>
        <div class="muted" style="font-size:11.5px; line-height:1.4;">${escHtml(prof.oneLiner)}</div>
        <div class="bridge-pick-metrics">
          <span>${t("msTotal1y")} <strong class="mono ${rCls}">${r1y}</strong></span>
          <span>${yld > 0 ? `<strong class="mono" style="color:var(--gold-text);">${t("msDivYield")} ${yld.toFixed(1)}%</strong>` : `<span class="muted">${escHtml(prof.roleBadge)}</span>`}</span>
          <span class="mono" style="font-weight:800; color:var(--green-text);">${f.total_score}</span>
        </div>
      </div>
    `;
  }).join("");
}

function renderFundTable() {
  const q = (document.getElementById("searchInput").value || "").trim().toLowerCase();
  const activeOnly = document.getElementById("chkActiveOnly").checked;
  const highDivOnly = document.getElementById("chkHighDivOnly")?.checked ?? false;
  const divOnly = document.getElementById("chkDivOnly").checked;
  const verifiedOnly = document.getElementById("chkVerifiedOnly").checked;

  const all = getCurrentPlanFundsScored();
  const activeBucketObj = state.shelfBucket !== "all" ? SHELF_BUCKETS.find(b => b.id === state.shelfBucket) : null;
  const filteredRaw = all.filter(f => {
    if (activeOnly && !f.is_active) return false;
    if (highDivOnly && ((f.metrics?.div_yield_12m ?? f.div_yield_12m ?? 0) < 4.0)) return false;
    if (divOnly && !f.is_dividend) return false;
    if (verifiedOnly && !(f.metrics && f.metrics.verified_history)) return false;
    if (activeBucketObj && !activeBucketObj.sectors.includes(f.sector_code)) return false;
    if (state.sectorFilter !== "all" && f.sector_code !== state.sectorFilter) return false;
    if (q) {
      const hay = `${f.fund_id} ${f.name_en} ${f.name_tc} ${f.manager} ${f.manager_en || ""} ${f.manager_tc || ""} ${f.ccy} ${f.sector_sc} ${f.sector_tc} ${f.sector_en || ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  const filtered = sortFundsByMode(filteredRaw, state.fundSort);
  const sortSel = document.getElementById("fundSortSelect");
  if (sortSel && sortSel.value !== state.fundSort) sortSel.value = state.fundSort;
  syncFundSortHeaders();
  updateMobFilterBadge();

  const activeCnt = all.filter(x => x.is_active).length;
  const cntBadge = document.getElementById("subTabExplorerCnt");
  if (cntBadge) cntBadge.textContent = `(${activeCnt})`;
  const verifiedCnt = all.filter(f => f.metrics && f.metrics.verified_history).length;
  const filteredVerifiedCnt = filtered.filter(f => f.metrics && f.metrics.verified_history).length;
  const divMatchedCnt = all.filter(f => (f.div_yield_12m || 0) > 0).length;
  const bucketTag = activeBucketObj ? ` · ${activeBucketObj.icon} ${activeBucketObj[state.lang] || activeBucketObj.sc}` : "";
  const isYtdSort = state.fundSort === "ytd_desc" || state.fundSort === "ytd_asc";
  const is1ySort = state.fundSort === "ret1y_desc" || state.fundSort === "ret1y_asc";
  const isDivSort = state.fundSort === "div_desc" || state.fundSort === "div_asc";
  const isScoreSort = state.fundSort === "score_desc" || state.fundSort === "score_asc";
  const dirLabel = state.fundSort.endsWith("_asc")
    ? pick({ sc: "由低到高", tc: "由低到高", en: "Low → High" })
    : pick({ sc: "由高到低", tc: "由高到低", en: "High → Low" });
  const allVerified = filtered.length > 0 && filteredVerifiedCnt === filtered.length;
  const sortNote = isYtdSort
    ? (allVerified
      ? pick({
        sc: ` · 已按今年 YTD ${dirLabel}排序（全量 ${filteredVerifiedCnt} 只均已真实核算）`,
        tc: ` · 已按今年 YTD ${dirLabel}排序（全量 ${filteredVerifiedCnt} 隻均已真實核算）`,
        en: ` · Sorted by YTD ${dirLabel} (all ${filteredVerifiedCnt} verified)`
      })
      : pick({
        sc: ` · 已按今年 YTD ${dirLabel}排序（${filteredVerifiedCnt}/${filtered.length} 只已真实核算）`,
        tc: ` · 已按今年 YTD ${dirLabel}排序（${filteredVerifiedCnt}/${filtered.length} 隻已真實核算）`,
        en: ` · Sorted by YTD ${dirLabel} (${filteredVerifiedCnt}/${filtered.length} verified)`
      }))
    : is1ySort
    ? (allVerified
      ? pick({
        sc: ` · 已按含息 1Y ${dirLabel}排序（全量 ${filteredVerifiedCnt} 只均已真实核算）`,
        tc: ` · 已按含息 1Y ${dirLabel}排序（全量 ${filteredVerifiedCnt} 隻均已真實核算）`,
        en: ` · Sorted by 1Y Total ${dirLabel} (all ${filteredVerifiedCnt} verified)`
      })
      : pick({
        sc: ` · 已按含息 1Y ${dirLabel}排序（${filteredVerifiedCnt}/${filtered.length} 只已真实核算）`,
        tc: ` · 已按含息 1Y ${dirLabel}排序（${filteredVerifiedCnt}/${filtered.length} 隻已真實核算）`,
        en: ` · Sorted by 1Y Total ${dirLabel} (${filteredVerifiedCnt}/${filtered.length} verified)`
      }))
    : isDivSort
    ? pick({
      sc: ` · 已按年化派息率 ${dirLabel}排序`,
      tc: ` · 已按年化派息率 ${dirLabel}排序`,
      en: ` · Sorted by Div Yield ${dirLabel}`
    })
    : state.fundSort === "score_asc"
    ? pick({ sc: " · 已按五维总分由低到高排序", tc: " · 已按五維總分由低到高排序", en: " · Sorted by 5D Score Low → High" })
    : "";
  document.getElementById("explorerMeta").textContent = pick({
    sc: `共 ${all.length} 只基金（在售 ${activeCnt} 只 · 已真算含息历史 ${verifiedCnt} 只 · 含官方派息记录 ${divMatchedCnt} 只）${bucketTag} · 当前显示 ${filtered.length} 只${sortNote}`,
    tc: `共 ${all.length} 隻基金（在售 ${activeCnt} 隻 · 已真算含息歷史 ${verifiedCnt} 隻 · 含官方派息記錄 ${divMatchedCnt} 隻）${bucketTag} · 當前顯示 ${filtered.length} 隻${sortNote}`,
    en: `${all.length} total funds (${activeCnt} active · ${verifiedCnt} verified Total Return · ${divMatchedCnt} official dividend feeds)${bucketTag} · Showing ${filtered.length}${sortNote}`
  });

  const showRankBadge = state.fundSort === "ytd_desc" || state.fundSort === "ret1y_desc" || state.fundSort === "div_desc";
  const tbody = document.getElementById("fundTableBody");
  tbody.innerHTML = filtered.slice(0, 220).map((f, idx) => {
    const m = f.metrics;
    const verified = m && m.verified_history;
    const hasYtd = verified && typeof m.ret_ytd === "number" && Number.isFinite(m.ret_ytd);
    const prof = decodeFundProfile(f);
    const isCmp = state.compareList.includes(f.fund_id);
    const primaryNm = getFundPrimaryName(f);
    const subLine = state.lang === "en" ? getManagerName(f) : `${f.name_en} · ${getManagerName(f)}`;
    const yld = (m && m.div_yield_12m !== undefined ? m.div_yield_12m : f.div_yield_12m) || 0;

    const ytdVal = (m && typeof m.ret_ytd === "number" && Number.isFinite(m.ret_ytd)) ? m.ret_ytd : 0;
    const ytdCls = ytdVal > 0 ? "text-up" : (ytdVal < 0 ? "text-down" : "muted");
    const ytdSub = m?.is_frozen
      ? `<div class="muted" style="font-size:10.5px;">${pick({ sc: "暂停估值", tc: "暫停估值", en: "Suspended" })}</div>`
      : (typeof m?.ret_ytd_price === "number" && Math.abs(m.ret_ytd_price - ytdVal) >= 0.2 ? `<div class="muted mono" style="font-size:10.5px;">${pick({ sc: "净值", tc: "淨值", en: "Px" })} ${fmtPct(m.ret_ytd_price)}</div>` : "");
    const ytdCell = `<span class="mono ${ytdCls}" style="font-weight:${isYtdSort ? 800 : 700}; font-size:${isYtdSort ? "13.5px" : "13px"};">${fmtPct(ytdVal)}</span>${ytdSub}`;

    const r1yVal = (m && typeof m.ret_1y === "number" && Number.isFinite(m.ret_1y)) ? m.ret_1y : 0;
    const r1yCls = r1yVal > 0 ? "text-up" : (r1yVal < 0 ? "text-down" : "muted");
    const r1ySub = m?.is_frozen
      ? `<div class="muted" style="font-size:10.5px;">${pick({ sc: "暂无变动", tc: "暫無變動", en: "Unchanged" })}</div>`
      : (m?.is_short_history
        ? `<div class="muted" style="font-size:10.5px;">${pick({ sc: `新发 ${m.points_count}日`, tc: `新發 ${m.points_count}日`, en: `New ${m.points_count}d` })}</div>`
        : `<div class="muted mono" style="font-size:10.5px;">Vol ${m?.ann_vol ?? 0}%</div>`);
    const ret1yCell = `<span class="mono ${r1yCls}" style="font-weight:${is1ySort ? 800 : 700}; font-size:${is1ySort ? "13.5px" : "13px"};">${fmtPct(r1yVal)}</span>${r1ySub}`;

    const divCell = yld > 0
      ? `<span class="mono" style="color:var(--gold-text); font-weight:${isDivSort ? 800 : 700}; font-size:${isDivSort ? "13.5px" : "13px"};">${yld.toFixed(1)}%</span>
         <div class="muted" style="font-size:10.5px;">12M ${t("divShort")}</div>`
      : (f.is_dividend
        ? `<span class="muted" style="font-size:11.5px;">${t("divTag")}</span>`
        : `<span class="muted mono" style="font-size:12px;">0%</span>`);

    const rankPrefix = showRankBadge && (state.fundSort === "div_desc" ? yld > 0 : verified)
      ? `<span class="mono" style="display:inline-block; margin-right:5px; padding:1px 5px; border-radius:5px; font-size:10.5px; background:rgba(37,99,235,0.14); color:var(--blue-text);">#${idx + 1}</span>`
      : "";

    return `
      <tr>
        <td class="mono" style="font-weight:700; color:var(--blue-text);">
          ${rankPrefix}${escHtml(f.fund_id)}
          <div style="font-size:10.5px; color:${f.is_active ? "var(--green-text)" : "var(--text-3)"};">${f.is_active ? t("statusActive") : t("statusClosed")}</div>
        </td>
        <td>
          <div style="font-weight:600; color:var(--text-1);">${escHtml(primaryNm)}</div>
          <div class="muted" style="font-size:11.5px;">${escHtml(subLine)}</div>
          <div class="tbl-oneliner">${escHtml(prof.oneLiner)}</div>
        </td>
        <td>
          <div style="display:flex; flex-wrap:wrap; gap:4px;">
            <span class="risk-pill ${prof.riskMap.cls}">${escHtml(prof.riskMap[state.lang] || prof.riskMap.sc)}</span>
            <span class="tag">${escHtml(prof.roleBadge)}</span>
            ${getReturnStyleBadge(f)}
          </div>
        </td>
        <td class="td-num">
          <div class="mono" style="font-weight:700;">${escHtml(f.ccy)} ${f.nav !== null ? fmtNum(f.nav, 4) : "--"}</div>
          <div class="muted mono" style="font-size:11px;">${f.valuation_date || "--"}</div>
        </td>
        <td class="td-num ${isYtdSort ? "col-sorted" : ""}">${ytdCell}</td>
        <td class="td-num ${is1ySort ? "col-sorted" : ""}">${ret1yCell}</td>
        <td class="td-num ${isDivSort ? "col-sorted" : ""}">${divCell}</td>
        <td class="td-num ${isScoreSort ? "col-sorted" : ""}">
          <span class="mono" style="font-size:15px; font-weight:800; color:${verified ? "var(--green-text)" : "var(--text-1)"};">${f.total_score}</span>
        </td>
        <td class="td-num" style="white-space:nowrap;">
          <button class="btn sm primary" onclick="openFundModal('${f.fund_id}')">${t("btnDeepShort")}</button>
          <button class="btn sm btn-cmp ${isCmp ? "selected" : ""}" style="margin-left:4px;" onclick="toggleCompareFund('${f.fund_id}')">${isCmp ? "✓" : "+"} ⚖️</button>
          ${getAxaPageUrl(f) ? `<a class="btn sm" style="margin-left:4px;" href="${getAxaPageUrl(f)}" target="_blank" rel="noopener noreferrer" title="${escHtml(t("btnAxaOfficialPage"))}">${t("btnFactsheetShort")}</a>` : ""}
        </td>
      </tr>
    `;
  }).join("");

  // Render zero-horizontal-scroll Native Mobile Fund Card Stream (<= 768px)
  const mobList = document.getElementById("fundMobileList");
  if (mobList) {
    mobList.innerHTML = filtered.slice(0, 220).map((f, idx) => {
      const m = f.metrics || {};
      const verified = !!m.verified_history;
      const hasYtd = verified && typeof m.ret_ytd === "number" && Number.isFinite(m.ret_ytd);
      const prof = decodeFundProfile(f);
      const isCmp = state.compareList.includes(f.fund_id);
      const primaryNm = getFundPrimaryName(f);
      const yld = (m.div_yield_12m !== undefined ? m.div_yield_12m : f.div_yield_12m) || 0;
      const ytdVal = (typeof m.ret_ytd === "number" && Number.isFinite(m.ret_ytd)) ? m.ret_ytd : 0;
      const r1yVal = (typeof m.ret_1y === "number" && Number.isFinite(m.ret_1y)) ? m.ret_1y : 0;
      const ytdHtml = `<span class="${ytdVal > 0 ? "text-up" : (ytdVal < 0 ? "text-down" : "muted")}">${fmtPct(ytdVal)}</span>`;
      const r1yHtml = `<span class="${r1yVal > 0 ? "text-up" : (r1yVal < 0 ? "text-down" : "muted")}">${fmtPct(r1yVal)}</span>`;
      const r1yMobLbl = m.is_short_history
        ? pick({ sc: `成立 ${m.points_count}日`, tc: `成立 ${m.points_count}日`, en: `New ${m.points_count}d` })
        : (m.is_frozen ? pick({ sc: "暂停估值", tc: "暫停估值", en: "Suspended" }) : t("msTotal1y"));
      const yldHtml = yld > 0
        ? `<span style="color:var(--gold-text);">${yld.toFixed(1)}%</span>`
        : `<span class="muted">0%</span>`;
      const axaUrl = getAxaPageUrl(f);
      const mobRankTag = showRankBadge && (state.fundSort === "div_desc" ? yld > 0 : verified)
        ? `<span class="mono" style="font-size:11px; font-weight:800; padding:1px 6px; border-radius:5px; background:rgba(37,99,235,0.14); color:var(--blue-text);">#${idx + 1}</span>`
        : "";
      const mobMetricsHtml = isYtdSort
        ? `<div><div class="f-mob-m-lbl" style="color:var(--blue-text); font-weight:700;">${t("msYtd")}</div><div class="f-mob-m-val mono">${ytdHtml}</div></div>
           <div><div class="f-mob-m-lbl">${r1yMobLbl}</div><div class="f-mob-m-val mono">${r1yHtml}</div></div>
           <div><div class="f-mob-m-lbl">${t("msDivYield")}</div><div class="f-mob-m-val mono">${yldHtml}</div></div>`
        : `<div><div class="f-mob-m-lbl">${r1yMobLbl}</div><div class="f-mob-m-val mono">${r1yHtml}</div></div>
           <div><div class="f-mob-m-lbl">${t("msYtd")}</div><div class="f-mob-m-val mono">${ytdHtml}</div></div>
           <div><div class="f-mob-m-lbl">${t("msDivYield")}</div><div class="f-mob-m-val mono">${yldHtml}</div></div>`;
      return `
        <div class="f-mob-card">
          <div class="f-mob-head">
            <div class="f-mob-tags">
              ${mobRankTag}
              <span class="mono" style="font-size:12px; font-weight:700; color:var(--blue-text);">${escHtml(f.fund_id)}</span>
              <span class="risk-pill ${prof.riskMap.cls}">${escHtml(prof.riskMap[state.lang] || prof.riskMap.sc)}</span>
              ${getReturnStyleBadge(f)}
            </div>
            <span class="f-mob-score mono">${f.total_score}</span>
          </div>
          <div>
            <div class="f-mob-name">${escHtml(primaryNm)}</div>
            <div class="f-mob-sub">${escHtml(getManagerName(f))} · NAV ${escHtml(f.ccy)} ${f.nav !== null ? fmtNum(f.nav, 2) : "--"} · ${escHtml(prof.oneLiner)}</div>
          </div>
          <div class="f-mob-metrics">
            ${mobMetricsHtml}
          </div>
          <div class="f-mob-actions">
            <button type="button" class="btn sm primary" onclick="openFundModal('${f.fund_id}')">${t("btnDeepShort")}</button>
            <button type="button" class="btn sm btn-cmp f-mob-sq ${isCmp ? "selected" : ""}" onclick="toggleCompareFund('${f.fund_id}')">${isCmp ? "✓ " + t("btnAddedCompare") : "+ " + t("btnAddCompare")}</button>
            ${axaUrl ? `<a class="btn sm f-mob-sq" href="${axaUrl}" target="_blank" rel="noopener noreferrer">${t("btnFactsheetShort")}</a>` : ""}
          </div>
        </div>
      `;
    }).join("");
  }
}

/* ---------------- MODAL: DEEP QUANT + YAHOO FINANCE BENCHMARK OVERLAY ---------------- */
async function openFundModal(fundId) {
  const funds = state.plansFunds[state.currentPlan] || [];
  const fund = funds.find(x => x.fund_id === fundId);
  if (!fund) return;
  state.modalFund = fund;
  const hasDiv = (fund.div_payouts_12m || 0) > 0 || (fund.metrics && (fund.metrics.div_payouts_12m || 0) > 0);
  // For dividend funds, default to "" so clients immediately see the dramatic Gold Total Return vs Blue Price-Only dual-curve!
  const defaultBenchBySector = {
    tech: "^NDX", us_eq: "^GSPC", global_eq: "URTH", apac_em: "^HSI",
    europe: "^STOXX50E", real_assets: "GC=F", bond: "", multi: "^GSPC", cash: ""
  };
  state.modalBenchmark = hasDiv ? "" : (defaultBenchBySector[fund.sector_code] ?? "^GSPC");
  populateBenchSelect();
  document.getElementById("fundModal").classList.add("open");
  renderModalSkeleton(fund);

  const key = `${state.currentPlan}:${fundId}`;
  if (state.histories[key] && state.histories[key].series && state.histories[key].series.length > 2) {
    await renderModalHistory(fund, state.histories[key]);
  } else {
    await pullModalHistory(1);
  }
}

function closeModal() {
  document.getElementById("fundModal").classList.remove("open");
}

function renderModalDecoder(fund) {
  const box = document.getElementById("modalDecoderBox");
  if (!box) return;
  const prof = decodeFundProfile(fund);
  const bucketObj = SHELF_BUCKETS.find(b => b.id === prof.bucketId);
  const bucketName = bucketObj ? `${bucketObj.icon} ${bucketObj[state.lang] || bucketObj.sc}` : getSectorName(fund);

  // Find 3 peers in the same asset basket so advisors/clients can compare similar funds in 1 click
  const peers = getCurrentPlanFundsScored()
    .filter(x => x.is_active && x.fund_id !== fund.fund_id && getFundBucketId(x) === prof.bucketId)
    .sort((a, b) => Number(!!(b.metrics && b.metrics.verified_history)) - Number(!!(a.metrics && a.metrics.verified_history)) || b.total_score - a.total_score)
    .slice(0, 3);

  const peersHtml = peers.length ? `
    <div class="peer-strip">
      <span style="color:var(--text-3); font-weight:700;">🔄 ${pick({ sc: `同篮子代表对比（${bucketName} · 点选切换）：`, tc: `同籃子代表對比（${bucketName} · 點選切換）：`, en: `Same-Basket Peers (${bucketName} · Click to view):` })}</span>
      ${peers.map(p => {
        const pyld = (p.metrics?.div_yield_12m ?? p.div_yield_12m) || 0;
        const pnm = getFundPrimaryName(p).slice(0, 18);
        const tag = pyld >= 4 ? ` · 💰${pyld.toFixed(1)}%` : (p.metrics?.verified_history ? ` · 1Y ${fmtPct(p.metrics.ret_1y)}` : "");
        return `<button type="button" class="peer-chip" onclick="openFundModal('${p.fund_id}')">${escHtml(p.fund_id)} ${escHtml(pnm)}${tag}</button>`;
      }).join("")}
    </div>
  ` : "";

  box.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
      <strong style="font-size:13.5px; color:var(--text-1);">💡 ${pick({ sc: "一分钟看懂这只基金（客户白话速览）", tc: "一分鐘看懂這隻基金（客戶白話速覽）", en: "1-Minute Plain-English Fund Guide" })}</strong>
      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        <span class="risk-pill ${prof.riskMap.cls}">${escHtml(prof.riskMap[state.lang] || prof.riskMap.sc)}</span>
        <span class="tag">${escHtml(prof.roleBadge)}</span>
        <span class="tag">${escHtml(bucketName)}</span>
      </div>
    </div>
    <div class="decoder-grid">
      <div class="decoder-cell">
        <div class="decoder-k">🎯 ${pick({ sc: "它投什么（底层资产）", tc: "它投什麼（底層資產）", en: "What It Invests In" })}</div>
        <div class="decoder-v">${escHtml(prof.investsIn)}</div>
      </div>
      <div class="decoder-cell">
        <div class="decoder-k">💵 ${pick({ sc: "收益怎么来（分红 vs 价差）", tc: "回報怎麼來（分紅 vs 價差）", en: "How It Makes Money" })}</div>
        <div class="decoder-v">${escHtml(prof.returnEngine)}</div>
      </div>
      <div class="decoder-cell">
        <div class="decoder-k">🌡️ ${pick({ sc: "波动与最差情况", tc: "波動與最差情況", en: "Volatility & Downside" })}</div>
        <div class="decoder-v">${escHtml(prof.riskNote)}</div>
      </div>
      <div class="decoder-cell">
        <div class="decoder-k">🧩 ${pick({ sc: "组合里放在什么位置", tc: "組合裡放在什麼位置", en: "Portfolio Role & Sizing" })}</div>
        <div class="decoder-v">${escHtml(prof.roleFit)}</div>
      </div>
    </div>
    ${peersHtml}
  `;
}

function updateModalCompareBtn(fund) {
  const btn = document.getElementById("btnModalCompare");
  if (!btn || !fund) return;
  const isCmp = state.compareList.includes(fund.fund_id);
  btn.classList.toggle("selected", isCmp);
  btn.innerHTML = isCmp ? `✓ ${t("btnAddedCompare")}` : `⚖️ ${t("btnAddCompare")}`;
}

const SIM_PALETTE = ["#2563eb", "#f59e0b", "#10b981", "#8b5cf6", "#ec4899"];

function ensureSimWeights() {
  const list = state.compareList || [];
  if (!list.length) return {};
  const next = {};
  let hasExisting = false;
  for (const id of list) {
    if (state.simWeights[id] > 0) {
      next[id] = Number(state.simWeights[id]);
      hasExisting = true;
    }
  }
  if (!hasExisting) {
    const eq = Math.round((100 / list.length) * 10) / 10;
    list.forEach(id => { next[id] = eq; });
  } else {
    const avg = Object.values(next).reduce((a, b) => a + b, 0) / Math.max(1, Object.keys(next).length);
    list.forEach(id => { if (!(next[id] > 0)) next[id] = Math.round(avg); });
  }
  state.simWeights = next;
  return next;
}

function getNormalizedSimWeights() {
  const w = ensureSimWeights();
  const list = state.compareList || [];
  const total = list.reduce((s, id) => s + (Number(w[id]) || 0), 0) || 1;
  const out = {};
  list.forEach(id => { out[id] = (Number(w[id]) || 0) / total; });
  return out;
}

function toggleCompareFund(fundId) {
  if (!fundId) return;
  const idx = state.compareList.indexOf(fundId);
  if (idx >= 0) {
    state.compareList.splice(idx, 1);
    delete state.simWeights[fundId];
  } else {
    if (state.compareList.length >= 5) {
      showToast(pick({ sc: "组合模拟器最多同时配置 5 只基金，请先移除 1 只", tc: "組合模擬器最多同時配置 5 隻基金，請先移除 1 隻", en: "Portfolio simulator supports up to 5 funds — remove one first" }));
      return;
    }
    state.compareList.push(fundId);
    ensureSimWeights();
  }
  renderFundsView();
  if (state.modalFund && state.modalFund.fund_id === fundId) updateModalCompareBtn(state.modalFund);
  renderCompareDock();
  if (document.getElementById("compareModal")?.classList.contains("open")) {
    if (!state.compareList.length) closeCompareModal();
    else openCompareModal();
  }
}

function clearCompareFunds() {
  state.compareList = [];
  state.simWeights = {};
  renderFundsView();
  if (state.modalFund) updateModalCompareBtn(state.modalFund);
  renderCompareDock();
}

function compareTop3() {
  const top3 = getTop6Funds().slice(0, 3).map(f => f.fund_id);
  if (!top3.length) return;
  state.compareList = top3;
  state.simWeights = {};
  ensureSimWeights();
  renderFundsView();
  renderCompareDock();
  openCompareModal("sim");
}

function openPortfolioQuick() {
  if (state.compareList.length < 2) {
    compareTop3();
    return;
  }
  openCompareModal("sim");
}

function renderCompareDock() {
  const dock = document.getElementById("compareDock");
  if (!dock) return;
  if (!state.compareList.length) {
    dock.classList.remove("show");
    return;
  }
  const funds = state.plansFunds[state.currentPlan] || [];
  const chosen = state.compareList.map(id => funds.find(f => f.fund_id === id)).filter(Boolean);
  if (!chosen.length) {
    dock.classList.remove("show");
    return;
  }
  dock.classList.add("show");
  dock.innerHTML = `
    <span style="font-size:12.5px; font-weight:700; color:var(--text-1);">${pick({ sc: `组合已选 ${chosen.length}/5`, tc: `組合已選 ${chosen.length}/5`, en: `${chosen.length}/5 in Mix` })}</span>
    ${chosen.map(f => `<span class="cmp-pill"><span class="mono">${escHtml(f.fund_id)}</span> ${escHtml(getFundPrimaryName(f).slice(0, 11))}<button type="button" onclick="toggleCompareFund('${f.fund_id}')">×</button></span>`).join("")}
    <button type="button" class="btn sm primary" onclick="openCompareModal('sim')">${pick({ sc: "组合模拟 & PK", tc: "組合模擬 & PK", en: "Simulate & Compare" })}</button>
    <button type="button" class="btn sm" onclick="clearCompareFunds()">${pick({ sc: "清空", tc: "清空", en: "Clear" })}</button>
  `;
}

function setCompareModalTab(tab) {
  state.compareModalTab = tab === "pk" ? "pk" : "sim";
  document.getElementById("btnSimTabBuilder")?.classList.toggle("active", state.compareModalTab === "sim");
  document.getElementById("btnSimTabTable")?.classList.toggle("active", state.compareModalTab === "pk");
  const simPane = document.getElementById("simBuilderPane");
  const pkPane = document.getElementById("simPkPane");
  if (simPane) simPane.style.display = state.compareModalTab === "sim" ? "block" : "none";
  if (pkPane) pkPane.style.display = state.compareModalTab === "pk" ? "block" : "none";
  if (state.compareModalTab === "sim") renderPortfolioSimulator();
}

function setSimCurrency(ccy) {
  const next = ccy === "HKD" ? "HKD" : "USD";
  if (state.simCurrency !== next) {
    state.simCurrency = next;
    state.simAmount = next === "HKD" ? 1000000 : 100000;
  }
  document.getElementById("btnSimUSD")?.classList.toggle("active", state.simCurrency === "USD");
  document.getElementById("btnSimHKD")?.classList.toggle("active", state.simCurrency === "HKD");
  const inp = document.getElementById("simAmountInput");
  if (inp) inp.value = String(state.simAmount);
  renderPortfolioSimulator();
}

function onSimAmountChange(raw) {
  const v = Number(raw);
  if (Number.isFinite(v) && v >= 1000) {
    state.simAmount = Math.round(v);
    renderPortfolioSimulator();
  }
}

function onSimWeightSlider(fundId, val) {
  state.simWeights[fundId] = Math.max(5, Number(val) || 5);
  renderPortfolioSimulator();
}

function equalizeSimWeights() {
  state.simWeights = {};
  ensureSimWeights();
  renderPortfolioSimulator();
}

function addFundFromSimSelect(fundId) {
  const sel = document.getElementById("simAddFundSelect");
  if (sel) sel.value = "";
  if (!fundId || state.compareList.includes(fundId)) return;
  if (state.compareList.length >= 5) {
    showToast(pick({ sc: "最多配置 5 只基金", tc: "最多配置 5 隻基金", en: "Maximum 5 funds in simulator" }));
    return;
  }
  state.compareList.push(fundId);
  ensureSimWeights();
  renderFundsView();
  renderCompareDock();
  openCompareModal("sim");
}

function populateSimAddSelect() {
  const sel = document.getElementById("simAddFundSelect");
  if (!sel) return;
  const topList = getCurrentPlanFundsScored().filter(f => f.is_active && !state.compareList.includes(f.fund_id)).slice(0, 30);
  const ph = pick({ sc: "+ 添加基金到组合...", tc: "+ 新增基金到組合...", en: "+ Add fund to mix..." });
  sel.innerHTML = `<option value="">${escHtml(ph)}</option>` + topList.map(f => {
    const yld = (f.metrics?.div_yield_12m ?? f.div_yield_12m) || 0;
    const tag = yld >= 4 ? ` · ${yld.toFixed(1)}%` : "";
    return `<option value="${escHtml(f.fund_id)}">${escHtml(f.fund_id)} ${escHtml(getFundPrimaryName(f).slice(0, 22))}${tag}</option>`;
  }).join("");
}

async function ensureSimHistories(chosen) {
  if (!window.location.protocol.startsWith("http")) return;
  const missing = chosen.filter(f => {
    const key = `${state.currentPlan}:${f.fund_id}`;
    return !(state.histories[key] && state.histories[key].series && state.histories[key].series.length >= 5);
  });
  if (!missing.length) return;

  const box = document.getElementById("simSvgChartBox");
  if (box) {
    box.innerHTML = buildChartSkeletonHtml(pick({
      sc: `正在实时直连 AXA 官网补齐 ${missing.length} 只基金的 1Y 历史净值与官方分红...`,
      tc: `正在即時直連 AXA 官網補齊 ${missing.length} 隻基金的 1Y 歷史淨值與官方分紅...`,
      en: `Live-fetching 1Y NAV & official dividends for ${missing.length} fund(s) from AXA HK...`
    }));
  }

  await Promise.all(missing.map(async (f) => {
    const key = `${state.currentPlan}:${f.fund_id}`;
    try {
      let hist;
      if (state.liveServer && !state.publicMode) {
        const r = await fetch(`/api/fund-history?plan=${encodeURIComponent(state.currentPlan)}&fund=${encodeURIComponent(f.fund_id)}&years=1`);
        hist = await r.json();
      } else {
        const r = await fetch(`${CLOUD_MARKET_API}/api/fund-history?plan=${encodeURIComponent(state.currentPlan)}&fund=${encodeURIComponent(f.fund_id)}&years=1`);
        const j = await r.json();
        if (j.ok && j.series && j.series.length >= 2) {
          hist = computeLiveFundHistoryPayload(f, j.series, 1, state.dividendsByFund[f.fund_id] || []);
        }
      }
      if (hist && hist.ok && hist.series && hist.series.length >= 2) {
        state.histories[key] = hist;
        f.metrics = hist.metrics;
        if (hist.metrics?.factors) f.factors = hist.metrics.factors;
      }
    } catch (_) {}
  }));
}

function computePortfolioSimulation(chosen, normWeights, amount) {
  const valid = chosen.map(f => {
    const h = state.histories[`${state.currentPlan}:${f.fund_id}`];
    const s = (h && h.series && h.series.length >= 5) ? h.series : null;
    return { f, w: normWeights[f.fund_id] || 0, s };
  }).filter(x => x.s && x.w > 0);

  if (!valid.length) return null;

  // Re-normalize weights across valid historical series
  const wSum = valid.reduce((a, x) => a + x.w, 0) || 1;
  valid.forEach(x => { x.nw = x.w / wSum; });

  const maps = valid.map(x => {
    const m = new Map();
    x.s.forEach(pt => m.set(pt.date, Number(pt.tr ?? pt.price)));
    return m;
  });

  const startDate = valid.map(x => x.s[0].date).sort().pop();
  const endDate = valid.map(x => x.s[x.s.length - 1].date).sort()[0];
  const dateSet = new Set();
  valid.forEach(x => x.s.forEach(pt => {
    if (pt.date >= startDate && pt.date <= endDate) dateSet.add(pt.date);
  }));
  const dates = [...dateSet].sort();
  if (dates.length < 5) return null;

  // Forward-fill per fund across common date range
  const filled = valid.map((x, idx) => {
    const mp = maps[idx];
    let lastV = null;
    for (const pt of x.s) {
      if (pt.date <= startDate) lastV = Number(pt.tr ?? pt.price);
      else break;
    }
    if (lastV === null) lastV = Number(x.s[0].tr ?? x.s[0].price);
    const arr = [];
    for (const d of dates) {
      if (mp.has(d)) lastV = mp.get(d);
      arr.push(lastV);
    }
    return arr;
  });

  const baseVals = filled.map(arr => arr[0] || 1);
  const series = dates.map((d, di) => {
    let idxVal = 0;
    for (let fi = 0; fi < valid.length; fi++) {
      idxVal += valid[fi].nw * (filled[fi][di] / baseVals[fi]);
    }
    const val = amount * idxVal;
    return { date: d, val, pct: (idxVal - 1) * 100 };
  });

  const endVal = series[series.length - 1].val;
  const gainAmt = endVal - amount;
  const totalRetPct = (endVal / amount - 1) * 100;

  // Max drawdown & worst dollar loss from peak
  let peak = series[0].val;
  let maxDdPct = 0;
  let maxDdAmt = 0;
  for (const pt of series) {
    if (pt.val > peak) peak = pt.val;
    const ddPct = (pt.val - peak) / peak * 100;
    if (ddPct < maxDdPct) {
      maxDdPct = ddPct;
      maxDdAmt = pt.val - peak;
    }
  }

  // Annualized volatility & Sharpe
  const rets = [];
  for (let i = 1; i < series.length; i++) {
    if (series[i - 1].val > 0) rets.push((series[i].val - series[i - 1].val) / series[i - 1].val);
  }
  const meanR = rets.length ? rets.reduce((a, b) => a + b, 0) / rets.length : 0;
  const varR = rets.length > 1 ? rets.reduce((a, r) => a + (r - meanR) ** 2, 0) / (rets.length - 1) : 0;
  const annVol = Math.sqrt(varR * 252) * 100;
  const spanDays = Math.max(1, (Date.parse(dates[dates.length - 1] + "T00:00:00Z") - Date.parse(dates[0] + "T00:00:00Z")) / 86400000);
  const annRet = spanDays >= 90 && endVal > 0 ? (Math.pow(endVal / amount, 365.25 / spanDays) - 1) * 100 : totalRetPct;
  const sharpe = annVol > 0.25 ? ((annRet / 100 - 0.0425) / (annVol / 100)) : 0;

  // Weighted official 12M dividend cashflow estimate across ALL chosen funds
  const blendedDivYield = chosen.reduce((sum, f) => {
    const y = (f.metrics?.div_yield_12m ?? f.div_yield_12m) || 0;
    return sum + (normWeights[f.fund_id] || 0) * y;
  }, 0);
  const estAnnualDiv = amount * (blendedDivYield / 100);
  const estMonthlyDiv = estAnnualDiv / 12;

  return {
    startDate: dates[0],
    endDate: dates[dates.length - 1],
    pointsCount: dates.length,
    amount,
    endVal,
    gainAmt,
    totalRetPct,
    maxDdPct,
    maxDdAmt,
    annVol,
    sharpe,
    blendedDivYield,
    estAnnualDiv,
    estMonthlyDiv,
    series
  };
}

function drawPortfolioSimChart(sim, benchSeries) {
  const box = document.getElementById("simSvgChartBox");
  const rangeEl = document.getElementById("simChartRangeInfo");
  const hoverEl = document.getElementById("simChartHoverVal");
  const legEl = document.getElementById("simChartLegend");
  if (!box || !sim || !sim.series.length) return;

  const isLight = state.theme === "light";
  const ccy = state.simCurrency;
  const pts = sim.series;

  // Align optional S&P 500 benchmark to the same starting dollar amount
  let bVals = null;
  if (benchSeries && benchSeries.length >= 5) {
    const bMap = new Map(benchSeries.map(p => [p.date, p.price]));
    let lastB = benchSeries[0].price;
    for (const p of benchSeries) {
      if (p.date <= pts[0].date) lastB = p.price;
      else break;
    }
    const baseB = lastB || 1;
    bVals = pts.map(p => {
      if (bMap.has(p.date)) lastB = bMap.get(p.date);
      return sim.amount * (lastB / baseB);
    });
  }

  const benchEndRet = bVals ? ((bVals[bVals.length - 1] / sim.amount - 1) * 100) : null;
  const alpha = benchEndRet !== null ? (sim.totalRetPct - benchEndRet) : null;

  if (rangeEl) {
    rangeEl.textContent = `${sim.startDate} → ${sim.endDate} (${sim.pointsCount} pts · ${ccy})`;
  }
  if (legEl) {
    const portColor = isLight ? "#00008f" : "#38bdf8";
    legEl.innerHTML = `
      <span><span class="legend-dot" style="background:${portColor};"></span>${pick({ sc: "模拟含息组合", tc: "模擬含息組合", en: "Simulated Portfolio (TR)" })} (${fmtPct(sim.totalRetPct)})</span>
      ${bVals ? `<span><span class="legend-dot" style="background:#f59e0b;"></span>S&P 500 (${fmtPct(benchEndRet)})</span>` : ""}
      ${alpha !== null ? `<span class="mono" style="font-weight:700; color:${alpha >= 0 ? "var(--up)" : "var(--down)"};">Alpha ${fmtPct(alpha)}</span>` : ""}
    `;
  }

  const W = 860, H = 228, padL = 62, padR = 16, padT = 14, padB = 28;
  const allVals = bVals ? [...pts.map(p => p.val), ...bVals] : pts.map(p => p.val);
  let minV = Math.min(...allVals), maxV = Math.max(...allVals);
  const span = Math.max(1, maxV - minV);
  minV -= span * 0.08;
  maxV += span * 0.08;

  const xOf = (i) => padL + (i / Math.max(1, pts.length - 1)) * (W - padL - padR);
  const yOf = (v) => padT + (1 - (v - minV) / (maxV - minV)) * (H - padT - padB);

  const portLine = pts.map((p, i) => `${xOf(i).toFixed(1)},${yOf(p.val).toFixed(1)}`).join(" ");
  const portArea = `${xOf(0).toFixed(1)},${(H - padB).toFixed(1)} ${portLine} ${xOf(pts.length - 1).toFixed(1)},${(H - padB).toFixed(1)}`;
  const benchLine = bVals ? bVals.map((v, i) => `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(" ") : "";

  const gridStroke = isLight ? "rgba(15,23,42,0.08)" : "rgba(148,163,184,0.12)";
  const axisTxt = isLight ? "#64748b" : "#94a3b8";
  const lineCol = isLight ? "#00008f" : "#38bdf8";

  const yTicks = [0, 0.5, 1].map(f => {
    const v = minV + f * (maxV - minV);
    const y = yOf(v);
    const lbl = v >= 1000000 ? `${(v / 1000000).toFixed(2)}M` : `${Math.round(v / 1000)}k`;
    return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="${gridStroke}" stroke-dasharray="3,4" />
            <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" fill="${axisTxt}" font-size="10.5" text-anchor="end" font-family="ui-monospace,monospace">${lbl}</text>`;
  }).join("");

  const xTicks = [0, Math.floor(pts.length / 2), pts.length - 1].map(idx => {
    const x = xOf(idx);
    return `<text x="${x.toFixed(1)}" y="${H - 7}" fill="${axisTxt}" font-size="10.5" text-anchor="${idx === 0 ? "start" : idx === pts.length - 1 ? "end" : "middle"}" font-family="ui-monospace,monospace">${pts[idx].date.slice(2)}</text>`;
  }).join("");

  box.innerHTML = `
    <svg id="simChartSvg" viewBox="0 0 ${W} ${H}" style="width:100%; height:100%; display:block; touch-action:pan-y;">
      <defs>
        <linearGradient id="simAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${lineCol}" stop-opacity="${isLight ? "0.20" : "0.28"}"/>
          <stop offset="100%" stop-color="${lineCol}" stop-opacity="0"/>
        </linearGradient>
      </defs>
      ${yTicks}
      ${xTicks}
      <polygon points="${portArea}" fill="url(#simAreaGrad)" />
      ${benchLine ? `<polyline points="${benchLine}" fill="none" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="5,4" opacity="0.88" />` : ""}
      <polyline points="${portLine}" fill="none" stroke="${lineCol}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" />
      <line id="simCrossX" x1="0" y1="${padT}" x2="0" y2="${H - padB}" stroke="${axisTxt}" stroke-width="1" stroke-dasharray="3,3" opacity="0" />
      <circle id="simDotP" cx="0" cy="0" r="4.5" fill="${lineCol}" stroke="#fff" stroke-width="1.5" opacity="0" />
      <rect id="simHitRect" x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" fill="transparent" style="cursor:crosshair;" />
    </svg>
  `;

  const updateHover = (idx) => {
    const p = pts[idx];
    const bTxt = bVals ? `  vs  S&P ${fmtPct((bVals[idx] / sim.amount - 1) * 100)}` : "";
    if (hoverEl) hoverEl.textContent = `${p.date} · ${ccy} ${fmtNum(p.val, 0)} (${fmtPct(p.pct)})${bTxt}`;
  };
  updateHover(pts.length - 1);

  const svg = document.getElementById("simChartSvg");
  const hit = document.getElementById("simHitRect");
  const crossX = document.getElementById("simCrossX");
  const dotP = document.getElementById("simDotP");
  const onMove = (clientX) => {
    const rect = svg.getBoundingClientRect();
    const relX = (clientX - rect.left) / rect.width * W;
    const ratio = Math.max(0, Math.min(1, (relX - padL) / (W - padL - padR)));
    const idx = Math.round(ratio * (pts.length - 1));
    const cx = xOf(idx), cy = yOf(pts[idx].val);
    crossX.setAttribute("x1", cx); crossX.setAttribute("x2", cx); crossX.setAttribute("opacity", "0.75");
    dotP.setAttribute("cx", cx); dotP.setAttribute("cy", cy); dotP.setAttribute("opacity", "1");
    updateHover(idx);
  };
  hit.addEventListener("mousemove", (e) => onMove(e.clientX));
  hit.addEventListener("touchmove", (e) => { if (e.touches[0]) onMove(e.touches[0].clientX); }, { passive: true });
  hit.addEventListener("mouseleave", () => {
    crossX.setAttribute("opacity", "0");
    dotP.setAttribute("opacity", "0");
    updateHover(pts.length - 1);
  });
}

async function renderPortfolioSimulator() {
  const funds = getCurrentPlanFundsScored();
  const chosen = state.compareList.map(id => funds.find(f => f.fund_id === id)).filter(Boolean);
  if (!chosen.length) return;

  populateSimAddSelect();
  document.getElementById("btnSimUSD")?.classList.toggle("active", state.simCurrency === "USD");
  document.getElementById("btnSimHKD")?.classList.toggle("active", state.simCurrency === "HKD");
  const inp = document.getElementById("simAmountInput");
  if (inp && Number(inp.value) !== state.simAmount) inp.value = String(state.simAmount);

  const rawW = ensureSimWeights();
  const normW = getNormalizedSimWeights();
  const ccy = state.simCurrency;
  const amt = state.simAmount;

  const wBox = document.getElementById("simWeightsList");
  if (wBox) {
    wBox.innerHTML = chosen.map((f, idx) => {
      const col = SIM_PALETTE[idx % SIM_PALETTE.length];
      const pct = Math.round(normW[f.fund_id] * 1000) / 10;
      const allocAmt = Math.round(amt * normW[f.fund_id]);
      const yld = (f.metrics?.div_yield_12m ?? f.div_yield_12m) || 0;
      return `
        <div class="sim-w-row">
          <div style="min-width:0;">
            <div style="display:flex; align-items:center; font-size:13px; font-weight:700; color:var(--text-1);">
              <span class="sim-w-dot" style="background:${col};"></span>
              <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escHtml(getFundPrimaryName(f))}</span>
            </div>
            <div class="muted mono" style="font-size:11px; padding-left:15px;">
              ${escHtml(f.fund_id)} · ${ccy} ${fmtNum(allocAmt, 0)}${yld > 0 ? ` · ${pick({ sc: "派息", tc: "派息", en: "Div" })} ${yld.toFixed(1)}%` : ""}
            </div>
          </div>
          <input class="sim-w-slider" type="range" min="5" max="100" step="5" value="${Math.round(rawW[f.fund_id] || 20)}" oninput="onSimWeightSlider('${f.fund_id}', this.value)" />
          <div class="sim-w-pct mono">${pct.toFixed(1)}%</div>
          <button type="button" class="btn sm" onclick="toggleCompareFund('${f.fund_id}')" title="Remove" style="padding:3px 8px;">×</button>
        </div>
      `;
    }).join("");
  }

  await ensureSimHistories(chosen);
  const sim = computePortfolioSimulation(chosen, normW, amt);
  const kpiBox = document.getElementById("simKpiGrid");

  if (!sim) {
    if (kpiBox) kpiBox.innerHTML = "";
    const box = document.getElementById("simSvgChartBox");
    if (box) box.innerHTML = `<div style="height:230px; display:grid; place-items:center; color:var(--text-3); font-size:13px;">${pick({ sc: "所选基金暂无足够共同交易日数据，请更换或添加其他在售基金。", tc: "所選基金暫無足夠共同交易日數據，請更換或新增其他在售基金。", en: "Insufficient overlapping NAV history for the selected funds." })}</div>`;
    return;
  }

  if (kpiBox) {
    const retCls = sim.gainAmt >= 0 ? "text-up" : "text-down";
    const gainSign = sim.gainAmt >= 0 ? "+" : "-";
    kpiBox.innerHTML = `
      <div class="kpi-box">
        <div class="kpi-label">${pick({ sc: "模拟 1Y 期末资产（含息）", tc: "模擬 1Y 期末資產（含息）", en: "Simulated 1Y End Value" })}</div>
        <div class="kpi-value mono ${retCls}">${ccy} ${fmtNum(sim.endVal, 0)}</div>
        <div class="sim-kpi-sub mono ${retCls}">${gainSign}${ccy} ${fmtNum(Math.abs(sim.gainAmt), 0)} (${fmtPct(sim.totalRetPct)})</div>
      </div>
      <div class="kpi-box">
        <div class="kpi-label">${pick({ sc: "预估月均派息现金流", tc: "預估月均派息現金流", en: "Est. Monthly Dividends" })}</div>
        <div class="kpi-value mono" style="color:var(--gold-text);">${ccy} ${fmtNum(sim.estMonthlyDiv, 0)}<span style="font-size:12px; font-weight:600;">/mo</span></div>
        <div class="sim-kpi-sub mono">${pick({ sc: "年派息约", tc: "年派息約", en: "Annual" })} ${ccy} ${fmtNum(sim.estAnnualDiv, 0)} (${sim.blendedDivYield.toFixed(2)}%)</div>
      </div>
      <div class="kpi-box">
        <div class="kpi-label">${pick({ sc: "历史最大回撤 / 最差浮亏", tc: "歷史最大回撤 / 最差浮虧", en: "Max Drawdown / Worst Dip" })}</div>
        <div class="kpi-value mono text-down">${sim.maxDdPct.toFixed(2)}%</div>
        <div class="sim-kpi-sub mono text-down">${pick({ sc: "约", tc: "約", en: "~" })}-${ccy} ${fmtNum(Math.abs(sim.maxDdAmt), 0)}</div>
      </div>
      <div class="kpi-box">
        <div class="kpi-label">${pick({ sc: "组合年化波动 / 夏普", tc: "組合年化波動 / 夏普", en: "Portfolio Vol / Sharpe" })}</div>
        <div class="kpi-value mono">${sim.annVol.toFixed(2)}%</div>
        <div class="sim-kpi-sub mono">Sharpe ${sim.sharpe.toFixed(2)}</div>
      </div>
    `;
  }

  const spBench = await fetchBenchmarkSeries("^GSPC", 1);
  drawPortfolioSimChart(sim, spBench?.series || null);
}

function buildPortfolioShareUrl() {
  const normW = getNormalizedSimWeights();
  const parts = state.compareList.map(id => `${id}:${Math.round((normW[id] || 0) * 100)}`);
  const url = new URL(window.location.href);
  url.searchParams.set("plan", state.currentPlan);
  url.searchParams.set("port", parts.join(","));
  url.searchParams.set("ccy", state.simCurrency);
  url.searchParams.set("amt", String(state.simAmount));
  url.searchParams.set("lang", state.lang);
  return url.toString();
}

function copySharePortfolioLink() {
  const link = buildPortfolioShareUrl();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(link).then(() => {
      showToast(pick({
        sc: "专属组合方案链接已复制！发给客户点开即可直接看到这套配置",
        tc: "專屬組合方案連結已複製！發給客戶點開即可直接看到這套配置",
        en: "Shareable portfolio link copied — recipients open straight into this mix"
      }));
    }).catch(() => prompt("Copy Link:", link));
  } else {
    prompt("Copy Link:", link);
  }
}

function hydrateSharedPortfolioFromUrl() {
  try {
    const sp = new URLSearchParams(window.location.search);
    const portStr = sp.get("port");
    if (!portStr) return;
    const reqPlan = sp.get("plan");
    if (reqPlan && state.plansFunds[reqPlan]) {
      state.currentPlan = reqPlan;
      populatePlanSelect();
      renderFundsView();
    }
    const reqCcy = sp.get("ccy");
    if (reqCcy === "USD" || reqCcy === "HKD") state.simCurrency = reqCcy;
    const reqAmt = Number(sp.get("amt"));
    if (Number.isFinite(reqAmt) && reqAmt >= 1000) state.simAmount = Math.round(reqAmt);

    const funds = state.plansFunds[state.currentPlan] || [];
    const validIds = new Set(funds.map(f => f.fund_id));
    const parsedIds = [];
    const parsedW = {};
    portStr.split(",").slice(0, 5).forEach(tok => {
      const [id, wStr] = tok.split(":");
      if (id && validIds.has(id) && !parsedIds.includes(id)) {
        parsedIds.push(id);
        const w = Number(wStr);
        parsedW[id] = (Number.isFinite(w) && w > 0) ? w : 20;
      }
    });
    if (parsedIds.length) {
      state.compareList = parsedIds;
      state.simWeights = parsedW;
      switchTab("funds");
      renderFundsView();
      openCompareModal("sim");
    }
  } catch (_) {}
}

function openCompareModal(initialTab = null) {
  const funds = getCurrentPlanFundsScored();
  const chosen = state.compareList.map(id => funds.find(f => f.fund_id === id)).filter(Boolean);
  if (!chosen.length) return;

  const cols = chosen.map(f => ({ f, prof: decodeFundProfile(f), m: f.metrics || {} }));
  const row = (label, fn) => `<tr><th>${label}</th>${cols.map(c => `<td>${fn(c)}</td>`).join("")}</tr>`;

  document.getElementById("compareModalBody").innerHTML = `
    <table class="cmp-table">
      <thead>
        <tr>
          <th>${pick({ sc: "对比维度", tc: "對比維度", en: "Dimension" })}</th>
          ${cols.map(({ f }) => `
            <th style="width:${Math.floor(82 / cols.length)}%; color:var(--text-1);">
              <div class="mono" style="color:var(--blue-text); font-size:12px;">${escHtml(f.fund_id)} · ${escHtml(f.ccy)}</div>
              <div style="font-size:13.5px; margin-top:2px;">${escHtml(getFundPrimaryName(f))}</div>
              <div style="font-size:11px; color:var(--text-3); font-weight:500;">${escHtml(getManagerName(f))}</div>
            </th>
          `).join("")}
        </tr>
      </thead>
      <tbody>
        ${row(pick({ sc: "风险温度计", tc: "風險溫度計", en: "Risk Tier" }), ({ prof }) => `<span class="risk-pill ${prof.riskMap.cls}">${escHtml(prof.riskMap[state.lang] || prof.riskMap.sc)}</span>`)}
        ${row(pick({ sc: "组合角色", tc: "組合角色", en: "Portfolio Role" }), ({ prof }) => `<strong>${escHtml(prof.roleBadge)}</strong><div class="muted" style="font-size:11.5px; margin-top:3px;">${escHtml(prof.roleFit)}</div>`)}
        ${row(pick({ sc: "白话投向", tc: "白話投向", en: "Invests In" }), ({ prof }) => escHtml(prof.investsIn))}
        ${row(pick({ sc: "收益来源", tc: "回報來源", en: "Return Engine" }), ({ f, prof }) => `${getReturnStyleBadge(f)}<div style="margin-top:4px; font-size:12px; color:var(--text-2);">${escHtml(prof.returnEngine)}</div>`)}
        ${row(pick({ sc: "1Y 含息总回报", tc: "1Y 含息總回報", en: "1Y Total Return" }), ({ m }) => m.verified_history ? `<strong class="mono ${m.ret_1y >= 0 ? "text-up" : "text-down"}" style="font-size:15px;">${fmtPct(m.ret_1y)}</strong><div class="muted mono" style="font-size:11px;">${pick({ sc: "纯净值", tc: "純淨值", en: "Price" })} ${fmtPct(m.ret_1y_price ?? m.ret_1y)}</div>` : `<span class="muted">${t("clickCompute")}</span>`)}
        ${row(pick({ sc: "12M 官方派息率", tc: "12M 官方派息率", en: "12M Official Yield" }), ({ f, m }) => { const y = (m.div_yield_12m ?? f.div_yield_12m) || 0; return y > 0 ? `<strong class="mono" style="color:var(--gold-text); font-size:14px;">${y.toFixed(2)}%</strong>` : `<span class="muted">0% (${t("styleTagGrowth")})</span>`; })}
        ${row(pick({ sc: "年化波动 / 最大回撤", tc: "年化波動 / 最大回撤", en: "Vol / Max DD" }), ({ m }) => m.verified_history ? `<span class="mono">${m.ann_vol}%</span> / <span class="mono text-down">${m.max_dd}%</span>` : `<span class="muted">--</span>`)}
        ${row(pick({ sc: "CIO 五维得分", tc: "CIO 五維得分", en: "CIO 5D Score" }), ({ f }) => `<strong class="mono" style="font-size:15px; color:var(--green-text);">${f.total_score}</strong> / 100`)}
        ${row(pick({ sc: "快捷操作", tc: "快捷操作", en: "Actions" }), ({ f }) => `<button class="btn sm primary" onclick="closeCompareModal(); openFundModal('${f.fund_id}')">${t("btnDeepShort")}</button>`)}
      </tbody>
    </table>
  `;

  const blendEl = document.getElementById("compareBlendBox");
  const verCols = cols.filter(c => c.m && c.m.verified_history && c.m.ret_1y !== null);
  const uniqBuckets = new Set(cols.map(c => c.prof.bucketId)).size;
  if (blendEl && cols.length >= 2) {
    blendEl.style.display = "block";
    const avgTot = verCols.length ? (verCols.reduce((a, c) => a + c.m.ret_1y, 0) / verCols.length) : null;
    const avgYld = cols.reduce((a, c) => a + ((c.m.div_yield_12m ?? c.f.div_yield_12m) || 0), 0) / cols.length;
    const avgVol = verCols.length ? (verCols.reduce((a, c) => a + (c.m.ann_vol || 0), 0) / verCols.length) : null;
    const divVerdict = uniqBuckets >= 2
      ? pick({ sc: `跨了 ${uniqBuckets} 个不同资产篮子，具备良好的分散互补效果。`, tc: `跨了 ${uniqBuckets} 個不同資產籃子，具備良好的分散互補效果。`, en: `Spans ${uniqBuckets} distinct asset baskets — strong cross-asset diversification.` })
      : pick({ sc: "所选基金均属于同一资产篮子，建议搭配 1 只低波债基或货币仓平衡波动。", tc: "所選基金均屬於同一資產籃子，建議搭配 1 隻低波債基或貨幣倉平衡波動。", en: "All selected funds sit in the same basket — consider pairing with a bond or cash sleeve." });
    blendEl.innerHTML = `
      <strong>${pick({ sc: `等权速算参考（每只约 ${Math.round(100 / cols.length)}%）`, tc: `等權速算參考（每隻約 ${Math.round(100 / cols.length)}%）`, en: `Equal-Weight Mix (~${Math.round(100 / cols.length)}% each)` })}</strong>：
      ${avgTot !== null ? `${pick({ sc: "1Y 含息参考回报", tc: "1Y 含息參考回報", en: "1Y Total Return" })} <strong class="mono ${avgTot >= 0 ? "text-up" : "text-down"}">${fmtPct(avgTot)}</strong> · ` : ""}
      ${pick({ sc: "平均派息率", tc: "平均派息率", en: "Avg Yield" })} <strong class="mono" style="color:var(--gold-text);">${avgYld.toFixed(2)}%</strong>
      ${avgVol !== null ? ` · ${pick({ sc: "简单平均波动", tc: "簡單平均波動", en: "Avg Vol" })} <strong class="mono">${avgVol.toFixed(1)}%</strong>` : ""}
      <div style="margin-top:4px;">${divVerdict}</div>
    `;
  } else if (blendEl) {
    blendEl.style.display = "none";
  }

  document.getElementById("compareModal").classList.add("open");
  setCompareModalTab(initialTab || state.compareModalTab || "sim");
}

function closeCompareModal() {
  document.getElementById("compareModal")?.classList.remove("open");
}

/* ---------------- WECHAT CONSULTATION MODAL ---------------- */
function openWechatForCurrentPortfolio() {
  const funds = state.plansFunds[state.currentPlan] || [];
  const chosen = state.compareList.map(id => funds.find(f => f.fund_id === id)).filter(Boolean);
  const normW = getNormalizedSimWeights();
  const planObj = state.plans.find(p => p.plan_id === state.currentPlan);
  const planLabel = planObj ? `${getPlanName(planObj)} (${state.currentPlan})` : state.currentPlan;
  const lines = [
    pick({ sc: `计划：${planLabel}`, tc: `計劃：${planLabel}`, en: `Plan: ${planLabel}` }),
    pick({ sc: `模拟资金：${state.simCurrency} ${fmtNum(state.simAmount, 0)}`, tc: `模擬資金：${state.simCurrency} ${fmtNum(state.simAmount, 0)}`, en: `Amount: ${state.simCurrency} ${fmtNum(state.simAmount, 0)}` }),
    ...chosen.map(f => `• ${f.fund_id} ${getFundPrimaryName(f)} (${Math.round((normW[f.fund_id] || 0) * 100)}%)`)
  ];
  openWechatModal(lines.join("\n"));
}

function openWechatModal(inquirySummary = "") {
  state.wechatInquiryText = inquirySummary || "";
  const wrap = document.getElementById("wechatInquiryWrap");
  const txt = document.getElementById("wechatInquiryText");
  if (wrap && txt) {
    if (state.wechatInquiryText) {
      wrap.style.display = "block";
      txt.textContent = state.wechatInquiryText;
    } else {
      wrap.style.display = "none";
      txt.textContent = "";
    }
  }
  document.getElementById("wechatModal")?.classList.add("open");
}

function closeWechatModal() {
  document.getElementById("wechatModal")?.classList.remove("open");
}

function copyWechatInquiry() {
  if (!state.wechatInquiryText) return;
  const fullMsg = pick({
    sc: `你好，我在 AXA 投连投研台测算了以下组合，想了解一下配置细节：\n${state.wechatInquiryText}`,
    tc: `你好，我在 AXA 投連投研台測算了以下組合，想了解一下配置細節：\n${state.wechatInquiryText}`,
    en: `Hi, I modeled this AXA ILAS mix on the Research Hub and would like to discuss allocation details:\n${state.wechatInquiryText}`
  });
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(fullMsg).then(() => {
      showToast(pick({ sc: "组合摘要已复制，扫码添加微信后可直接粘贴发送", tc: "組合摘要已複製，掃碼新增微信後可直接貼上傳送", en: "Portfolio summary copied — paste in WeChat after scanning" }));
    });
  }
}

function renderModalSkeleton(fund) {
  const prof = decodeFundProfile(fund);
  document.getElementById("modalTitle").textContent = getFundPrimaryName(fund);
  document.getElementById("modalSub").textContent = state.lang === "en"
    ? `${getManagerName(fund)} · ${state.currentPlan} / ${fund.fund_id}`
    : `${fund.name_en} · ${getManagerName(fund)} · ${state.currentPlan} / ${fund.fund_id}`;
  document.getElementById("modalTags").innerHTML = `
    <span class="tag mono">${escHtml(fund.fund_id)}</span>
    <span class="risk-pill ${prof.riskMap.cls}">${escHtml(prof.riskMap[state.lang] || prof.riskMap.sc)}</span>
    <span class="tag">${escHtml(getSectorName(fund))}</span>
    ${getReturnStyleBadge(fund)}
    <span class="tag mono">${escHtml(fund.ccy)} · NAV ${fund.nav ?? "--"} (${fund.valuation_date || "--"})</span>
  `;
  renderModalDecoder(fund);
  updateModalCompareBtn(fund);
  const divWrap = document.getElementById("modalDivHistoryWrap");
  if (divWrap) divWrap.style.display = "none";
  const axaPageUrl = getAxaPageUrl(fund) || "https://www.axa.com.hk/zh/downloads/investment/polaris-investment-insurance-plan";
  const axaPageLink = document.getElementById("modalAxaPageLink");
  if (axaPageLink) axaPageLink.href = axaPageUrl;
  const docUrl = getDocUrl(fund);
  const docLink = document.getElementById("modalDocLink");
  if (docLink) {
    if (docUrl && fund.doc_direct) {
      docLink.href = docUrl;
      docLink.style.display = "inline-flex";
    } else {
      docLink.style.display = "none";
    }
  }
  const kfsUrl = getKfsUrl(fund);
  const kfsLink = document.getElementById("modalKfsLink");
  if (kfsLink) {
    if (kfsUrl) {
      kfsLink.href = kfsUrl;
      kfsLink.style.display = "inline-flex";
    } else {
      kfsLink.style.display = "none";
    }
  }
  const curveBar = document.getElementById("divCurveModeBar");
  if (curveBar) curveBar.style.display = "none";
  const alphaPill = document.getElementById("benchAlphaPill");
  if (alphaPill) alphaPill.style.display = "none";
  const legendEl = document.getElementById("modalLegend");
  if (legendEl) legendEl.innerHTML = "";
  const rangeEl = document.getElementById("chartRangeInfo");
  if (rangeEl) rangeEl.textContent = "--";
  const hoverEl = document.getElementById("chartHoverVal");
  if (hoverEl) hoverEl.textContent = "--";
  const yearlyEl = document.getElementById("modalYearlyText");
  if (yearlyEl) yearlyEl.textContent = `${t("yearlyPerfLabel")}: --`;
  document.getElementById("modalKpis").innerHTML = `
    <div class="kpi-box"><div class="kpi-label">${t("kpi30d")}</div><div class="kpi-value mono muted">...</div></div>
    <div class="kpi-box"><div class="kpi-label">${t("kpi6m")}</div><div class="kpi-value mono muted">...</div></div>
    <div class="kpi-box"><div class="kpi-label">${t("kpiYtd")}</div><div class="kpi-value mono muted">...</div></div>
    <div class="kpi-box"><div class="kpi-label">${t("kpi1y")}</div><div class="kpi-value mono muted">...</div></div>
    <div class="kpi-box"><div class="kpi-label">${t("kpiVol")}</div><div class="kpi-value mono muted">...</div></div>
    <div class="kpi-box"><div class="kpi-label">${t("kpiMddSharpe")}</div><div class="kpi-value mono muted">...</div></div>
  `;
  document.getElementById("svgChartBox").innerHTML = buildChartSkeletonHtml(t("loadingHistory"));
}

function computeLiveFundHistoryPayload(fund, rawSeries, years, payouts) {
  const clampV = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const round2 = (v) => (v === null || v === undefined || Number.isNaN(v)) ? null : Math.round(v * 100) / 100;
  const round4 = (v) => Math.round(v * 10000) / 10000;

  const dedup = new Map();
  for (const r of (rawSeries || [])) {
    const d = String(r.date || "").replace(/\//g, "-");
    const p = Number(r.price);
    if (d && Number.isFinite(p) && p > 0) dedup.set(d, p);
  }
  const ordered = [...dedup.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  if (ordered.length < 2) {
    return {
      ok: true,
      plan_id: state.currentPlan,
      fund_id: fund.fund_id,
      years,
      dividends: payouts || [],
      series: ordered.map(([date, price]) => ({ date, price, tr: price })),
      metrics: { points_count: ordered.length, verified_history: false, factors: fund.factors || {} }
    };
  }

  const payoutsSorted = (payouts || [])
    .filter(x => x && x.date && Number(x.amount) > 0)
    .map(x => ({ date: String(x.date).replace(/\//g, "-"), amount: Number(x.amount) }))
    .sort((a, b) => a.date.localeCompare(b.date));

  const firstDateStr = ordered[0][0];
  let units = 1.0;
  let cumDivCash = 0.0;
  let pIdx = 0;
  while (pIdx < payoutsSorted.length && payoutsSorted[pIdx].date <= firstDateStr) pIdx++;

  const trOrdered = [];
  const enrichedSeries = [];
  for (const [d, p] of ordered) {
    let dayDiv = 0.0;
    while (pIdx < payoutsSorted.length && payoutsSorted[pIdx].date <= d) {
      const amt = payoutsSorted[pIdx].amount;
      dayDiv += amt;
      cumDivCash += amt;
      if (p > 0) units *= (1.0 + amt / p);
      pIdx++;
    }
    const trVal = round4(units * p);
    trOrdered.push([d, trVal]);
    const pt = { date: d, price: p, tr: trVal };
    if (dayDiv > 0) pt.div = round4(dayDiv);
    enrichedSeries.push(pt);
  }

  const [latestDateStr, latestPrice] = ordered[ordered.length - 1];
  const latestTr = trOrdered[trOrdered.length - 1][1];
  const latestMs = Date.parse(latestDateStr + "T00:00:00Z");
  const firstMs = Date.parse(firstDateStr + "T00:00:00Z");

  const valOnOrBefore = (seq, targetMs, maxFwdDays = 12) => {
    const tStr = new Date(targetMs).toISOString().slice(0, 10);
    let cand = null;
    for (const [d, v] of seq) {
      if (d <= tStr) cand = v;
      else break;
    }
    if (cand !== null) return cand;
    const diffDays = (firstMs - targetMs) / 86400000;
    if (diffDays >= 0 && diffDays <= maxFwdDays) return seq[0][1];
    return null;
  };
  const pct = (curr, base) => (base && base > 0) ? round2((curr / base - 1.0) * 100.0) : null;

  const ret30d = pct(latestTr, valOnOrBefore(trOrdered, latestMs - 30 * 86400000));
  const ret90d = pct(latestTr, valOnOrBefore(trOrdered, latestMs - 90 * 86400000));
  const ret6m = pct(latestTr, valOnOrBefore(trOrdered, latestMs - 182 * 86400000));
  const ret1yTotal = pct(latestTr, valOnOrBefore(trOrdered, latestMs - 365 * 86400000));
  const ret6mPrice = pct(latestPrice, valOnOrBefore(ordered, latestMs - 182 * 86400000));
  const base1yPrice = valOnOrBefore(ordered, latestMs - 365 * 86400000);
  const ret1yPrice = pct(latestPrice, base1yPrice);

  const div12mSum = round4(payoutsSorted.reduce((s, x) => s + x.amount, 0));
  const divPayouts12m = payoutsSorted.length;
  const divYield12m = (div12mSum > 0 && latestPrice > 0) ? round2((div12mSum / latestPrice) * 100.0) : 0.0;
  const ret1yDiv = (cumDivCash > 0 && base1yPrice) ? round2((cumDivCash / base1yPrice) * 100.0) : 0.0;
  const div12mOnStart = (div12mSum > 0 && base1yPrice) ? round2((div12mSum / base1yPrice) * 100.0) : 0.0;
  const ret1y = ret1yTotal;

  const yr = new Date(latestMs).getUTCFullYear();
  let ytdTrBase = valOnOrBefore(trOrdered, Date.UTC(yr - 1, 11, 31));
  let ytdPrBase = valOnOrBefore(ordered, Date.UTC(yr - 1, 11, 31));
  if (ytdTrBase === null) {
    const fTr = trOrdered.find(([d]) => d.startsWith(`${yr}-`));
    if (fTr) ytdTrBase = fTr[1];
  }
  if (ytdPrBase === null) {
    const fPr = ordered.find(([d]) => d.startsWith(`${yr}-`));
    if (fPr) ytdPrBase = fPr[1];
  }
  const retYtd = pct(latestTr, ytdTrBase);
  const retYtdPrice = pct(latestPrice, ytdPrBase);

  const dailyRets = [];
  for (let i = 1; i < trOrdered.length; i++) {
    const p0 = trOrdered[i - 1][1], p1 = trOrdered[i][1];
    if (p0 > 0) dailyRets.push((p1 - p0) / p0);
  }
  const nRets = dailyRets.length;
  const meanR = nRets ? dailyRets.reduce((a, b) => a + b, 0) / nRets : 0;
  const varR = nRets > 1 ? dailyRets.reduce((a, r) => a + (r - meanR) ** 2, 0) / (nRets - 1) : 0;
  const annVol = Math.sqrt(varR * 252.0) * 100.0;

  const spanDays = Math.max(1, (latestMs - firstMs) / 86400000);
  const totalRet = latestTr / trOrdered[0][1] - 1.0;
  const annReturn = (spanDays >= 90 && (1.0 + totalRet) > 0)
    ? (Math.pow(1.0 + totalRet, 365.25 / spanDays) - 1.0) * 100.0
    : totalRet * (365.25 / spanDays) * 100.0;
  const sharpe = annVol > 0.25 ? ((annReturn / 100.0 - 0.0425) / (annVol / 100.0)) : 0.0;

  let peakTr = trOrdered[0][1], maxDd = 0.0;
  for (const [, v] of trOrdered) {
    if (v > peakTr) peakTr = v;
    const dd = (v - peakTr) / peakTr * 100.0;
    if (dd < maxDd) maxDd = dd;
  }
  let peakPr = ordered[0][1], priceMaxDd = 0.0;
  for (const [, p] of ordered) {
    if (p > peakPr) peakPr = p;
    const dd = (p - peakPr) / peakPr * 100.0;
    if (dd < priceMaxDd) priceMaxDd = dd;
  }

  const byYear = {};
  for (const [d, v] of trOrdered) {
    const yk = d.slice(0, 4);
    (byYear[yk] = byYear[yk] || []).push([d, v]);
  }
  const yearlyReturns = {};
  const yrsSorted = Object.keys(byYear).sort();
  yrsSorted.forEach((yk, idx) => {
    const endP = byYear[yk][byYear[yk].length - 1][1];
    const startP = idx > 0 ? byYear[yrsSorted[idx - 1]][byYear[yrsSorted[idx - 1]].length - 1][1] : byYear[yk][0][1];
    if (startP > 0 && byYear[yk].length >= 5) {
      yearlyReturns[yk] = round2((endP / startP - 1.0) * 100.0);
    }
  });

  const divFreq = divPayouts12m >= 10 ? "monthly" : (divPayouts12m >= 3 ? "quarterly" : (divPayouts12m >= 1 ? "annual" : "none"));
  const returnStyle = divYield12m >= 4.0 ? "income" : ((divYield12m >= 0.5 || fund.is_dividend) ? "balanced_div" : "growth");
  const quadrant = (sharpe >= 0.75 && maxDd >= -12.0)
    ? "core_alpha"
    : (maxDd >= -8.0 && annVol <= 10.5)
      ? "defensive_yield"
      : ((ret6m || 0) >= 8.0 || (ret1y || 0) >= 12.0)
        ? "high_beta"
        : "watch";

  const sc = fund.sector_code || "global_eq";
  const m30 = ret30d ?? 0, m6 = ret6m ?? 0, m1y = ret1y ?? annReturn;
  const secBonus = { tech: 10, us_eq: 8, real_assets: 8, bond: 6, multi: 5, global_eq: 6, apac_em: 4, cash: 2 }[sc] ?? 4;
  const fMacro = clampV(52 + m30 * 1.8 + m6 * 1.0 + m1y * 0.45 + secBonus, 25, 98);
  const fSharpe = clampV(50 + sharpe * 22.0, 20, 99);
  const mgr = fund.manager || fund.manager_en || "";
  const tier1 = /BlackRock|J\.P\. Morgan|Fidelity|PIMCO|AllianceBernstein|Allianz|Schroders|Goldman|AXA IM|Franklin|First Sentier|Pictet/i.test(mgr);
  const fMoat = clampV((tier1 ? 82 : 68) + (ordered.length >= 200 ? 6 : 0) + (annVol < 18 ? 4 : -3), 45, 96);
  const divBonus = divYield12m > 0 ? Math.min(14.0, divYield12m * 1.5) : (fund.is_dividend ? 6.0 : 0.0);
  const fDefense = clampV(90 + maxDd * 2.1 + divBonus + (["bond", "cash", "multi"].includes(sc) ? 7 : 0), 22, 99);
  const divMap = { defensive_yield: 88, multi: 84, real_assets: 86, bond: 82, apac_em: 78, global_eq: 76, us_eq: 72, tech: 68, cash: 80 };
  const fDiversify = clampV((divMap[sc] ?? 75) + ((quadrant === "core_alpha" || quadrant === "defensive_yield") ? 5 : 0), 40, 95);

  const ds = state.dividendSummary || {};
  return {
    ok: true,
    plan_id: state.currentPlan,
    fund_id: fund.fund_id,
    years,
    dividends: payoutsSorted,
    dividend_as_of: ds.as_of || fund.div_as_of || "",
    dividend_source_url: ds.source_url || fund.div_source_url || "",
    series: enrichedSeries,
    metrics: {
      points_count: ordered.length,
      start_date: firstDateStr,
      end_date: latestDateStr,
      ret_30d: ret30d,
      ret_90d: ret90d,
      ret_6m: ret6m,
      ret_6m_price: ret6mPrice,
      ret_ytd: retYtd,
      ret_ytd_price: retYtdPrice,
      ret_1y: ret1y,
      ret_1y_total: ret1yTotal,
      ret_1y_price: ret1yPrice,
      ret_1y_div: ret1yDiv,
      div_12m_on_start: div12mOnStart,
      div_yield_12m: divYield12m,
      div_12m_sum: div12mSum,
      div_payouts_12m: divPayouts12m,
      div_freq: divFreq,
      div_as_of: ds.as_of || fund.div_as_of || "",
      return_style: returnStyle,
      ann_return: round2(annReturn),
      ann_vol: round2(annVol),
      max_dd: round2(maxDd),
      price_max_dd: round2(priceMaxDd),
      sharpe: round2(sharpe),
      yearly_returns: yearlyReturns,
      quadrant,
      factors: {
        macro: Math.round(fMacro * 10) / 10,
        sharpe: Math.round(fSharpe * 10) / 10,
        moat: Math.round(fMoat * 10) / 10,
        defense: Math.round(fDefense * 10) / 10,
        diversify: Math.round(fDiversify * 10) / 10
      },
      verified_history: true
    }
  };
}

async function pullModalHistory(years = 1) {
  const fund = state.modalFund;
  if (!fund) return;
  const key = `${state.currentPlan}:${fund.fund_id}`;

  // Pure local file:// offline mode without internet API
  if (!window.location.protocol.startsWith("http")) {
    if (state.histories[key]) {
      await renderModalHistory(fund, state.histories[key]);
      showToast(t("toastOfflineHistHint"));
    } else {
      document.getElementById("svgChartBox").innerHTML =
        `<div style="height:240px; display:grid; place-items:center; color:var(--gold-text); font-size:13.5px; text-align:center; padding:20px; line-height:1.7;">${t("offlineNoHist")}</div>`;
    }
    return;
  }

  const btn1 = document.getElementById("btnPull1Y");
  const btn2 = document.getElementById("btnPull2Y");
  if (btn1) btn1.disabled = true;
  if (btn2) btn2.disabled = true;
  document.getElementById("svgChartBox").innerHTML = buildChartSkeletonHtml(pick({
    sc: `正在直连 AXA 香港官网拉取 ${fund.fund_id} 近 ${years} 年日频历史净值并核算分红...`,
    tc: `正在直連 AXA 香港官網拉取 ${fund.fund_id} 近 ${years} 年日頻歷史淨值並核算分紅...`,
    en: `Live-fetching ${years}Y daily NAV for ${fund.fund_id} from AXA HK & computing dividends...`
  }));

  try {
    let hist;
    if (state.liveServer && !state.publicMode) {
      const r = await fetch(`/api/fund-history?plan=${encodeURIComponent(state.currentPlan)}&fund=${encodeURIComponent(fund.fund_id)}&years=${years}`);
      hist = await r.json();
      if (!hist.ok) throw new Error(hist.error || "API error");
    } else {
      // Live on-demand pull for ALL 890+ AXA funds via Cloudflare Edge Worker!
      const r = await fetch(`${CLOUD_MARKET_API}/api/fund-history?plan=${encodeURIComponent(state.currentPlan)}&fund=${encodeURIComponent(fund.fund_id)}&years=${years}`);
      const j = await r.json();
      if (!j.ok) throw new Error(j.error || "AXA Live API error");
      if (!j.series || j.series.length < 2) {
        document.getElementById("svgChartBox").innerHTML =
          `<div style="height:240px; display:grid; place-items:center; color:var(--gold-text); font-size:13.5px; text-align:center; padding:20px; line-height:1.7;">${t("publicNoHist")}</div>`;
        return;
      }
      const payouts = state.dividendsByFund[fund.fund_id] || [];
      hist = computeLiveFundHistoryPayload(fund, j.series, years, payouts);
    }

    state.histories[key] = hist;
    fund.metrics = hist.metrics;
    if (hist.metrics && hist.metrics.factors) fund.factors = hist.metrics.factors;
    await renderModalHistory(fund, hist);
    renderFundsView();
    showToast(pick({
      sc: `实时真算完成：${fund.fund_id}（${hist.metrics.points_count} 个交易日${hist.dividends?.length ? " · 已计入官方分红" : ""}）`,
      tc: `即時真算完成：${fund.fund_id}（${hist.metrics.points_count} 個交易日${hist.dividends?.length ? " · 已計入官方分紅" : ""}）`,
      en: `Live verified: ${fund.fund_id} (${hist.metrics.points_count} trading days${hist.dividends?.length ? " · dividends included" : ""})`
    }));
  } catch (e) {
    if (state.histories[key] && state.histories[key].series && state.histories[key].series.length > 2) {
      await renderModalHistory(fund, state.histories[key]);
    } else {
      document.getElementById("svgChartBox").innerHTML =
        `<div style="height:240px; display:grid; place-items:center; color:var(--down); font-size:13px; text-align:center; padding:18px;">${escHtml(e.message)}</div>`;
    }
  } finally {
    if (btn1) btn1.disabled = false;
    if (btn2) btn2.disabled = false;
  }
}

async function onBenchmarkChange(sym) {
  state.modalBenchmark = sym;
  const fund = state.modalFund;
  if (!fund) return;
  const key = `${state.currentPlan}:${fund.fund_id}`;
  if (state.histories[key]) {
    await renderModalHistory(fund, state.histories[key]);
  }
}

async function fetchBenchmarkSeries(symbol, years = 1) {
  if (!symbol) return null;
  const rng = years >= 2 ? "2y" : "1y";
  const cacheKey = `${symbol}:${rng}`;
  if (state.marketHistories[cacheKey] && (state.marketHistories[cacheKey].series || []).length > 2) {
    return state.marketHistories[cacheKey];
  }
  if (!window.location.protocol.startsWith("http")) {
    return state.marketHistories[`${symbol}:1y`] || state.marketHistories[symbol] || null;
  }
  try {
    const base = getMarketApiBase();
    const r = await fetch(`${base}/api/market-history?symbol=${encodeURIComponent(symbol)}&range=${rng}`);
    const j = await r.json();
    if (j.ok && j.series && j.series.length > 2) {
      state.marketHistories[cacheKey] = j;
      return j;
    }
  } catch (_) {}
  return state.marketHistories[`${symbol}:1y`] || state.marketHistories[symbol] || null;
}

async function renderModalHistory(fund, hist) {
  const m = hist.metrics || {};
  const series = hist.series || [];
  const payouts = hist.dividends || [];
  const clr = v => v === null || v === undefined ? "muted" : (v >= 0 ? "text-up" : "text-down");
  const yld = m.div_yield_12m ?? fund.div_yield_12m ?? 0;
  const pr1y = m.ret_1y_price ?? m.ret_1y;
  const divSubTxt = payouts.length
    ? `${yld.toFixed(2)}% <span class="muted" style="font-size:11px;">(${payouts.length}×)</span>`
    : `<span class="muted">0.00%</span>`;

  document.getElementById("modalKpis").innerHTML = `
    <div class="kpi-box"><div class="kpi-label">${t("kpiTotal1y")}</div><div class="kpi-value mono ${clr(m.ret_1y)}">${fmtPct(m.ret_1y)}</div></div>
    <div class="kpi-box"><div class="kpi-label">${t("kpiPrice1y")}</div><div class="kpi-value mono ${clr(pr1y)}">${fmtPct(pr1y)}</div></div>
    <div class="kpi-box"><div class="kpi-label">${t("kpiDivYield")}</div><div class="kpi-value mono" style="color:${yld >= 4 ? "var(--gold-text)" : "var(--text-1)"};">${divSubTxt}</div></div>
    <div class="kpi-box"><div class="kpi-label">${t("kpiYtd")}</div><div class="kpi-value mono ${clr(m.ret_ytd)}">${fmtPct(m.ret_ytd)}</div></div>
    <div class="kpi-box"><div class="kpi-label">${t("kpiVol")}</div><div class="kpi-value mono">${m.ann_vol !== null ? m.ann_vol + "%" : "--"}</div></div>
    <div class="kpi-box"><div class="kpi-label">${t("kpiMddSharpe")}</div><div class="kpi-value mono"><span class="text-down">${m.max_dd ?? "--"}%</span> <span class="muted">/</span> ${m.sharpe ?? "--"}</div></div>
  `;

  renderModalDecoder(fund);
  renderModalDividendPanel(fund, hist, m, payouts);

  const yrs = m.yearly_returns || {};
  const yrStr = Object.keys(yrs).sort().map(y => `${y}: ${fmtPct(yrs[y])}`).join("  |  ");
  document.getElementById("modalYearlyText").textContent =
    `${t("yearlyPerfLabel")}: ${yrStr || "--"}  (${m.points_count || 0} ${t("tradingDaysUnit")})`;

  document.getElementById("chartRangeInfo").textContent =
    series.length ? `${series[0].date}  →  ${series[series.length - 1].date}  (${series.length} pts · ${fund.ccy})` : "--";

  const benchSym = state.modalBenchmark;
  const alphaPill = document.getElementById("benchAlphaPill");
  const legendEl = document.getElementById("modalLegend");
  const curveBar = document.getElementById("divCurveModeBar");

  if (benchSym && series.length >= 5) {
    if (curveBar) curveBar.style.display = "none";
    const benchData = await fetchBenchmarkSeries(benchSym, hist.years || 1);
    if (benchData && benchData.series && benchData.series.length >= 5) {
      drawComparisonSvgChart(series, benchData.series, fund, benchData);
      return;
    }
  }

  // If dividend payouts exist on the series, show the 3-mode curve toggle (Both / With Dividend / Without Dividend)!
  const hasTrDivergence = series.some(pt => pt.div && pt.div > 0) || payouts.length > 0;
  if (hasTrDivergence && series.length >= 3) {
    if (curveBar) curveBar.style.display = "flex";
    updateDivCurveModeButtons();
    drawTotalReturnVsPriceChart(series, fund, m);
    return;
  }

  if (curveBar) curveBar.style.display = "none";
  alphaPill.style.display = "none";
  legendEl.innerHTML = `<span><span class="legend-dot" style="background:#38bdf8;"></span>${escHtml(fund.fund_id)} (${escHtml(fund.ccy)} NAV · ${t("styleTagGrowth")})</span>`;
  drawGenericSvgChart({
    containerId: "svgChartBox",
    hoverElId: "chartHoverVal",
    series,
    unitLabel: fund.ccy,
    digits: 4
  });
}

function renderModalDividendPanel(fund, hist, m, payouts) {
  const wrap = document.getElementById("modalDivHistoryWrap");
  if (!wrap) return;
  if (!payouts || !payouts.length) {
    wrap.style.display = "block";
    wrap.style.background = state.theme === "light" ? "#f0f9ff" : "rgba(56, 189, 248, 0.06)";
    wrap.style.borderColor = state.theme === "light" ? "rgba(2, 132, 199, 0.24)" : "rgba(56, 189, 248, 0.25)";
    wrap.innerHTML = `<div style="font-size:12.5px; color:var(--text-2);">📈 <strong>${t("styleTagGrowth")}</strong> — ${pick({
      sc: "该基金为无现金派息份额（累积型/成长型），所有收益均体现在每日净值波动与资本增值中。",
      tc: "該基金為無現金派息份額（累積型/成長型），所有回報均體現在每日淨值波動與資本增值中。",
      en: "This option does not distribute cash dividends (accumulating / capital-growth class). 100% of returns come from NAV appreciation and price volatility."
    })}</div>`;
    return;
  }

  wrap.style.display = "block";
  wrap.style.background = state.theme === "light" ? "#fffbeb" : "rgba(245, 158, 11, 0.06)";
  wrap.style.borderColor = state.theme === "light" ? "rgba(217, 119, 6, 0.28)" : "rgba(245, 158, 11, 0.28)";
  const maxAmt = Math.max(...payouts.map(p => p.amount), 0.0001);
  const sum12m = m.div_12m_sum ?? payouts.reduce((a, b) => a + b.amount, 0);
  const yld = m.div_yield_12m ?? fund.div_yield_12m ?? 0;
  const asOf = hist.div_as_of || m.div_as_of || "2026-10-31";
  const pdfUrl = hist.div_source_url || fund.div_source_url || "https://www.axa.com.hk/en/downloads/investment/polaris-investment-insurance-plan";

  const barsHtml = payouts.slice(-12).map(p => {
    const hPct = Math.max(18, Math.round((p.amount / maxAmt) * 100));
    const ym = p.date.slice(2, 7);
    return `
      <div class="div-bar-col" title="${p.date}: ${fund.ccy} ${p.amount.toFixed(4)}">
        <div class="div-bar-amt mono">${p.amount >= 1 ? p.amount.toFixed(2) : p.amount.toFixed(4)}</div>
        <div class="div-bar-rect" style="height:${hPct}%;"></div>
        <div class="div-bar-dt mono">${ym}</div>
      </div>
    `;
  }).join("");

  wrap.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; font-size:12.5px;">
      <div style="color:var(--gold-soft); font-weight:700;">
        💰 ${pick({
          sc: `AXA 官方过去 12 个月派息明细（共 ${payouts.length} 次 · 累计 ${fund.ccy} ${Number(sum12m).toFixed(4)}/单位 · 年化派息率 ${yld.toFixed(2)}%）`,
          tc: `AXA 官方過去 12 個月派息明細（共 ${payouts.length} 次 · 累計 ${fund.ccy} ${Number(sum12m).toFixed(4)}/單位 · 年化派息率 ${yld.toFixed(2)}%）`,
          en: `Official AXA 12M Dividend Payouts (${payouts.length} payouts · Total ${fund.ccy} ${Number(sum12m).toFixed(4)}/unit · Trailing Yield ${yld.toFixed(2)}%)`
        })}
      </div>
      <a href="${pdfUrl}" target="_blank" rel="noopener noreferrer" style="font-size:11.5px; color:var(--gold-text);">${pick({ sc: `官方记录截至 ${asOf} ↗`, tc: `官方記錄截至 ${asOf} ↗`, en: `Official PDF as of ${asOf} ↗` })}</a>
    </div>
    <div class="div-payout-bars">${barsHtml}</div>
  `;
}

function updateDivCurveModeButtons() {
  const m = state.divCurveMode || "both";
  document.getElementById("btnCurveBoth")?.classList.toggle("active", m === "both");
  document.getElementById("btnCurveWithDiv")?.classList.toggle("active", m === "with_div");
  document.getElementById("btnCurveNoDiv")?.classList.toggle("active", m === "no_div");
}

function setDivCurveMode(mode) {
  state.divCurveMode = ["both", "with_div", "no_div"].includes(mode) ? mode : "both";
  updateDivCurveModeButtons();
  const fund = state.modalFund;
  if (!fund) return;
  const key = `${state.currentPlan}:${fund.fund_id}`;
  const hist = state.histories[key];
  if (hist && hist.series && hist.series.length >= 3) {
    drawTotalReturnVsPriceChart(hist.series, fund, hist.metrics || {});
  }
}

function drawTotalReturnVsPriceChart(series, fund, m) {
  const box = document.getElementById("svgChartBox");
  const alphaPill = document.getElementById("benchAlphaPill");
  const legendEl = document.getElementById("modalLegend");
  const hintEl = document.getElementById("divCurveHint");
  const mode = state.divCurveMode || "both";

  const p0 = series[0].price;
  const tr0 = series[0].tr || p0;
  let cumDiv = 0;
  const pts = series.map(s => {
    if (s.div) cumDiv += s.div;
    return {
      date: s.date,
      price: s.price,
      pRet: (s.price / p0 - 1) * 100,
      tRet: ((s.tr || s.price) / tr0 - 1) * 100,
      div: s.div || 0,
      cumDivPct: (cumDiv / p0) * 100
    };
  });
  const last = pts[pts.length - 1];
  const divLift = last.tRet - last.pRet;

  alphaPill.style.display = "inline-flex";
  alphaPill.className = "pill live";
  alphaPill.innerHTML = `${pick({ sc: "分红增厚", tc: "分紅增厚", en: "Dividend Boost" })}: <strong class="mono">+${divLift.toFixed(2)}%</strong>`;

  const isLight = state.theme === "light";
  const trPrCol = mode === "no_div" && last.pRet < 0
    ? (isLight ? "#e11d48" : "#fb7185")
    : (isLight ? "#0284c7" : "#38bdf8");
  const trTotCol = isLight ? "#d97706" : "#f59e0b";

  if (mode === "with_div") {
    legendEl.innerHTML = `<span><span class="legend-dot" style="background:${trTotCol};"></span>${t("legTotal")} (${fmtPct(last.tRet)})</span>`;
    if (hintEl) hintEl.textContent = pick({
      sc: "已计入每次官方派息再投资后的真实累积走势（金色圆点 = 派息日）",
      tc: "已計入每次官方派息再投資後的真實累積走勢（金色圓點 = 派息日）",
      en: "Shows true total return with every official dividend reinvested (gold dots = payout dates)"
    });
  } else if (mode === "no_div") {
    legendEl.innerHTML = `<span><span class="legend-dot" style="background:${trPrCol};"></span>${t("legPrice")} (${fmtPct(last.pRet)})</span>`;
    if (hintEl) hintEl.textContent = pick({
      sc: "仅看每日价格净值波动，未计入已派发给客户的现金分红",
      tc: "僅看每日價格淨值波動，未計入已派發給客戶的現金分紅",
      en: "Price-only NAV trajectory excluding cash dividends already distributed to investors"
    });
  } else {
    legendEl.innerHTML = `
      <span><span class="legend-dot" style="background:${trTotCol};"></span>${t("legTotal")} (${fmtPct(last.tRet)})</span>
      <span><span class="legend-dot" style="background:${trPrCol};"></span>${t("legPrice")} (${fmtPct(last.pRet)})</span>
    `;
    if (hintEl) hintEl.textContent = pick({
      sc: `金色阴影区即过去一年分红为客户额外增厚的 +${divLift.toFixed(2)}% 收益`,
      tc: `金色陰影區即過去一年分紅為客戶額外增厚的 +${divLift.toFixed(2)}% 回報`,
      en: `Shaded gold band highlights the +${divLift.toFixed(2)}% return boost from official dividends`
    });
  }

  const W = 800, H = 230, padL = 56, padR = 14, padT = 16, padB = 28;
  const activeVals = mode === "with_div"
    ? pts.map(p => p.tRet)
    : mode === "no_div"
      ? pts.map(p => p.pRet)
      : pts.flatMap(p => [p.pRet, p.tRet]);
  const minV = Math.min(...activeVals, 0);
  const maxV = Math.max(...activeVals, 0);
  const span = Math.max(0.5, maxV - minV);
  const xAt = i => padL + (i / (pts.length - 1)) * (W - padL - padR);
  const yAt = v => padT + (1 - (v - minV) / span) * (H - padT - padB);

  const trLine = pts.map((p, i) => `${xAt(i).toFixed(1)},${yAt(p.tRet).toFixed(1)}`).join(" ");
  const prLine = pts.map((p, i) => `${xAt(i).toFixed(1)},${yAt(p.pRet).toFixed(1)}`).join(" ");
  const zeroY = yAt(0);
  const gapPoly = [
    ...pts.map((p, i) => `${xAt(i).toFixed(1)},${yAt(p.tRet).toFixed(1)}`),
    ...[...pts].reverse().map((p, ri) => `${xAt(pts.length - 1 - ri).toFixed(1)},${yAt(p.pRet).toFixed(1)}`)
  ].join(" ");
  const singleAreaT = `${padL},${H - padB} ${trLine} ${xAt(pts.length - 1).toFixed(1)},${H - padB}`;
  const singleAreaP = `${padL},${H - padB} ${prLine} ${xAt(pts.length - 1).toFixed(1)},${H - padB}`;
  const divDots = (mode === "both" || mode === "with_div")
    ? pts.map((p, i) => p.div > 0
        ? `<circle cx="${xAt(i).toFixed(1)}" cy="${yAt(p.tRet).toFixed(1)}" r="3.6" fill="#f59e0b" stroke="var(--chart-dot-stroke)" stroke-width="1.2"/>`
        : ""
      ).join("")
    : "";

  const gridY = [0, 0.5, 1].map(r => {
    const v = maxV - r * span;
    const y = padT + r * (H - padT - padB);
    return `
      <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--chart-grid)" stroke-dasharray="4 4"/>
      <text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="var(--chart-text)" font-size="11" font-family="monospace">${v >= 0 ? "+" : ""}${v.toFixed(1)}%</text>
    `;
  }).join("");

  const xTicks = [0, Math.floor(pts.length / 2), pts.length - 1].map(i => `
    <text x="${xAt(i)}" y="${H - 6}" text-anchor="${i === 0 ? "start" : i === pts.length - 1 ? "end" : "middle"}" fill="var(--chart-text)" font-size="11" font-family="monospace">${pts[i].date}</text>
  `).join("");

  const gradId = `trGrad_${mode}_${isLight ? "l" : "d"}`;
  const gradCol = mode === "no_div" ? trPrCol : trTotCol;
  const curveLayers = mode === "with_div"
    ? `
      <polygon points="${singleAreaT}" fill="url(#${gradId})" />
      <polyline points="${trLine}" fill="none" stroke="${trTotCol}" stroke-width="2.6" stroke-linejoin="round"/>
      ${divDots}
    `
    : mode === "no_div"
      ? `
        <polygon points="${singleAreaP}" fill="url(#${gradId})" />
        <polyline points="${prLine}" fill="none" stroke="${trPrCol}" stroke-width="2.4" stroke-linejoin="round"/>
      `
      : `
        <polygon points="${gapPoly}" fill="rgba(245,158,11,0.16)" />
        <polyline points="${prLine}" fill="none" stroke="${trPrCol}" stroke-width="2" stroke-dasharray="5 3" stroke-linejoin="round"/>
        <polyline points="${trLine}" fill="none" stroke="${trTotCol}" stroke-width="2.5" stroke-linejoin="round"/>
        ${divDots}
      `;

  box.innerHTML = `
    <svg id="trSvg" viewBox="0 0 ${W} ${H}" style="width:100%; height:240px; display:block; cursor:crosshair;">
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${gradCol}" stop-opacity="${isLight ? "0.24" : "0.32"}"/>
          <stop offset="100%" stop-color="${gradCol}" stop-opacity="0.0"/>
        </linearGradient>
      </defs>
      ${gridY}
      <line x1="${padL}" y1="${zeroY}" x2="${W - padR}" y2="${zeroY}" stroke="var(--chart-zero)" stroke-width="1"/>
      ${curveLayers}
      ${xTicks}
      <line id="trCross" x1="0" y1="${padT}" x2="0" y2="${H - padB}" stroke="var(--chart-cross)" stroke-dasharray="3 3" visibility="hidden"/>
      <circle id="trDotT" cx="0" cy="0" r="4.5" fill="${trTotCol}" stroke="#fff" stroke-width="1.8" visibility="hidden"/>
      <circle id="trDotP" cx="0" cy="0" r="4.2" fill="${trPrCol}" stroke="#fff" stroke-width="1.6" visibility="hidden"/>
    </svg>
  `;

  const svg = document.getElementById("trSvg");
  const cross = document.getElementById("trCross");
  const dotT = document.getElementById("trDotT");
  const dotP = document.getElementById("trDotP");
  const hoverVal = document.getElementById("chartHoverVal");
  const fmtPt = p => {
    if (mode === "with_div") {
      return `${p.date} · ${t("legTotal")} ${fmtPct(p.tRet)} | ${t("legDiv")} +${p.cumDivPct.toFixed(2)}%${p.div > 0 ? ` (💰 ${fund.ccy} ${p.div.toFixed(4)})` : ""}`;
    }
    if (mode === "no_div") {
      return `${p.date} · ${t("legPrice")} ${fmtPct(p.pRet)} | NAV ${fund.ccy} ${fmtNum(p.price, 4)}`;
    }
    return `${p.date} · ${t("legTotal")} ${fmtPct(p.tRet)} | ${t("legPrice")} ${fmtPct(p.pRet)} | ${t("legDiv")} +${p.cumDivPct.toFixed(2)}%${p.div > 0 ? ` (💰 ${fund.ccy} ${p.div.toFixed(4)})` : ""}`;
  };
  hoverVal.textContent = fmtPt(last);

  svg.addEventListener("mousemove", e => {
    const rect = svg.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width * W;
    const ratio = Math.max(0, Math.min(1, (rx - padL) / (W - padL - padR)));
    const idx = Math.round(ratio * (pts.length - 1));
    const p = pts[idx];
    const cx = xAt(idx);
    cross.setAttribute("x1", cx); cross.setAttribute("x2", cx); cross.setAttribute("visibility", "visible");
    if (mode === "both" || mode === "with_div") {
      dotT.setAttribute("cx", cx); dotT.setAttribute("cy", yAt(p.tRet)); dotT.setAttribute("visibility", "visible");
    } else {
      dotT.setAttribute("visibility", "hidden");
    }
    if (mode === "both" || mode === "no_div") {
      dotP.setAttribute("cx", cx); dotP.setAttribute("cy", yAt(p.pRet)); dotP.setAttribute("visibility", "visible");
    } else {
      dotP.setAttribute("visibility", "hidden");
    }
    hoverVal.textContent = fmtPt(p);
  });
  svg.addEventListener("mouseleave", () => {
    cross.setAttribute("visibility", "hidden");
    dotT.setAttribute("visibility", "hidden");
    dotP.setAttribute("visibility", "hidden");
  });
}

function drawComparisonSvgChart(fundSeries, benchSeries, fund, benchData) {
  const box = document.getElementById("svgChartBox");
  const alphaPill = document.getElementById("benchAlphaPill");
  const legendEl = document.getElementById("modalLegend");

  // Align benchmark prices onto each fund date using carry-forward lookup
  const bSorted = [...benchSeries].sort((a, b) => a.date.localeCompare(b.date));
  const aligned = [];
  let bi = 0;
  for (const pt of fundSeries) {
    while (bi + 1 < bSorted.length && bSorted[bi + 1].date <= pt.date) bi++;
    if (bSorted[bi].date <= pt.date) {
      // Compare fund's Dividend-Reinvested Total Return (tr) vs Yahoo Finance Benchmark for true Alpha!
      aligned.push({ date: pt.date, fundPrice: pt.tr || pt.price, benchPrice: bSorted[bi].price });
    }
  }

  if (aligned.length < 3) {
    alphaPill.style.display = "none";
    drawGenericSvgChart({ containerId: "svgChartBox", hoverElId: "chartHoverVal", series: fundSeries, unitLabel: fund.ccy, digits: 4 });
    return;
  }

  const f0 = aligned[0].fundPrice, b0 = aligned[0].benchPrice;
  const pts = aligned.map(x => ({
    date: x.date,
    fRet: (x.fundPrice / f0 - 1) * 100,
    bRet: (x.benchPrice / b0 - 1) * 100,
    fundPrice: x.fundPrice,
    benchPrice: x.benchPrice
  }));

  const last = pts[pts.length - 1];
  const alpha = last.fRet - last.bRet;
  const benchName = getTickerName(benchData);

  alphaPill.style.display = "inline-flex";
  alphaPill.className = `pill ${alpha >= 0 ? "live" : "offline"}`;
  alphaPill.innerHTML = `${t("alphaLabel")}: <strong class="mono">${fmtPct(alpha)}</strong>`;

  legendEl.innerHTML = `
    <span><span class="legend-dot" style="background:#38bdf8;"></span>${escHtml(fund.fund_id)} (${fmtPct(last.fRet)})</span>
    <span><span class="legend-dot" style="background:#f59e0b;"></span>${escHtml(benchName)} (${fmtPct(last.bRet)})</span>
  `;

  const W = 800, H = 230, padL = 56, padR = 14, padT = 16, padB = 28;
  const allVals = pts.flatMap(p => [p.fRet, p.bRet]);
  const minV = Math.min(...allVals, 0);
  const maxV = Math.max(...allVals, 0);
  const span = Math.max(0.5, maxV - minV);
  const xAt = i => padL + (i / (pts.length - 1)) * (W - padL - padR);
  const yAt = v => padT + (1 - (v - minV) / span) * (H - padT - padB);

  const fLine = pts.map((p, i) => `${xAt(i).toFixed(1)},${yAt(p.fRet).toFixed(1)}`).join(" ");
  const bLine = pts.map((p, i) => `${xAt(i).toFixed(1)},${yAt(p.bRet).toFixed(1)}`).join(" ");
  const zeroY = yAt(0);

  const gridY = [0, 0.5, 1].map(r => {
    const v = maxV - r * span;
    const y = padT + r * (H - padT - padB);
    return `
      <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--chart-grid)" stroke-dasharray="4 4"/>
      <text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="var(--chart-text)" font-size="11" font-family="monospace">${v >= 0 ? "+" : ""}${v.toFixed(1)}%</text>
    `;
  }).join("");

  const xTicks = [0, Math.floor(pts.length / 2), pts.length - 1].map(i => `
    <text x="${xAt(i)}" y="${H - 6}" text-anchor="${i === 0 ? "start" : i === pts.length - 1 ? "end" : "middle"}" fill="var(--chart-text)" font-size="11" font-family="monospace">${pts[i].date}</text>
  `).join("");

  const cmpFCol = state.theme === "light" ? "#0284c7" : "#38bdf8";
  const cmpBCol = state.theme === "light" ? "#d97706" : "#f59e0b";
  box.innerHTML = `
    <svg id="cmpSvg" viewBox="0 0 ${W} ${H}" style="width:100%; height:240px; display:block; cursor:crosshair;">
      ${gridY}
      <line x1="${padL}" y1="${zeroY}" x2="${W - padR}" y2="${zeroY}" stroke="var(--chart-zero)" stroke-width="1"/>
      <polyline points="${bLine}" fill="none" stroke="${cmpBCol}" stroke-width="2" stroke-dasharray="5 3" stroke-linejoin="round"/>
      <polyline points="${fLine}" fill="none" stroke="${cmpFCol}" stroke-width="2.4" stroke-linejoin="round"/>
      ${xTicks}
      <line id="cmpCross" x1="0" y1="${padT}" x2="0" y2="${H - padB}" stroke="var(--chart-cross)" stroke-dasharray="3 3" visibility="hidden"/>
      <circle id="cmpDotF" cx="0" cy="0" r="4.5" fill="${cmpFCol}" stroke="#fff" stroke-width="1.8" visibility="hidden"/>
      <circle id="cmpDotB" cx="0" cy="0" r="4" fill="${cmpBCol}" stroke="#fff" stroke-width="1.5" visibility="hidden"/>
    </svg>
  `;

  const svg = document.getElementById("cmpSvg");
  const cross = document.getElementById("cmpCross");
  const dotF = document.getElementById("cmpDotF");
  const dotB = document.getElementById("cmpDotB");
  const hoverVal = document.getElementById("chartHoverVal");
  hoverVal.textContent = `${last.date} · ${fund.fund_id} ${fmtPct(last.fRet)} vs ${benchData.symbol} ${fmtPct(last.bRet)} (Alpha ${fmtPct(alpha)})`;

  svg.addEventListener("mousemove", e => {
    const rect = svg.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width * W;
    const ratio = Math.max(0, Math.min(1, (rx - padL) / (W - padL - padR)));
    const idx = Math.round(ratio * (pts.length - 1));
    const p = pts[idx];
    const cx = xAt(idx);
    cross.setAttribute("x1", cx); cross.setAttribute("x2", cx); cross.setAttribute("visibility", "visible");
    dotF.setAttribute("cx", cx); dotF.setAttribute("cy", yAt(p.fRet)); dotF.setAttribute("visibility", "visible");
    dotB.setAttribute("cx", cx); dotB.setAttribute("cy", yAt(p.bRet)); dotB.setAttribute("visibility", "visible");
    hoverVal.textContent = `${p.date} · ${fund.fund_id} ${fmtPct(p.fRet)} vs ${benchData.symbol} ${fmtPct(p.bRet)} (Alpha ${fmtPct(p.fRet - p.bRet)})`;
  });
  svg.addEventListener("mouseleave", () => {
    cross.setAttribute("visibility", "hidden");
    dotF.setAttribute("visibility", "hidden");
    dotB.setAttribute("visibility", "hidden");
  });
}

function drawGenericSvgChart({ containerId, hoverElId, series, unitLabel, digits = 2 }) {
  const box = document.getElementById(containerId);
  if (!series || series.length < 2) {
    box.innerHTML = `<div style="height:240px; display:grid; place-items:center; color:var(--text-3);">${t("noEnoughPts")}</div>`;
    return;
  }
  const W = 800, H = 230, padL = 58, padR = 14, padT = 16, padB = 28;
  const prices = series.map(p => p.price);
  const minP = Math.min(...prices);
  const maxP = Math.max(...prices);
  const span = Math.max(0.0001, maxP - minP);
  const xAt = i => padL + (i / (series.length - 1)) * (W - padL - padR);
  const yAt = p => padT + (1 - (p - minP) / span) * (H - padT - padB);

  const linePts = series.map((s, i) => `${xAt(i).toFixed(1)},${yAt(s.price).toFixed(1)}`).join(" ");
  const areaPts = `${padL},${H - padB} ${linePts} ${xAt(series.length - 1).toFixed(1)},${H - padB}`;
  const isUp = prices[prices.length - 1] >= prices[0];
  const isLight = state.theme === "light";
  const strokeCol = isUp ? (isLight ? "#0284c7" : "#38bdf8") : (isLight ? "#e11d48" : "#fb7185");
  const gradId = `grad_${containerId}_${isUp ? "u" : "d"}_${isLight ? "l" : "d"}`;

  const gridY = [0, 0.5, 1].map(r => {
    const p = maxP - r * span;
    const y = padT + r * (H - padT - padB);
    return `
      <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--chart-grid)" stroke-dasharray="4 4"/>
      <text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="var(--chart-text)" font-size="11" font-family="monospace">${p >= 1000 ? Math.round(p) : p.toFixed(2)}</text>
    `;
  }).join("");

  const xTicks = [0, Math.floor(series.length / 2), series.length - 1].map(i => `
    <text x="${xAt(i)}" y="${H - 6}" text-anchor="${i === 0 ? "start" : i === series.length - 1 ? "end" : "middle"}" fill="var(--chart-text)" font-size="11" font-family="monospace">${series[i].date}</text>
  `).join("");

  const svgId = `svg_${containerId}`;
  const lineId = `cl_${containerId}`;
  const dotId = `cd_${containerId}`;

  box.innerHTML = `
    <svg id="${svgId}" viewBox="0 0 ${W} ${H}" style="width:100%; height:240px; display:block; cursor:crosshair;">
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${strokeCol}" stop-opacity="${isLight ? "0.22" : "0.34"}"/>
          <stop offset="100%" stop-color="${strokeCol}" stop-opacity="0.0"/>
        </linearGradient>
      </defs>
      ${gridY}
      <polygon points="${areaPts}" fill="url(#${gradId})" />
      <polyline points="${linePts}" fill="none" stroke="${strokeCol}" stroke-width="2.2" stroke-linejoin="round" />
      ${xTicks}
      <line id="${lineId}" x1="0" y1="${padT}" x2="0" y2="${H - padB}" stroke="var(--chart-cross)" stroke-dasharray="3 3" visibility="hidden"/>
      <circle id="${dotId}" cx="0" cy="0" r="4.5" fill="${strokeCol}" stroke="#fff" stroke-width="2" visibility="hidden"/>
    </svg>
  `;

  const svg = document.getElementById(svgId);
  const crossLine = document.getElementById(lineId);
  const crossDot = document.getElementById(dotId);
  const hoverVal = document.getElementById(hoverElId);
  const last = series[series.length - 1];
  const prefix = unitLabel ? unitLabel + " " : "";
  hoverVal.textContent = `${last.date} · ${prefix}${fmtNum(last.price, digits)}`;

  svg.addEventListener("mousemove", e => {
    const rect = svg.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width * W;
    const ratio = Math.max(0, Math.min(1, (rx - padL) / (W - padL - padR)));
    const idx = Math.round(ratio * (series.length - 1));
    const pt = series[idx];
    const cx = xAt(idx), cy = yAt(pt.price);
    crossLine.setAttribute("x1", cx); crossLine.setAttribute("x2", cx); crossLine.setAttribute("visibility", "visible");
    crossDot.setAttribute("cx", cx); crossDot.setAttribute("cy", cy); crossDot.setAttribute("visibility", "visible");
    const chgFromStart = ((pt.price / series[0].price - 1) * 100).toFixed(2);
    hoverVal.textContent = `${pt.date} · ${prefix}${fmtNum(pt.price, digits)} (${Number(chgFromStart) >= 0 ? "+" : ""}${chgFromStart}%)`;
  });
  svg.addEventListener("mouseleave", () => {
    crossLine.setAttribute("visibility", "hidden");
    crossDot.setAttribute("visibility", "hidden");
  });
}

/* ---------------- TWO-ENGINE POLICY SYNERGY & CASHFLOW PLANNER ---------------- */
const SYN_SCENES = {
  medical: {
    defaultInfl: 6.5,
    horizonMin: 30,
    lbl: { sc: "2. 当前医疗险参考年保费（HKD）", tc: "2. 當前醫療險參考年保費（HKD）", en: "2. Current Annual Medical Premium (HKD)" },
    presets: [
      { v: 10000, sc: "基础自愿医保 $10k", tc: "基礎自願醫保 $10k", en: "Basic VHIS $10k" },
      { v: 22000, sc: "中高端半私家 $22k", tc: "中高端半私家 $22k", en: "Semi-Private $22k" },
      { v: 55000, sc: "高端私家房 $55k", tc: "高端私家房 $55k", en: "Private Ward $55k" }
    ],
    steps: {
      sc: [
        ["引擎 ① ｜ 前期增值积累期", "医疗保费尚在低位，自费轻松缴付；同时每年期缴 AXA 投连险，借全球一线基金复利把本金池滚大。"],
        ["转换节点 ｜ 灵活切入派息", "待 10–20 年后医疗险因年龄与通胀爬升至高位，通过 AXA 平台将仓位切换至稳健高息派息基金。"],
        ["引擎 ② ｜ 后期分红承接期", "用「增值放大后的本金池」持续产生派息现金流，大幅缓释续保压力，同时尽量保留账户本金资产。"]
      ],
      tc: [
        ["引擎 ① ｜ 前期增值累積期", "醫療保費尚處低位，自費輕鬆繳付；同時每年期繳 AXA 投連險，借環球一線基金複利滾大本金池。"],
        ["轉換節點 ｜ 靈活切入派息", "待 10–20 年後醫療險隨年齡與通脹爬升至高位，透過 AXA 平台轉換至穩健高息派息基金。"],
        ["引擎 ② ｜ 後期分紅承接期", "以「增值放大後的本金池」持續產生派息現金流，大幅緩釋續保壓力，同時盡量保留帳戶本金資產。"]
      ],
      en: [
        ["Engine 1 · Capital Growth", "Pay affordable early medical premiums out of pocket while funding an AXA ILAS annually into global growth/balanced funds."],
        ["Lifecycle Switch", "As age-band pricing and medical inflation push renewals higher, switch flexibly within AXA toward income-distributing sleeves."],
        ["Engine 2 · Dividend Offset", "Recurring payouts from your enlarged capital pool cushion annual renewal bills while aiming to preserve principal."]
      ]
    }
  },
  cilife: {
    defaultInfl: 0.0,
    horizonMin: 25,
    lbl: { sc: "2. 危疾 / 人寿固定年缴保费（HKD）", tc: "2. 危疾 / 人壽固定年繳保費（HKD）", en: "2. Annual CI / Life Policy Premium (HKD)" },
    presets: [
      { v: 25000, sc: "常规危疾 $25k", tc: "常規危疾 $25k", en: "Standard CI $25k" },
      { v: 50000, sc: "家庭组合 $50k", tc: "家庭組合 $50k", en: "Family Pack $50k" },
      { v: 100000, sc: "高额人寿 $100k", tc: "高額人壽 $100k", en: "High-Sum Life $100k" }
    ],
    steps: {
      sc: [
        ["引擎 ① ｜ 黄金收入期滚雪球", "前期靠主动收入缴交固定危疾/人寿保费，同时同步供款 AXA 投连险，靠全球基金增值厚植底仓。"],
        ["转换节点 ｜ 开启以息养保单", "中后期切换至安盛稳健派息基金池，让投连险每期派息接棒分担刚性保费支出。"],
        ["引擎 ② ｜ 供满后无缝转养老", "待危疾/人寿保单供款期满后，已放大的投连险本金与派息流直接转为您的退休被动收入。"]
      ],
      tc: [
        ["引擎 ① ｜ 黃金收入期滾雪球", "前期靠主動收入繳交固定危疾/人壽保費，同時供款 AXA 投連險，以環球基金增值厚植底倉。"],
        ["轉換節點 ｜ 開啟以息養保單", "中後期切換至安盛穩健派息基金池，讓投連險派息接棒分擔剛性保費支出。"],
        ["引擎 ② ｜ 供滿後無縫轉養老", "待危疾/人壽供款期滿後，已放大的投連險本金與派息流直接轉為您的退休被動收入。"]
      ],
      en: [
        ["Engine 1 · Build the Base", "Cover fixed CI/Life premiums during peak earning years while compounding an AXA ILAS capital sleeve alongside."],
        ["Income Handover", "Mid-way through the payment term, transition into AXA income funds so recurring dividends help shoulder fixed bills."],
        ["Engine 2 · Seamless Retirement", "Once protection policies are paid up, your enlarged ILAS capital and cashflow pivot directly into retirement income."]
      ]
    }
  },
  retire: {
    defaultInfl: 2.5,
    horizonMin: 30,
    lbl: { sc: "2. 期望退休后年度现金流补充（HKD）", tc: "2. 期望退休後年度現金流補充（HKD）", en: "2. Target Annual Retirement Supplement (HKD)" },
    presets: [
      { v: 60000, sc: "每月 $5k 补充", tc: "每月 $5k 補充", en: "$5k/mo Boost" },
      { v: 120000, sc: "每月 $10k 品质", tc: "每月 $10k 品質", en: "$10k/mo Comfort" },
      { v: 240000, sc: "每月 $20k 自由", tc: "每月 $20k 自由", en: "$20k/mo Freedom" }
    ],
    steps: {
      sc: [
        ["引擎 ① ｜ 职场复利放大本金", "在 20–50 岁工作期坚持每年期缴供款，借全球股债平衡与成长基金抵御通胀、做大养老底池。"],
        ["转换节点 ｜ 退休前切换收息", "临近退休节点时，在 AXA 平台一键转入稳健派息债基与高息股基，告别看天吃饭。"],
        ["引擎 ② ｜ 月月派息发退休工资", "按月领取派息应对退休日常开支，避免熊市被迫低位赎回份额，本金留存可控传承。"]
      ],
      tc: [
        ["引擎 ① ｜ 職場複利放大本金", "於 20–50 歲工作期堅持每年期繳供款，借環球股債平衡與成長基金跑贏通脹、做大養老底池。"],
        ["轉換節點 ｜ 退休前切換收息", "臨近退休節點時，於 AXA 平台轉入穩健派息債基與高息股基，告別低位贖回壓力。"],
        ["引擎 ② ｜ 月月派息發退休糧", "按月領取派息應對日常開支，同時保留本金資產作長遠規劃與傳承。"]
      ],
      en: [
        ["Engine 1 · Career Compounding", "Contribute annually across your working years into global growth/balanced funds to outpace inflation."],
        ["Pre-Retirement Pivot", "Approaching retirement, rotate within AXA into monthly-distributing bond and dividend equity funds."],
        ["Engine 2 · Monthly Paycheck", "Draw recurring dividends to fund retirement living without selling units in market downturns."]
      ]
    }
  },
  savings: {
    defaultInfl: 0.0,
    horizonMin: 22,
    lbl: { sc: "2. 协同储蓄险年缴保费（例：多元货币储蓄险如盛利 II · HKD）", tc: "2. 協同儲蓄險年繳保費（例：多元貨幣儲蓄險如盛利 II · HKD）", en: "2. Annual Multi-Currency Savings Premium (e.g., WealthAhead II · HKD)" },
    presets: [
      { v: 40000, sc: "稳健起步 $40k/年", tc: "穩健起步 $40k/年", en: "Starter $40k/yr" },
      { v: 80000, sc: "中产传承 $80k/年", tc: "中產傳承 $80k/年", en: "Core $80k/yr" },
      { v: 160000, sc: "高净值配置 $160k/年", tc: "高淨值配置 $160k/年", en: "Private $160k/yr" }
    ],
    steps: {
      sc: [
        ["引擎 ① ｜ 投连险先蓄水、建全球资产池", "通过 AXA 投连险配置全球一线公募基金，前期积累弹性与本金规模，为家庭保单组合建立活水底座。"],
        ["引擎 ② ｜ 派息现金流辅助承接储蓄险期供", "开启安盛高息派息基金模式，用周期性派息协助分担安盛多元货币储蓄险（如现行旗舰盛利 II）的年缴期供压力。"],
        ["双单共生 ｜ 活水现金流 × 长线传承并存", "储蓄险供满后专注多元货币长线复利与跨代传承，投连险继续保留流动性与派息能力，两张安盛保单相辅相成。"]
      ],
      tc: [
        ["引擎 ① ｜ 投連險先蓄水、建環球資產池", "透過 AXA 投連險配置環球一線公募基金，前期累積彈性與本金規模，為家庭保單組合建立活水底座。"],
        ["引擎 ② ｜ 派息現金流輔助承接儲蓄險期供", "開啟安盛高息派息基金模式，以週期性派息協助分擔安盛多元貨幣儲蓄險（如現行旗艦盛利 II）的年繳期供壓力。"],
        ["雙單共生 ｜ 活水現金流 × 長線傳承並存", "儲蓄險供滿後專注多元貨幣長線複利與跨代傳承，投連險繼續保留流動性與派息能力，兩張安盛保單相輔相成。"]
      ],
      en: [
        ["Engine 1 · Build the Global ILAS Pool", "Build a flexible global mutual-fund pool inside AXA ILAS early on to create a liquid capital and income base."],
        ["Engine 2 · Co-Fund Multi-Currency Savings", "Activate AXA dividend sleeves so ongoing distributions help cushion annual premiums on an AXA multi-currency savings plan (e.g., flagship WealthAhead II)."],
        ["Dual-Policy Harmony · Cashflow + Legacy", "Once the savings plan is paid up, it compounds for multi-currency legacy while your ILAS keeps delivering flexible liquidity and income—working together rather than competing."]
      ]
    }
  },
  edu: {
    defaultInfl: 4.0,
    horizonMin: 22,
    lbl: { sc: "2. 未来目标年度开支 / 教育金（HKD）", tc: "2. 未來目標年度開支 / 教育金（HKD）", en: "2. Target Annual Education / Goal Outflow (HKD)" },
    presets: [
      { v: 80000, sc: "国际教育 $80k", tc: "國際教育 $80k", en: "Schooling $80k" },
      { v: 180000, sc: "海外升学 $180k", tc: "海外升學 $180k", en: "Overseas Uni $180k" },
      { v: 300000, sc: "顶尖名校 $300k", tc: "頂尖名校 $300k", en: "Top Global $300k" }
    ],
    steps: {
      sc: [
        ["引擎 ① ｜ 提早 10+ 年全球积累", "在目标开支到来前 10–15 年每年定投，利用时间与全球基金增值放大专款账户。"],
        ["转换节点 ｜ 临近支取降波收息", "在升学或大额支取前切换至低波派息债基，锁定前期增值成果、防范突发暴跌。"],
        ["引擎 ② ｜ 派息分担开支留余量", "用派息持续补贴年度学费或定制开支，完成后剩余本金可继续滚存作未来支持。"]
      ],
      tc: [
        ["引擎 ① ｜ 提早 10+ 年環球累積", "於目標開支前 10–15 年每年定投，善用時間與環球基金增值放大專款帳戶。"],
        ["轉換節點 ｜ 臨近支取降波收息", "於升學或大額支取前切換至低波派息債基，鎖定前期增值成果、防範突發回撤。"],
        ["引擎 ② ｜ 派息補貼開支留餘量", "以派息持續補貼年度學費或自訂開支，完成後剩餘本金可繼續滾存支援未來。"]
      ],
      en: [
        ["Engine 1 · Early Global Accumulation", "Fund annually 10–15 years ahead of tuition or milestone outlays so compounding does the heavy lifting."],
        ["De-Risk Into Income", "Before withdrawals begin, shift toward lower-volatility income bond funds to shield accumulated gains."],
        ["Engine 2 · Cashflow Subsidy", "Use steady distributions to cushion annual outlays while preserving surplus capital for future goals."]
      ]
    }
  }
};

function setSynScene(sceneId) {
  const cfg = SYN_SCENES[sceneId] || SYN_SCENES.medical;
  state.synergy.scene = sceneId;
  state.synergy.baseInfl = cfg.defaultInfl;
  state.synergy.targetUserEdited = false;
  state.synergy.switchUserEdited = false;
  state.synergy.savingsAgeUserEdited = false;
  state.synergy.targetAnnual = cfg.presets[0].v;
  if (sceneId === "medical") {
    state.synergy.targetAnnual = state.synergy.age < 30 ? 6000 : (state.synergy.age < 40 ? 10000 : 18000);
  }
  if (sceneId === "savings") {
    state.synergy.savingsAge = state.synergy.age;
    const slSav = document.getElementById("synSlSavAge");
    if (slSav) { slSav.min = String(state.synergy.age); slSav.value = String(state.synergy.savingsAge); }
  }
  if (!state.synergy.switchUserEdited) {
    state.synergy.switchYears = sceneId === "retire"
      ? Math.max(8, Math.min(25, 60 - state.synergy.age))
      : sceneId === "savings"
      ? (state.synergy.payMode === "lump" ? 0 : 3)
      : (state.synergy.age < 30 ? 18 : (state.synergy.age < 40 ? 12 : 10));
  }
  ["medical", "cilife", "savings", "retire", "edu"].forEach(k => {
    const id = k === "medical" ? "synScMedical" : k === "cilife" ? "synScCiLife" : k === "savings" ? "synScSavings" : k === "retire" ? "synScRetire" : "synScEdu";
    document.getElementById(id)?.classList.toggle("active", k === sceneId);
  });
  const slInfl = document.getElementById("synSlInfl");
  if (slInfl) slInfl.value = String(state.synergy.baseInfl);
  const slSw = document.getElementById("synSlSwitch");
  if (slSw) slSw.value = String(state.synergy.switchYears);
  const inT = document.getElementById("synInTarget");
  if (inT) inT.value = String(state.synergy.targetAnnual);
  renderPolicySynergy();
}

function onSynSavAgeInput(raw) {
  const minA = state.synergy.age;
  const sa = Math.max(minA, Math.min(65, Math.round(Number(raw) || minA)));
  state.synergy.savingsAge = sa;
  state.synergy.savingsAgeUserEdited = true;
  if (!state.synergy.switchUserEdited && state.synergy.scene === "savings") {
    const gap = Math.max(0, sa - minA);
    state.synergy.switchYears = gap > 0 ? gap : (state.synergy.payMode === "lump" ? 0 : 3);
    const slSw = document.getElementById("synSlSwitch");
    if (slSw) slSw.value = String(state.synergy.switchYears);
  }
  renderPolicySynergy();
}

function applySynSavAgeOffset(offsetYrs) {
  const sa = Math.min(65, state.synergy.age + offsetYrs);
  const slSav = document.getElementById("synSlSavAge");
  if (slSav) slSav.value = String(sa);
  state.synergy.switchUserEdited = false;
  onSynSavAgeInput(sa);
}

function setSynSavPayYears(yrs) {
  state.synergy.savingsPayYears = yrs === 5 ? 5 : 10;
  document.getElementById("btnSynSav5Y")?.classList.toggle("active", state.synergy.savingsPayYears === 5);
  document.getElementById("btnSynSav10Y")?.classList.toggle("active", state.synergy.savingsPayYears === 10);
  renderPolicySynergy();
}

function setSynStress(factor) {
  state.synergy.stress = factor < 1 ? 0.75 : 1.0;
  document.getElementById("btnSynBase")?.classList.toggle("active", state.synergy.stress >= 1);
  document.getElementById("btnSynStress")?.classList.toggle("active", state.synergy.stress < 1);
  renderPolicySynergy();
}

function applySynAgePreset(age) {
  const sl = document.getElementById("synSlAge");
  if (sl) sl.value = String(age);
  onSynAgeInput(age);
}

function onSynAgeInput(raw) {
  const age = Math.max(18, Math.min(60, Math.round(Number(raw) || 35)));
  const prevGap = Math.max(0, (state.synergy.savingsAge || age) - state.synergy.age);
  state.synergy.age = age;
  if (!state.synergy.savingsAgeUserEdited) {
    state.synergy.savingsAge = age;
  } else {
    state.synergy.savingsAge = Math.min(65, Math.max(age, age + prevGap));
  }
  const slSav = document.getElementById("synSlSavAge");
  if (slSav) { slSav.min = String(age); slSav.value = String(state.synergy.savingsAge); }
  if (!state.synergy.targetUserEdited && state.synergy.scene === "medical") {
    state.synergy.targetAnnual = age < 30 ? 6000 : (age < 40 ? 10000 : 18000);
    const inT = document.getElementById("synInTarget");
    if (inT) inT.value = String(state.synergy.targetAnnual);
  }
  if (!state.synergy.switchUserEdited) {
    if (state.synergy.scene === "savings") {
      const gap = Math.max(0, state.synergy.savingsAge - age);
      state.synergy.switchYears = gap > 0 ? gap : (state.synergy.payMode === "lump" ? 0 : 3);
    } else {
      state.synergy.switchYears = state.synergy.scene === "retire"
        ? Math.max(8, Math.min(25, 60 - age))
        : (age < 30 ? 18 : (age < 40 ? 12 : 10));
    }
    const slSw = document.getElementById("synSlSwitch");
    if (slSw) slSw.value = String(state.synergy.switchYears);
  }
  [25, 35, 45].forEach(p => document.getElementById("synAge" + p)?.classList.toggle("active", age === p));
  renderPolicySynergy();
}

function onSynTargetInput(raw) {
  const v = Math.max(2000, Math.min(1000000, Math.round(Number(raw) || 10000)));
  state.synergy.targetAnnual = v;
  state.synergy.targetUserEdited = true;
  renderPolicySynergy();
}

function setSynTargetVal(v) {
  state.synergy.targetAnnual = v;
  state.synergy.targetUserEdited = true;
  const inT = document.getElementById("synInTarget");
  if (inT) inT.value = String(v);
  renderPolicySynergy();
}

function setSynPayMode(mode) {
  state.synergy.payMode = mode === "lump" ? "lump" : "regular";
  document.getElementById("btnSynRegular")?.classList.toggle("active", state.synergy.payMode === "regular");
  document.getElementById("btnSynLump")?.classList.toggle("active", state.synergy.payMode === "lump");
  const rRow = document.getElementById("synRegularRow");
  const lRow = document.getElementById("synLumpRow");
  if (rRow) rRow.style.display = state.synergy.payMode === "regular" ? "flex" : "none";
  if (lRow) lRow.style.display = state.synergy.payMode === "lump" ? "flex" : "none";
  if (state.synergy.scene === "savings" && !state.synergy.switchUserEdited) {
    const gap = Math.max(0, (state.synergy.savingsAge || state.synergy.age) - state.synergy.age);
    state.synergy.switchYears = gap > 0 ? gap : (state.synergy.payMode === "lump" ? 0 : 3);
    const slSw = document.getElementById("synSlSwitch");
    if (slSw) slSw.value = String(state.synergy.switchYears);
  }
  renderPolicySynergy();
}

function onSynAnnualInput(raw) {
  const v = Math.max(6000, Math.min(5000000, Math.round(Number(raw) || 36000)));
  state.synergy.annualContrib = v;
  renderPolicySynergy();
}

function onSynPayYearsChange(raw) {
  state.synergy.payYears = Math.max(5, Math.min(25, Math.round(Number(raw) || 10)));
  renderPolicySynergy();
}

function onSynLumpInput(raw) {
  const v = Math.max(50000, Math.min(50000000, Math.round(Number(raw) || 250000)));
  state.synergy.lumpSum = v;
  renderPolicySynergy();
}

function setSynLumpVal(v) {
  state.synergy.lumpSum = v;
  const inp = document.getElementById("synInLump");
  if (inp) inp.value = String(v);
  renderPolicySynergy();
}

function onSynGrowthInput(raw) {
  state.synergy.growthGross = Math.max(3.0, Math.min(11.0, Number(raw) || 7.5));
  renderPolicySynergy();
}

function onSynDivInput(raw) {
  state.synergy.divGross = Math.max(3.0, Math.min(10.5, Number(raw) || 7.5));
  renderPolicySynergy();
}

function onSynSwitchInput(raw) {
  const n = Number(raw);
  state.synergy.switchYears = Math.max(0, Math.min(25, Number.isFinite(n) ? Math.round(n) : 12));
  state.synergy.switchUserEdited = true;
  renderPolicySynergy();
}

function onSynInflInput(raw) {
  state.synergy.baseInfl = Math.max(0, Math.min(9.0, Number(raw) || 0));
  renderPolicySynergy();
}

function onSynFeeInput(raw) {
  state.synergy.feeRate = Math.max(0.8, Math.min(2.2, Number(raw) || 1.35));
  renderPolicySynergy();
}

function toggleSynAdvanced() {
  state.synergy.advOpen = !state.synergy.advOpen;
  const box = document.getElementById("synAdvBox");
  const arr = document.getElementById("synAdvArrow");
  if (box) box.style.display = state.synergy.advOpen ? "grid" : "none";
  if (arr) arr.textContent = state.synergy.advOpen ? "▴" : "▾";
}

function syncSynRatesFromAxa() {
  const all = getCurrentPlanFundsScored().filter(f => f.is_active);
  // Engine 2: Prefer active Portfolio Simulator weighted dividend yield if > 0; else Top 5 official income funds in current plan
  let divRate = 7.5;
  const chosen = (state.compareList || []).map(id => all.find(f => f.fund_id === id)).filter(Boolean);
  if (chosen.length >= 2) {
    const nw = getNormalizedSimWeights();
    const simY = chosen.reduce((s, f) => s + (nw[f.fund_id] || 0) * ((f.metrics?.div_yield_12m ?? f.div_yield_12m) || 0), 0);
    if (simY >= 3.0) divRate = simY;
  }
  if (divRate === 7.5) {
    const incTop = all.filter(f => ((f.metrics?.div_yield_12m ?? f.div_yield_12m) || 0) >= 4.0).slice(0, 5);
    if (incTop.length) {
      divRate = incTop.reduce((s, f) => s + ((f.metrics?.div_yield_12m ?? f.div_yield_12m) || 0), 0) / incTop.length;
    }
  }
  // Engine 1: Verified balanced/growth flagship 1Y Total Return median/mean capped prudently at [5.5%, 10.0%]
  const growthPool = all.filter(f => f.metrics?.verified_history && f.metrics.ret_1y > 2 && ["us_eq", "global_eq", "multi", "tech", "bond"].includes(f.sector_code)).slice(0, 8);
  let gRate = 7.5;
  if (growthPool.length) {
    gRate = growthPool.reduce((s, f) => s + f.metrics.ret_1y, 0) / growthPool.length;
  }
  state.synergy.growthGross = Math.round(Math.max(5.0, Math.min(10.0, gRate)) * 2) / 2;
  state.synergy.divGross = Math.round(Math.max(4.5, Math.min(10.0, divRate)) * 2) / 2;
  const slG = document.getElementById("synSlGrowth");
  const slD = document.getElementById("synSlDiv");
  if (slG) slG.value = String(state.synergy.growthGross);
  if (slD) slD.value = String(state.synergy.divGross);
  renderPolicySynergy();
  showToast(pick({
    sc: `已同步当前 AXA 计划真实池参考率：前期增值 ${state.synergy.growthGross.toFixed(1)}% · 后期派息 ${state.synergy.divGross.toFixed(1)}%`,
    tc: `已同步當前 AXA 計劃真實池參考率：前期增值 ${state.synergy.growthGross.toFixed(1)}% · 後期派息 ${state.synergy.divGross.toFixed(1)}%`,
    en: `Synced from active AXA plan: Growth ${state.synergy.growthGross.toFixed(1)}% · Dividend ${state.synergy.divGross.toFixed(1)}%`
  }));
}

function computePolicySynergyProjection(cfg) {
  const a0 = cfg.age;
  const horizon = Math.max(25, Math.min(42, Math.max(68 - a0, cfg.switchYears + 15)));
  const rAccNet = Math.max(0, (cfg.growthGross * cfg.stress - cfg.feeRate) / 100);
  const yDistNet = Math.max(0, (cfg.divGross * cfg.stress - cfg.feeRate) / 100);
  const gNav = cfg.stress < 1 ? -0.005 : 0.005;
  const gBase = cfg.baseInfl / 100;

  let V = cfg.payMode === "lump" ? cfg.lumpSum : 0;
  let E = cfg.targetAnnual;
  let totalPaid = cfg.payMode === "lump" ? cfg.lumpSum : 0;
  let cumExp = 0;
  let cumOff = 0;
  let switchVal = V;

  // Optional traditional savings reference trajectory (non-guaranteed ~4.0% net IRR, low early liquidity before yr 12)
  let Vsav = cfg.payMode === "lump" ? cfg.lumpSum : 0;
  const savRate = cfg.stress < 1 ? 0.030 : 0.042;

  const rows = [];
  for (let t = 1; t <= horizon; t++) {
    const age = a0 + t;
    let rE = gBase;
    if (cfg.scene === "medical") {
      rE = age < 45 ? Math.max(0, gBase - 0.01) : (age < 60 ? gBase + 0.005 : (age < 75 ? gBase + 0.01 : Math.max(0.035, gBase - 0.02)));
    }
    E = t === 1 ? cfg.targetAnnual : E * (1 + rE);
    // For CI/Life fixed premium mode (20Y) or Savings co-funding window (independent start age & 5Y/10Y pay term)
    const savStartT = Math.max(1, (cfg.savingsAge || a0) - a0 + 1);
    const savEndT = savStartT + (cfg.savingsPayYears || 10) - 1;
    const activeExp = (cfg.scene === "cilife" && t > 20)
      ? 0
      : (cfg.scene === "savings")
      ? (t >= savStartT && t <= savEndT ? E : 0)
      : E;
    const C = (cfg.payMode === "regular" && t <= cfg.payYears) ? cfg.annualContrib : 0;
    totalPaid += C;

    // Savings reference line
    let savDiv = 0;
    if (t <= Math.max(12, cfg.switchYears + 2)) {
      Vsav = (Vsav + C) * (1 + savRate * 0.85);
    } else {
      savDiv = Vsav * savRate;
      Vsav = (Vsav + C) + Math.max(0, savDiv - activeExp);
    }

    let D = 0;
    let off = 0;
    if (t <= cfg.switchYears) {
      V = (V + C) * (1 + rAccNet);
      if (t === cfg.switchYears) switchVal = V;
    } else {
      D = V * yDistNet;
      off = Math.min(activeExp, D);
      V = (V + C) * (1 + gNav) + Math.max(0, D - activeExp);
    }
    const oop = Math.max(0, activeExp - off);
    cumExp += activeExp;
    cumOff += off;
    const covPct = activeExp > 0 ? (D / activeExp) * 100 : (D > 0 ? 100 : 0);
    rows.push({ t, age, exp: activeExp, div: D, off, oop, covPct, val: V, savDiv });
  }

  // Key benchmark year: 5 years after switching to income (or last active obligation year)
  const postRows = rows.filter(r => r.t > cfg.switchYears && r.exp > 0);
  const keyRow = postRows[Math.min(4, Math.max(0, postRows.length - 1))] || rows[rows.length - 1];
  const avgCovPost10 = postRows.slice(0, 10).length
    ? postRows.slice(0, 10).reduce((s, r) => s + Math.min(100, r.covPct), 0) / postRows.slice(0, 10).length
    : 0;
  const noGrowthDiv = totalPaid * yDistNet;
  const noGrowthCovKey = keyRow && keyRow.exp > 0 ? (noGrowthDiv / keyRow.exp) * 100 : 0;
  const ampRatio = totalPaid > 0 ? switchVal / totalPaid : 1;

  return {
    a0,
    endAge: a0 + horizon,
    horizon,
    rAccNet: rAccNet * 100,
    yDistNet: yDistNet * 100,
    totalPaid,
    switchAge: a0 + cfg.switchYears,
    switchVal,
    ampRatio,
    noGrowthDiv,
    noGrowthCovKey,
    keyRow,
    avgCovPost10,
    cumExp,
    cumOff,
    endVal: rows[rows.length - 1]?.val || 0,
    rows
  };
}

function drawPolicySynergyChart(proj, showSavingsRef) {
  const box = document.getElementById("synSvgChartBox");
  const rangeEl = document.getElementById("synChartRangeInfo");
  const hoverEl = document.getElementById("synChartHoverVal");
  const legEl = document.getElementById("synChartLegend");
  if (!box || !proj || !proj.rows.length) return;

  const isLight = state.theme === "light";
  const rows = proj.rows;
  const W = 820, H = 242, padL = 58, padR = 16, padT = 18, padB = 28;
  // Scale Y-axis around actual target expenses (never crushed by late-year compounding dividends!)
  const maxExp = Math.max(10000, ...rows.map(r => r.exp));
  const activeDivs = rows.filter(r => r.exp > 0).map(r => r.div);
  const maxRelevantDiv = activeDivs.length ? Math.min(maxExp * 1.38, Math.max(...activeDivs)) : maxExp;
  const maxSav = showSavingsRef ? Math.min(maxExp * 1.38, Math.max(0, ...rows.map(r => r.savDiv))) : 0;
  const maxY = Math.max(maxExp * 1.28, maxRelevantDiv * 1.12, maxSav * 1.12);

  const xOf = (i) => padL + (i / Math.max(1, rows.length - 1)) * (W - padL - padR);
  const yOf = (v) => padT + (1 - Math.min(maxY, Math.max(0, v)) / maxY) * (H - padT - padB);

  const expLine = rows.map((r, i) => `${xOf(i).toFixed(1)},${yOf(r.exp).toFixed(1)}`).join(" ");
  const oopLine = rows.map((r, i) => `${xOf(i).toFixed(1)},${yOf(r.oop).toFixed(1)}`).join(" ");
  // Subtle green dividend line during active expense / payout phase (clamped smoothly to chart top)
  const divPts = rows
    .map((r, i) => r.div > 0 ? `${xOf(i).toFixed(1)},${yOf(Math.min(maxY * 0.98, r.div)).toFixed(1)}` : null)
    .filter(Boolean);
  const divLine = divPts.length >= 2 ? divPts.join(" ") : "";
  const savLine = showSavingsRef ? rows.map((r, i) => `${xOf(i).toFixed(1)},${yOf(r.savDiv).toFixed(1)}`).join(" ") : "";

  // Gold offset band between total expenditure (top) and net out-of-pocket (bottom)
  const topPts = rows.map((r, i) => `${xOf(i).toFixed(1)},${yOf(r.exp).toFixed(1)}`);
  const botPts = rows.slice().reverse().map((r, ri) => {
    const i = rows.length - 1 - ri;
    return `${xOf(i).toFixed(1)},${yOf(r.oop).toFixed(1)}`;
  });
  const offsetPoly = [...topPts, ...botPts].join(" ");

  const swIdx = state.synergy.switchYears <= 0 ? 0 : Math.min(rows.length - 1, Math.max(0, state.synergy.switchYears - 1));
  const swX = xOf(swIdx);

  const gridStroke = isLight ? "rgba(15,23,42,0.08)" : "rgba(148,163,184,0.12)";
  const axisTxt = isLight ? "#64748b" : "#94a3b8";
  const expCol = isLight ? "#e11d48" : "#fb7185";
  const oopCol = isLight ? "#00008f" : "#38bdf8";
  const divCol = isLight ? "#059669" : "#34d399";
  const goldFill = isLight ? "rgba(217,119,6,0.20)" : "rgba(245,158,11,0.26)";

  // Compute centered status badge inside shaded offset band when 100% covered during active expense window
  const covActiveIdxs = rows.map((r, i) => (r.exp > 0 && r.off > 0) ? i : -1).filter(i => i >= 0);
  let fullCovBadge = "";
  if (covActiveIdxs.length >= 2) {
    const midI = covActiveIdxs[Math.floor(covActiveIdxs.length / 2)];
    const midR = rows[midI];
    const allFull = covActiveIdxs.every(i => rows[i].oop <= 1);
    const bx = xOf(midI);
    const by = (yOf(midR.exp) + yOf(midR.oop)) / 2;
    const badgeTxt = allFull
      ? pick({ sc: "✓ 派息 100% 全额承接 · 净自付 $0", tc: "✓ 派息 100% 全額承接 · 淨自付 $0", en: "✓ 100% Covered · Net OOP $0" })
      : pick({ sc: `派息承接 ${Math.round(midR.covPct)}%`, tc: `派息承接 ${Math.round(midR.covPct)}%`, en: `${Math.round(midR.covPct)}% Offset` });
    const pillBg = allFull ? (isLight ? "rgba(5,150,105,0.14)" : "rgba(16,185,129,0.22)") : (isLight ? "rgba(217,119,6,0.14)" : "rgba(245,158,11,0.22)");
    const pillClr = allFull ? divCol : (isLight ? "#b45309" : "#fbbf24");
    const bw = Math.max(118, badgeTxt.length * 9.5);
    const clampedBx = Math.max(padL + bw / 2 + 6, Math.min(W - padR - bw / 2 - 6, bx));
    fullCovBadge = `
      <rect x="${(clampedBx - bw / 2).toFixed(1)}" y="${(by - 12).toFixed(1)}" width="${bw.toFixed(1)}" height="22" rx="11" fill="${pillBg}" stroke="${pillClr}" stroke-opacity="0.45" stroke-width="1" />
      <text x="${clampedBx.toFixed(1)}" y="${(by + 3).toFixed(1)}" fill="${pillClr}" font-size="11" font-weight="700" text-anchor="middle">${badgeTxt}</text>
    `;
  }

  const yTicks = [0, 0.5, 1].map(f => {
    const v = f * maxY;
    const y = yOf(v);
    const lbl = v >= 1000000 ? `${(v / 1000000).toFixed(1)}M` : `${Math.round(v / 1000)}k`;
    return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="${gridStroke}" stroke-dasharray="3,4" />
            <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" fill="${axisTxt}" font-size="10.5" text-anchor="end" font-family="ui-monospace,monospace">${lbl}</text>`;
  }).join("");

  const xIndices = [0, swIdx, Math.floor((swIdx + rows.length - 1) / 2), rows.length - 1]
    .filter((v, i, a) => a.indexOf(v) === i);
  const xTicks = xIndices.map(idx => {
    const x = xOf(idx);
    const lbl = pick({ sc: `${rows[idx].age}岁`, tc: `${rows[idx].age}歲`, en: `Age ${rows[idx].age}` });
    return `<text x="${x.toFixed(1)}" y="${H - 7}" fill="${axisTxt}" font-size="10.5" text-anchor="${idx === 0 ? "start" : idx === rows.length - 1 ? "end" : "middle"}" font-family="ui-monospace,monospace">${lbl}</text>`;
  }).join("");

  const swLbl = state.synergy.switchYears <= 0
    ? pick({ sc: `${proj.a0}岁即投即派`, tc: `${proj.a0}歲即投即派`, en: `Immediate Payout (Age ${proj.a0})` })
    : pick({ sc: `${proj.switchAge}岁切入派息`, tc: `${proj.switchAge}歲切入派息`, en: `Switch Age ${proj.switchAge}` });

  if (rangeEl) {
    rangeEl.textContent = pick({
      sc: `${proj.a0} 岁 → ${proj.endAge} 岁（共 ${proj.horizon} 年模拟 · HKD）`,
      tc: `${proj.a0} 歲 → ${proj.endAge} 歲（共 ${proj.horizon} 年模擬 · HKD）`,
      en: `Age ${proj.a0} → ${proj.endAge} (${proj.horizon}Y Projection · HKD)`
    });
  }
  if (legEl) {
    legEl.innerHTML = `
      <span><span class="legend-dot" style="background:${expCol};"></span>${pick({ sc: "无投连险年支出", tc: "無投連險年支出", en: "Unfunded Outflow" })}</span>
      <span><span class="legend-dot" style="background:${divCol};"></span>${pick({ sc: "投连险年派息", tc: "投連險年派息", en: "ILAS Annual Dividend" })}</span>
      <span><span class="legend-dot" style="background:#f59e0b; height:8px; border-radius:2px;"></span>${pick({ sc: "派息承接面积", tc: "派息承接面積", en: "Dividend Offset" })}</span>
      <span><span class="legend-dot" style="background:${oopCol};"></span>${pick({ sc: "实际净自付余额", tc: "實際淨自付餘額", en: "Net Out-of-Pocket" })}</span>
      ${showSavingsRef ? `<span><span class="legend-dot" style="background:#94a3b8;"></span>${pick({ sc: "传统储蓄险参考派息", tc: "傳統儲蓄險參考派息", en: "Savings Plan Ref" })}</span>` : ""}
    `;
  }

  box.innerHTML = `
    <svg id="synChartSvg" viewBox="0 0 ${W} ${H}" style="width:100%; height:100%; display:block; touch-action:pan-y;">
      ${yTicks}
      ${xTicks}
      <polygon points="${offsetPoly}" fill="${goldFill}" />
      ${fullCovBadge}
      <line x1="${swX.toFixed(1)}" y1="${padT}" x2="${swX.toFixed(1)}" y2="${H - padB}" stroke="#f59e0b" stroke-width="1.3" stroke-dasharray="4,4" opacity="0.85" />
      <text x="${Math.min(W - 110, Math.max(padL + 6, swX + 5)).toFixed(1)}" y="${padT + 12}" fill="#f59e0b" font-size="10.5" font-weight="700">${swLbl}</text>
      ${savLine ? `<polyline points="${savLine}" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,4" opacity="0.85" />` : ""}
      ${divLine ? `<polyline points="${divLine}" fill="none" stroke="${divCol}" stroke-width="1.8" stroke-dasharray="3,3" stroke-linejoin="round" opacity="0.9" />` : ""}
      <polyline points="${expLine}" fill="none" stroke="${expCol}" stroke-width="2" stroke-dasharray="5,3" stroke-linejoin="round" />
      <polyline points="${oopLine}" fill="none" stroke="${oopCol}" stroke-width="2.5" stroke-linejoin="round" />
      <line id="synCrossX" x1="0" y1="${padT}" x2="0" y2="${H - padB}" stroke="${axisTxt}" stroke-width="1" stroke-dasharray="3,3" opacity="0" />
      <circle id="synDotE" cx="0" cy="0" r="4" fill="${expCol}" stroke="#fff" stroke-width="1.4" opacity="0" />
      <circle id="synDotO" cx="0" cy="0" r="4.5" fill="${oopCol}" stroke="#fff" stroke-width="1.5" opacity="0" />
      <rect id="synHitRect" x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" fill="transparent" style="cursor:crosshair;" />
    </svg>
  `;

  const updateHover = (idx) => {
    const r = rows[idx];
    if (!hoverEl || !r) return;
    hoverEl.textContent = pick({
      sc: `${r.age}岁 · 目标支出 $${fmtNum(r.exp, 0)} · 派息承接 $${fmtNum(r.off, 0)} (${Math.min(100, r.covPct).toFixed(0)}%) · 净自付 $${fmtNum(r.oop, 0)} · 账户 $${fmtNum(r.val, 0)}`,
      tc: `${r.age}歲 · 目標支出 $${fmtNum(r.exp, 0)} · 派息承接 $${fmtNum(r.off, 0)} (${Math.min(100, r.covPct).toFixed(0)}%) · 淨自付 $${fmtNum(r.oop, 0)} · 帳戶 $${fmtNum(r.val, 0)}`,
      en: `Age ${r.age} · Outflow $${fmtNum(r.exp, 0)} · Offset $${fmtNum(r.off, 0)} (${Math.min(100, r.covPct).toFixed(0)}%) · Net OOP $${fmtNum(r.oop, 0)} · Acct $${fmtNum(r.val, 0)}`
    });
  };
  const firstActiveIdx = rows.findIndex(r => r.exp > 0 && r.t > state.synergy.switchYears);
  const defIdx = firstActiveIdx >= 0
    ? Math.min(rows.length - 1, firstActiveIdx + Math.min(2, Math.max(0, Math.floor(((state.synergy.scene === "savings" ? state.synergy.savingsPayYears : 6) - 1) / 2))))
    : Math.min(rows.length - 1, Math.max(0, state.synergy.switchYears + 2));
  updateHover(defIdx);

  const svg = document.getElementById("synChartSvg");
  const hit = document.getElementById("synHitRect");
  const crossX = document.getElementById("synCrossX");
  const dotE = document.getElementById("synDotE");
  const dotO = document.getElementById("synDotO");
  const onMove = (clientX) => {
    const rect = svg.getBoundingClientRect();
    const relX = (clientX - rect.left) / rect.width * W;
    const ratio = Math.max(0, Math.min(1, (relX - padL) / (W - padL - padR)));
    const idx = Math.round(ratio * (rows.length - 1));
    const r = rows[idx];
    const cx = xOf(idx);
    crossX.setAttribute("x1", cx); crossX.setAttribute("x2", cx); crossX.setAttribute("opacity", "0.75");
    dotE.setAttribute("cx", cx); dotE.setAttribute("cy", yOf(r.exp)); dotE.setAttribute("opacity", "1");
    dotO.setAttribute("cx", cx); dotO.setAttribute("cy", yOf(r.oop)); dotO.setAttribute("opacity", "1");
    updateHover(idx);
  };
  hit.addEventListener("mousemove", e => onMove(e.clientX));
  hit.addEventListener("touchmove", e => { if (e.touches[0]) onMove(e.touches[0].clientX); }, { passive: true });
  hit.addEventListener("mouseleave", () => {
    crossX.setAttribute("opacity", "0");
    dotE.setAttribute("opacity", "0");
    dotO.setAttribute("opacity", "0");
    updateHover(defIdx);
  });
}

function renderPolicySynergy() {
  const sec = document.getElementById("secPolicySynergy");
  if (!sec) return;
  const cfg = state.synergy;
  const scObj = SYN_SCENES[cfg.scene] || SYN_SCENES.medical;

  // Update dynamic labels & quick preset chips
  const lblT = document.getElementById("synLblTarget");
  if (lblT) lblT.textContent = scObj.lbl[state.lang] || scObj.lbl.sc;
  const valAge = document.getElementById("synValAge");
  if (valAge) valAge.textContent = pick({ sc: `${cfg.age} 岁`, tc: `${cfg.age} 歲`, en: `Age ${cfg.age}` });
  const valT = document.getElementById("synValTarget");
  if (valT) valT.textContent = `HK$${fmtNum(cfg.targetAnnual, 0)}/${pick({ sc: "年", tc: "年", en: "yr" })}`;

  // Toggle savings-specific start age & payment term controls
  const savBox = document.getElementById("synSavingsConfigBox");
  if (savBox) {
    savBox.style.display = cfg.scene === "savings" ? "block" : "none";
    if (cfg.scene === "savings") {
      const sa = Math.max(cfg.age, cfg.savingsAge || cfg.age);
      const valSa = document.getElementById("synValSavAge");
      if (valSa) valSa.textContent = pick({ sc: `${sa} 岁（${cfg.savingsPayYears} 年缴）`, tc: `${sa} 歲（${cfg.savingsPayYears} 年繳）`, en: `Age ${sa} (${cfg.savingsPayYears}Y)` });
      const slSav = document.getElementById("synSlSavAge");
      if (slSav) { slSav.min = String(cfg.age); slSav.value = String(sa); }
      const gap = sa - cfg.age;
      document.getElementById("synSavOff0")?.classList.toggle("active", gap === 0);
      document.getElementById("synSavOff3")?.classList.toggle("active", gap === 3);
      document.getElementById("synSavOff5")?.classList.toggle("active", gap === 5);
      document.getElementById("btnSynSav5Y")?.classList.toggle("active", cfg.savingsPayYears === 5);
      document.getElementById("btnSynSav10Y")?.classList.toggle("active", cfg.savingsPayYears === 10);
    }
  }

  const tpWrap = document.getElementById("synTargetPresets");
  if (tpWrap) {
    tpWrap.innerHTML = scObj.presets.map(p =>
      `<button type="button" class="syn-chip ${cfg.targetAnnual === p.v ? "active" : ""}" onclick="setSynTargetVal(${p.v})">${escHtml(p[state.lang] || p.sc)}</button>`
    ).join("");
  }

  const tlWrap = document.getElementById("synTimeline");
  if (tlWrap) {
    const steps = scObj.steps[state.lang] || scObj.steps.sc;
    tlWrap.innerHTML = steps.map(([k, v]) => `
      <div class="syn-step">
        <div class="syn-step-k">${escHtml(k)}</div>
        <div class="syn-step-v">${escHtml(v)}</div>
      </div>
    `).join("");
  }

  const proj = computePolicySynergyProjection(cfg);

  const valPaid = document.getElementById("synValTotalPaid");
  if (valPaid) valPaid.textContent = pick({ sc: `累计投入 HK$${fmtNum(proj.totalPaid, 0)}`, tc: `累計投入 HK$${fmtNum(proj.totalPaid, 0)}`, en: `Total HK$${fmtNum(proj.totalPaid, 0)}` });
  const monHint = document.getElementById("synMonthlyHint");
  if (monHint) monHint.textContent = pick({ sc: `(约月供 HK$${fmtNum(cfg.annualContrib / 12, 0)})`, tc: `(約月供 HK$${fmtNum(cfg.annualContrib / 12, 0)})`, en: `(~HK$${fmtNum(cfg.annualContrib / 12, 0)}/mo)` });

  const valG = document.getElementById("synValGrowth");
  if (valG) valG.textContent = `${cfg.growthGross.toFixed(1)}%`;
  const valD = document.getElementById("synValDiv");
  if (valD) valD.textContent = `${cfg.divGross.toFixed(1)}%`;
  const valSw = document.getElementById("synValSwitch");
  if (valSw) valSw.textContent = pick({ sc: `${cfg.switchYears} 年（${proj.switchAge} 岁切派息）`, tc: `${cfg.switchYears} 年（${proj.switchAge} 歲切派息）`, en: `${cfg.switchYears} yrs (Age ${proj.switchAge})` });
  const valInfl = document.getElementById("synValInfl");
  if (valInfl) valInfl.textContent = `${cfg.baseInfl.toFixed(1)}%`;
  const valFee = document.getElementById("synValFee");
  if (valFee) valFee.textContent = `${cfg.feeRate.toFixed(2)}%`;

  const feeSum = document.getElementById("synFeeSummary");
  if (feeSum) {
    const modeTag = cfg.stress < 1
      ? pick({ sc: "保守压测 ×75%", tc: "保守壓測 ×75%", en: "Stress ×75%" })
      : pick({ sc: "基准情景", tc: "基準情景", en: "Base Case" });
    feeSum.textContent = pick({
      sc: `${modeTag} · 扣减估算保单年费 ${cfg.feeRate.toFixed(2)}% 后 → 净增值 ${proj.rAccNet.toFixed(2)}% / 净派息 ${proj.yDistNet.toFixed(2)}%`,
      tc: `${modeTag} · 扣減估算保單年費 ${cfg.feeRate.toFixed(2)}% 後 → 淨增值 ${proj.rAccNet.toFixed(2)}% / 淨派息 ${proj.yDistNet.toFixed(2)}%`,
      en: `${modeTag} · Net after ${cfg.feeRate.toFixed(2)}% est. fee → Growth ${proj.rAccNet.toFixed(2)}% / Payout ${proj.yDistNet.toFixed(2)}%`
    });
  }

  const kpiEl = document.getElementById("synKpiGrid");
  if (kpiEl && proj.keyRow) {
    const kr = proj.keyRow;
    const covCap = Math.min(100, kr.covPct);
    const savePct = proj.cumExp > 0 ? Math.round((proj.cumOff / proj.cumExp) * 100) : 0;
    const cumOop = Math.max(0, proj.cumExp - proj.cumOff);
    const kpi2Title = cfg.scene === "savings"
      ? pick({ sc: `${cfg.savingsPayYears}年期供累计减轻自付`, tc: `${cfg.savingsPayYears}年期供累計減輕自付`, en: `${cfg.savingsPayYears}Y Co-Funding Offset` })
      : pick({ sc: `${proj.horizon}年累计预计减轻自付`, tc: `${proj.horizon}年累計預計減輕自付`, en: `${proj.horizon}Y Cumulative Offset` });
    kpiEl.innerHTML = `
      <div class="kpi-box">
        <div class="kpi-label">${pick({ sc: `${kr.age}岁关键期年度保费承接`, tc: `${kr.age}歲關鍵期年度保費承接`, en: `Coverage at Age ${kr.age}` })}</div>
        <div class="kpi-value mono ${covCap >= 80 ? "text-up" : ""}" style="color:${covCap >= 80 ? "var(--up)" : "var(--gold-text)"};">${kr.covPct >= 100 ? "100%+" : covCap.toFixed(1) + "%"}</div>
        <div class="sim-kpi-sub mono">${pick({ sc: `目标 $${fmtNum(kr.exp, 0)} · 派息 $${fmtNum(kr.div, 0)} · 净自付 $${fmtNum(kr.oop, 0)}`, tc: `目標 $${fmtNum(kr.exp, 0)} · 派息 $${fmtNum(kr.div, 0)} · 淨自付 $${fmtNum(kr.oop, 0)}`, en: `Bill $${fmtNum(kr.exp, 0)} · Div $${fmtNum(kr.div, 0)} · OOP $${fmtNum(kr.oop, 0)}` })}</div>
      </div>
      <div class="kpi-box">
        <div class="kpi-label">${kpi2Title}</div>
        <div class="kpi-value mono" style="color:var(--gold-text);">HK$${fmtNum(proj.cumOff, 0)}</div>
        <div class="sim-kpi-sub mono">${pick({ sc: `总保费 $${fmtNum(proj.cumExp, 0)}（分担 ${savePct}% · 仍需自付 $${fmtNum(cumOop, 0)}）`, tc: `總保費 $${fmtNum(proj.cumExp, 0)}（分擔 ${savePct}% · 仍需自付 $${fmtNum(cumOop, 0)}）`, en: `Of $${fmtNum(proj.cumExp, 0)} (${savePct}% offset · Net OOP $${fmtNum(cumOop, 0)})` })}</div>
      </div>
      <div class="kpi-box">
        <div class="kpi-label">${pick({ sc: `${proj.endAge}岁期末预估留存资产`, tc: `${proj.endAge}歲期末預估留存資產`, en: `Retained Capital (Age ${proj.endAge})` })}</div>
        <div class="kpi-value mono text-up">HK$${fmtNum(proj.endVal, 0)}</div>
        <div class="sim-kpi-sub">${pick({ sc: "不止分担支出，本金资产仍留存", tc: "不止分擔支出，本金資產仍留存", en: "Capital preserved beyond payouts" })}</div>
      </div>
    `;
  }

  const engEl = document.getElementById("synEngineBanner");
  if (engEl && proj.keyRow) {
    const kr = proj.keyRow;
    const rawNoG = Math.min(100, proj.noGrowthCovKey);
    const withG = Math.min(100, kr.covPct);
    const maxOutTip = kr.covPct < 99
      ? pick({
        sc: ` <span class="muted">（当前派息已 100% 全额抵扣，若想提高承接比例，可调高左侧「3. 投连险供款」）</span>`,
        tc: ` <span class="muted">（當前派息已 100% 全額抵扣，若想提高承接比例，可調高左側「3. 投連險供款」）</span>`,
        en: ` <span class="muted">(100% of ILAS dividends are already applied; raise ILAS contribution in #3 to lift coverage.)</span>`
      })
      : "";
    engEl.innerHTML = pick({
      sc: `<strong>双引擎协同价值（为什么增值和分红都重要）：</strong> 累计投入 <strong class="mono">HK$${fmtNum(proj.totalPaid, 0)}</strong> → 经前 ${cfg.switchYears} 年全球基金增值，${proj.switchAge} 岁切入派息时本金池滚大至 <strong class="mono" style="color:var(--blue-text);">HK$${fmtNum(proj.switchVal, 0)}（放大 ${proj.ampRatio.toFixed(2)}×）</strong>。若无前期增值仅靠原始投入分红，${kr.age} 岁仅能覆盖 <strong class="mono">${rawNoG.toFixed(0)}%</strong>；经增值放大后再切分红，覆盖率直接跃升至 <strong class="mono" style="color:var(--up);">${kr.covPct >= 100 ? "100%+" : withG.toFixed(0) + "%"}</strong>。${maxOutTip}`,
      tc: `<strong>雙引擎協同價值（點解增值同分紅都重要）：</strong> 累計投入 <strong class="mono">HK$${fmtNum(proj.totalPaid, 0)}</strong> → 經前 ${cfg.switchYears} 年環球基金增值，${proj.switchAge} 歲切入派息時本金池滾大至 <strong class="mono" style="color:var(--blue-text);">HK$${fmtNum(proj.switchVal, 0)}（放大 ${proj.ampRatio.toFixed(2)}×）</strong>。若無前期增值僅靠原始投入分紅，${kr.age} 歲僅能覆蓋 <strong class="mono">${rawNoG.toFixed(0)}%</strong>；經增值放大後再切分紅，覆蓋率直接躍升至 <strong class="mono" style="color:var(--up);">${kr.covPct >= 100 ? "100%+" : withG.toFixed(0) + "%"}</strong>。${maxOutTip}`,
      en: `<strong>Why Both Growth & Dividends Matter:</strong> Total paid <strong class="mono">HK$${fmtNum(proj.totalPaid, 0)}</strong> compounds over ${cfg.switchYears} yrs to <strong class="mono" style="color:var(--blue-text);">HK$${fmtNum(proj.switchVal, 0)} (${proj.ampRatio.toFixed(2)}×)</strong> by Age ${proj.switchAge}. Without early capital growth, dividends on raw principal would only cover <strong class="mono">${rawNoG.toFixed(0)}%</strong> at Age ${kr.age} — with Engine 1 enlarging the pool first, coverage jumps to <strong class="mono" style="color:var(--up);">${kr.covPct >= 100 ? "100%+" : withG.toFixed(0) + "%"}</strong>.${maxOutTip}`
    });
  }

  const showSav = document.getElementById("chkSynSavingsRef")?.checked ?? false;
  drawPolicySynergyChart(proj, showSav);
}

function jumpToAxaGoal(goal) {
  selectClientGoal(goal);
  setFundsSubView("picks");
  showToast(pick({
    sc: goal === "income" ? "已为您筛选最适合「以息承接保费」的 AXA 稳健高息 Top 6" : "已为您切换至「攻守平衡」AXA 前期增值核心 Top 6",
    tc: goal === "income" ? "已為您篩選最適合「以息承接保費」的 AXA 穩健高息 Top 6" : "已為您切換至「攻守平衡」AXA 前期增值核心 Top 6",
    en: goal === "income" ? "Filtered to AXA Top 6 Steady Income dividend funds" : "Switched to AXA Core Balanced accumulation Top 6"
  }));
}

function openWechatForSynergy() {
  const cfg = state.synergy;
  const proj = computePolicySynergyProjection(cfg);
  const sceneName = pick({
    sc: cfg.scene === "medical" ? "自愿医保/医疗险续保" : cfg.scene === "cilife" ? "危疾/人寿保费接棒" : cfg.scene === "savings" ? "储蓄险期供协同" : cfg.scene === "retire" ? "退休被动现金流" : "教育金/定制目标",
    tc: cfg.scene === "medical" ? "自願醫保/醫療險續保" : cfg.scene === "cilife" ? "危疾/人壽保費接棒" : cfg.scene === "savings" ? "儲蓄險期供協同" : cfg.scene === "retire" ? "退休被動現金流" : "教育金/訂製目標",
    en: cfg.scene === "medical" ? "Medical Renewal Offset" : cfg.scene === "cilife" ? "CI/Life Premium Offset" : cfg.scene === "savings" ? "Savings Plan Co-Funding" : cfg.scene === "retire" ? "Retirement Cashflow" : "Education / Custom"
  });
  const payStr = cfg.payMode === "regular"
    ? `HK$${fmtNum(cfg.annualContrib, 0)}/yr × ${cfg.payYears}Y`
    : `Lump Sum HK$${fmtNum(cfg.lumpSum, 0)}`;
  const summary = [
    pick({ sc: `协同场景：${sceneName}（${cfg.age} 岁起步）`, tc: `協同場景：${sceneName}（${cfg.age} 歲起步）`, en: `Goal: ${sceneName} (Start Age ${cfg.age})` }),
    pick({ sc: `目标年支出：HK$${fmtNum(cfg.targetAnnual, 0)} · 投连险供款：${payStr}`, tc: `目標年支出：HK$${fmtNum(cfg.targetAnnual, 0)} · 投連險供款：${payStr}`, en: `Target: HK$${fmtNum(cfg.targetAnnual, 0)}/yr · ILAS: ${payStr}` }),
    pick({ sc: `情景结果（${cfg.stress < 1 ? "保守75折压测" : "基准"}）：${proj.switchAge}岁起派息，累计预计减负 HK$${fmtNum(proj.cumOff, 0)}，${proj.endAge}岁留存约 HK$${fmtNum(proj.endVal, 0)}`, tc: `情景結果（${cfg.stress < 1 ? "保守75折壓測" : "基準"}）：${proj.switchAge}歲起派息，累計預計減負 HK$${fmtNum(proj.cumOff, 0)}，${proj.endAge}歲留存約 HK$${fmtNum(proj.endVal, 0)}`, en: `Projection (${cfg.stress < 1 ? "75% Stress" : "Base"}): Switch Age ${proj.switchAge}, ${proj.horizon}Y offset HK$${fmtNum(proj.cumOff, 0)}, Retained HK$${fmtNum(proj.endVal, 0)}` })
  ].join("\n");
  openWechatModal(summary);
}

/* ---------------- TAB 3: TRILINGUAL COPYWRITING STUDIO ---------------- */
function selectChannel(ch) {
  state.channel = ch;
  ["chWechat", "chWhatsapp", "chArticle", "chVip", "chSynergy", "chDualAxa", "chObjection"].forEach(id => document.getElementById(id)?.classList.remove("active"));
  const map = { wechat: "chWechat", whatsapp: "chWhatsapp", article: "chArticle", vip: "chVip", synergy: "chSynergy", dual_axa: "chDualAxa", objection: "chObjection" };
  document.getElementById(map[ch])?.classList.add("active");
  regenerateCopy();
}

function regenerateCopy() {
  const items = (state.market && state.market.items) || [];
  const byId = Object.fromEntries(items.map(x => [x.id, x]));
  const sp = byId.sp500, ndx = byId.ndx, hsi = byId.hsi, ssec = byId.ssec, tn = byId.us10y, gold = byId.gold;
  const planObj = state.plans.find(p => p.plan_id === state.currentPlan);
  const planName = planObj ? getPlanName(planObj) : state.currentPlan;
  const top3 = getTop6Funds().slice(0, 3);
  const dateStr = (sp && sp.trade_date) || new Date().toISOString().slice(0, 10);

  const topLines = top3.map((f, i) => {
    const m = f.metrics;
    const nm = getFundPrimaryName(f);
    const sec = getSectorName(f);
    if (m && m.verified_history) {
      const extra = pick({
        sc: `近1年 ${fmtPct(m.ret_1y)} / 年化波动 ${m.ann_vol}% / 最大回撤 ${m.max_dd}%`,
        tc: `近1年 ${fmtPct(m.ret_1y)} / 年化波動 ${m.ann_vol}% / 最大回撤 ${m.max_dd}%`,
        en: `1Y ${fmtPct(m.ret_1y)} | Ann. Vol ${m.ann_vol}% | Max DD ${m.max_dd}%`
      });
      return state.lang === "en"
        ? `${i + 1}. ${nm} (${f.fund_id} | ${sec}) — ${extra}`
        : `${i + 1}. ${nm}（${f.fund_id}｜${sec}）— ${extra}`;
    }
    return state.lang === "en"
      ? `${i + 1}. ${nm} (${f.fund_id} | ${sec}) — NAV ${f.ccy} ${f.nav ?? "--"}`
      : `${i + 1}. ${nm}（${f.fund_id}｜${sec}）— NAV ${f.ccy} ${f.nav ?? "--"}`;
  }).join("\n");

  const topIncome3 = getCurrentPlanFundsScored()
    .filter(f => f.is_active && ((f.metrics?.div_yield_12m ?? f.div_yield_12m) || 0) >= 4.0)
    .slice(0, 3)
    .map(f => `${f.fund_id} ${getFundPrimaryName(f)}（${((f.metrics?.div_yield_12m ?? f.div_yield_12m) || 0).toFixed(1)}%）`)
    .join("、");

  let text = "";
  if (state.lang === "sc") {
    if (state.channel === "dual_axa") {
      text = `【安盛私行双单配置思路 · 为什么投连险与储蓄险不是“二选一”，而是“1+1 > 2”？】\n\n很多朋友在做香港家庭资产规划时，都会同时关注安盛的两大核心工具——AXA 投连险（如「${planName}」）与安盛多元货币分红储蓄险（如现行旗舰「盛利 II」）。其实它们在家庭资产负债表里承担的是完全互补的角色，没有谁更好或替代谁，合在一起才能把「当下活水」和「长远传承」同时照顾到位：\n\n1）AXA 投连险负责「全球基金弹性 + 前期高频派息活水」：\n• 100% 透明直投全球一线公募基金（贝莱德、富达、联博、摩根等），可随经济周期灵活调整赛道；\n• 前期即可按需启动派息基金池（当前「${planName}」代表派息选项：${topIncome3 || "多只月派息债基与高息股基"}），产生持续现金流，既能补贴医疗续保，也能在相当程度上协助分担储蓄险的年缴期供压力。\n\n2）AXA 多元货币储蓄险（如盛利 II）负责「长线平滑复利 + 跨代传承底座」：\n• 支持多元货币转换、保单价值锁定与无限次更换被保人，并可通过财富管家功能预设长期定期分派；\n• 专注帮家庭把中长期底仓稳稳锁住，不必操心日常市场波动。\n\n3）组合协同的实战好处：\n• 短期看，投连险为您提供灵活现金流与全球进攻机会；\n• 长期看，两张安盛保单并行复利——一张管“活水与弹性”，一张管“锁息与传承”，彼此承托、互不冲突。\n\n如果您希望结合自己的现金流节奏，看看「AXA 投连险 + 多元货币储蓄险」按什么比例协同搭配最顺手，欢迎随时私信，我帮您做一份专属组合测算与官方计划书对照。`;
    } else if (state.channel === "synergy") {
      text = `【为什么懂规划的人，配完基础保障后，往往会顺手每年供一份「AXA 投连险」？】\n\n无论您是 20 多岁刚入职场，还是 30–40 岁成家立业，配置自愿医保（VHIS）、高端医疗或长期危疾险时，多半都会遇到同一个现实问题：医疗保费随年龄与医疗通胀越往后越贵（从早期每年几千一万，到中后期两三万甚至五六万+），长期靠工资硬扛压力不小。\n\n不少人把投连险（ILAS）狭隘理解成“拿保单炒股”，其实它真正的核心价值是家庭保单里的「增值 × 分红双引擎」：\n1）引擎① 前期靠「增值」把本金池滚大：趁年轻/收入黄金期每年期缴供款，借道 AXA 安盛「${planName}」配置全球一线公募基金，靠时间把本金雪球做大；\n2）引擎② 中后期靠「分红」稳稳承接保费与现金流：等医疗续保爬升至高位、或进入退休阶段时，灵活转换至安盛高息派息基金，用放大后的本金池持续派息，大幅缓释医疗/危疾保费或补充退休生活费；\n3）更关键的一点：医疗险是纯消费，交完归零；但用投连险双引擎去养保单，未来账户里的本金资产依然有机会留给自己和家人。\n\n当前 AXA「${planName}」官方派息池代表选项：${topIncome3 || "联博/安盛/富兰克林等多只月派息选项"}。\n\n如果您想按自己真实的年龄和保费水平，测算每年期缴多少、以及「派息打 75 折」保守压力测试下的承接比例，随时把年龄发我，1 分钟跑份可视化测算表供您参考。`;
    } else if (state.channel === "objection") {
      text = `【一对一高阶面谈 · 投连险两大高频异议破解话术】\n\n━━ 异议 1：「投连险风险太大了吧？我就想买稳一点的保险，不想像炒股一样提心吊胆。」 ━━\n• 先共情：“您这个顾虑非常理性——如果买投连险只是为了追涨杀跌，确实太累也没必要。”\n• 切换双引擎视角：“但我们用每年期缴 + 分阶段配置，完全不需要择时盯盘：前期定投平摊成本，挑安盛库里的 R2–R3 稳健平衡与核心基金把本金池滚大；等 10–15 年后医疗/保障保费贵起来了，再一键转进稳健美元派息债基收息承接。前面靠时间平抑波动，后面靠派息提供现金流。”\n• 压测托底：“我们可以直接点开「保守压测 ×75%」——扣完保单费用、再假设增值与派息都打七五折，看看最不利市况下依然能帮您分担多少保费，心中有底再做决定。”\n\n━━ 异议 2：「那我直接买传统分红储蓄险来交医疗保费不行吗？」 ━━\n• 保持客观：“完全可以，如果您极度排斥任何净值波动，传统储蓄险可以作为超长期稳健底仓，两者并不冲突。”\n• 点透投连险三大进阶优势：\n  ① 底层 100% 透明：直投联博、贝莱德、摩根等全球一线公募基金，每日净值与官方派息记录公开可查，告别分红黑盒；\n  ② 两段式自由切换：前期享受全球资产增值放大本金池，中期无需漫长锁定期即可灵活切换高息现金流，精准卡位 45–55 岁保费爬坡窗口；\n  ③ 一单多用：同一份 AXA「${planName}」既可承接医疗续保、接棒危疾供款，也能无缝转为退休月度被动现金流。`;
    } else if (state.channel === "wechat") {
      text = `【全球大盘速读 · ${dateStr}】\n\n刚更新完今天 Yahoo Finance 实时大盘与 AXA 安盛「${planName}」全量基金定量扫描：\n• 标普 500：${fmtNum(sp?.price)}（${fmtPct(sp?.chg_pct)}）｜纳指 100：${fmtNum(ndx?.price)}（${fmtPct(ndx?.chg_pct)}）\n• 恒生指数：${fmtNum(hsi?.price)}（${fmtPct(hsi?.chg_pct)}）｜上证综指：${fmtNum(ssec?.price)}（${fmtPct(ssec?.chg_pct)}）\n• 10Y 美债：${fmtNum(tn?.price)}%｜现货黄金：${fmtNum(gold?.price)}\n\n行情分化时，投连险配置最怕“谁涨得多就追谁”。我们坚持用五维量化框架（顺风动量 × 夏普效率 × 资管护城河 × 回撤派息 × 跨象限分散）持续跟踪全库基金，让进攻有纪律、防守有缓冲。\n\n本期定量观察靠前的跨赛道标的：\n${topLines}\n\n有持有 AXA 星耀 / 隽宇 II 保单的朋友，欢迎随时私信做一次免费的持仓结构与波动率体检。`;
    } else if (state.channel === "whatsapp") {
      text = `Hi [客户称呼]，近来可好？\n\n刚帮您跑完最新一期 Yahoo Finance 全球大盘及 AXA「${planName}」基金库数据（截至 ${dateStr}），顺手同步两个重点：\n1）市场面：标普 500 报 ${fmtNum(sp?.price)}（${fmtPct(sp?.chg_pct)}），纳指 100 收报 ${fmtNum(ndx?.price)}（${fmtPct(ndx?.chg_pct)}），10 年期美债收益率在 ${fmtNum(tn?.price)}% 一线，黄金报 ${fmtNum(gold?.price)}，整体依然是结构性分化格局。\n2）组合思路：建议保持“核心成长 + 美元派息债/多元平衡”的跨象限分散，控制回撤比盲目追涨更重要。\n\n我整理了几只近期风险收益比表现较稳健的 AXA 基金选项：\n${topLines}\n\n方便的话这周找个 10 分钟通个电话，帮您一起核对下现有保单的基金配置比例是否需要微调？`;
    } else if (state.channel === "article") {
      text = `# 香港 AXA 投连险怎么选基金？${dateStr} 五维量化投研周报\n\n## 一、今日全球宏观大盘速览（Yahoo Finance）\n• 美股：标普 500 报 ${fmtNum(sp?.price)}（1D ${fmtPct(sp?.chg_pct)} / YTD ${fmtPct(sp?.ret_ytd)}），纳指 100 报 ${fmtNum(ndx?.price)}（1D ${fmtPct(ndx?.chg_pct)} / YTD ${fmtPct(ndx?.ret_ytd)}）\n• 中港：恒生指数报 ${fmtNum(hsi?.price)}（${fmtPct(hsi?.chg_pct)}），上证综指报 ${fmtNum(ssec?.price)}（${fmtPct(ssec?.chg_pct)}）\n• 利率与黄金：10 年期美债收益率 ${fmtNum(tn?.price)}%，现货黄金 ${fmtNum(gold?.price)} 美元/盎司\n\n## 二、为什么我们不用“涨幅榜”选投连险基金？\nAXA 安盛「${planName}」内置上百只环球精选基金，单看短期排名极易在高波动阶段追高套牢。机构买方更看重五个维度：\n1. 宏观赛道顺风\n2. 夏普收益效率（单位风险换取多少超额收益）\n3. 基金公司与产品护城河\n4. 下行最大回撤（MDD）与派息保护\n5. 跨象限分散度（股、债、多资产低相关互补）\n\n## 三、本期 AXA「${planName}」定量观察精选\n${topLines}\n\n## 四、实操建议\n投连险是中长期复利工具，建议每季度或半年做一次组合再平衡（Rebalancing），在控制回撤的前提下稳步滚雪球。`;
    } else {
      text = `[客户称呼] 您好，\n\n趁着这周刚更新完 AXA「${planName}」全量基金的最新净值与历史回撤数据，给您做一份简短的持仓检视提醒：\n\n当前 10 年期美债收益率位于 ${fmtNum(tn?.price)}%，美股（纳指 ${fmtPct(ndx?.chg_pct)}）与港股（恒指 ${fmtPct(hsi?.chg_pct)}）节奏分化明显。如果您的保单组合超过半年未做再平衡，单一资产权重可能已经偏离最初设定的风险目标。\n\n近期定量模型中综合夏普与抗跌表现靠前的代表基金供您参考：\n${topLines}\n\n如果您希望查看具体某只基金近 1-2 年相对大盘（标普 500 / 恒指）的净值走势与最大回撤测算，回复我基金名称或发我最新保单截图即可，我整理好发您。`;
    }
  } else if (state.lang === "tc") {
    if (state.channel === "dual_axa") {
      text = `【安盛私行雙單配置思路 · 點解投連險同儲蓄險唔係「二選一」，而係「1+1 > 2」？】\n\n好多香港同跨境客戶做家庭資產規劃時，都會同時睇安盛兩大核心工具——AXA 投連險（如「${planName}」）同安盛多元貨幣分紅儲蓄險（如現行旗艦「盛利 II」）。其實兩者喺家庭資產配置入面各司其職、相輔相成，完全無話邊隻取代邊隻：\n\n1）AXA 投連險負責「環球基金彈性 + 前期高頻派息活水」：\n• 透明直投環球一線公募基金（貝萊德、富達、聯博、摩根等），可隨宏觀週期靈活調整賽道；\n• 前期已可按需開啟派息基金池（當前「${planName}」代表派息選項：${topIncome3 || "多隻月派息債基與高息股基"}），持續產生現金流，既可緩釋醫療續保，亦可喺相當程度上協助分擔儲蓄險嘅年繳期供壓力。\n\n2）AXA 多元貨幣儲蓄險（如盛利 II）負責「長線平滑複利 + 跨代傳承底座」：\n• 支援多元貨幣轉換、保單價值鎖定及無限次更換被保人，配合財富管家預設長遠定期分派；\n• 專注幫家庭鎖實中長期穩健底倉，唔使日日操心市場短線起伏。\n\n3）雙單協同嘅實戰好處：\n• 一張管「活水現金流與進攻彈性」，一張管「長線鎖息與跨代傳承」，兩張安盛保單並行複利、彼此承托。\n\n如果想按您自己嘅現金流節奏，度身睇下「AXA 投連險 + 多元貨幣儲蓄險」點樣配搭最順手，隨時搵我，我幫您整理專屬情景測算同官方建議書參考。`;
    } else if (state.channel === "synergy") {
      text = `【點解識規劃嘅人，配完基礎保障之後，往往會順手每年供多份「AXA 投連險」？】\n\n無論您係 20 幾歲啱啱出身，定係 30–40 歲家庭主力，買自願醫保（VHIS）、高端醫療或長期危疾險時，多半都有同一個現實隱憂：醫療保費隨年齡同醫療通脹越後越貴，長期靠主動人工硬頂壓力唔細。\n\n唔少人以為投連險（ILAS）只係「拎保單去炒股」，其實佢真正嘅進階價值係家庭保單嘅「增值 × 分紅雙引擎」：\n1）引擎① 前期靠「增值」滾大本金池：趁保費尚平或收入黃金期每年期繳供款，透過 AXA「${planName}」配置環球一線公募基金，靠時間將本金雪球做大；\n2）引擎② 中後期靠「分紅」承接保費與現金流：等醫療續保爬升至高位或臨近退休時，靈活轉換至安盛高息派息基金，用放大咗嘅本金池持續派息，大幅緩釋醫療/危疾保費或補充退休現金流；\n3）本金留存傳承：醫療險屬純消費、交完歸零，但以投連險雙引擎去養保單，未來帳戶本金資產仍有機會留畀自己同屋企人。\n\n當前 AXA「${planName}」官方派息池代表選項：${topIncome3 || "聯博/安盛/富蘭克林等多隻月派息選項"}。\n\n想按您實際年齡同保費水平，試算每年期繳幾多、以及「派息打 75 折」保守壓測結果？隨時搵我，1 分鐘跑份圖表畀您參考。`;
    } else if (state.channel === "objection") {
      text = `【一對一高階面談 · 投連險兩大高頻異議破解話術】\n\n━━ 異議 1：「投連險風險太大，我只想買穩陣啲嘅保險，唔想好似炒股咁日日睇市。」 ━━\n• 先共情：「您嘅顧慮好合理——如果買投連險只係為咗短炒博升幅，確實無必要。」\n• 切換雙引擎視角：「但如果用每年期繳 + 分階段配置，完全唔使估頂摸底：前期定投平攤成本，揀安盛庫內 R2–R3 穩健平衡與核心基金滾大本金池；等 10–15 年後醫療保費貴起嚟，再一鍵轉入穩健美元派息債基收息承接。前面靠時間平抑波動，後面靠派息提供現金流。」\n• 壓測托底：「可以直接開『保守壓測 ×75%』，扣完保單費用、再假設增值同派息都打七五折，睇清最保守情況下依然能幫您分擔幾多。」\n\n━━ 異議 2：「咁我直接買傳統分紅儲蓄險交醫療保費唔得咩？」 ━━\n• 保持客觀：「當然可以，若您完全唔接受任何淨值波動，儲蓄險可作超長期穩健底倉，兩者並不衝突。」\n• 點透投連險三大進階優勢：\n  ① 底層 100% 透明：直投聯博、貝萊德、摩根等環球公募基金，每日淨值與官方派息公開可查；\n  ② 兩段式靈活切換：前期捕捉環球增值放大本金，中期無需漫長鎖定期即可靈活切換高息現金流；\n  ③ 一單多用：同一份 AXA「${planName}」可兼顧醫療續保、危疾接棒與退休被動現金流。`;
    } else if (state.channel === "wechat") {
      text = `【環球大市速讀 · ${dateStr}】\n\n剛更新完今日 Yahoo Finance 即時大市與 AXA 安盛「${planName}」全量基金定量掃描：\n• 標普 500：${fmtNum(sp?.price)}（${fmtPct(sp?.chg_pct)}）｜納指 100：${fmtNum(ndx?.price)}（${fmtPct(ndx?.chg_pct)}）\n• 恆生指數：${fmtNum(hsi?.price)}（${fmtPct(hsi?.chg_pct)}）｜上證綜指：${fmtNum(ssec?.price)}（${fmtPct(ssec?.chg_pct)}）\n• 10Y 美債：${fmtNum(tn?.price)}%｜現貨黃金：${fmtNum(gold?.price)}\n\n市況分化時，投連險配置最忌「邊隻升得多就追邊隻」。我們堅持以五維量化框架（順風動量 × 夏普效率 × 資管護城河 × 回撤派息 × 跨象限分散）持續追蹤全庫基金，做到進攻有紀律、防守有緩衝。\n\n本期定量觀察靠前的跨賽道標的：\n${topLines}\n\n有持有 AXA 星耀 / 雋宇 II 保單的朋友，歡迎隨時私訊做一次免費的持倉結構與波動率體檢。`;
    } else if (state.channel === "whatsapp") {
      text = `Hi [客戶稱呼]，近排好嗎？\n\n剛幫您跑完最新一期 Yahoo Finance 環球大市及 AXA「${planName}」基金庫數據（截至 ${dateStr}），順手同您同步兩個重點：\n1）市場面：標普 500 報 ${fmtNum(sp?.price)}（${fmtPct(sp?.chg_pct)}），納指 100 收報 ${fmtNum(ndx?.price)}（${fmtPct(ndx?.chg_pct)}），10 年期美債收益率企穩 ${fmtNum(tn?.price)}% 水平，黃金處於 ${fmtNum(gold?.price)}，整體仍屬結構性分化格局。\n2）組合思路：建議維持「核心成長 + 美元派息債/多元平衡」的跨象限分散，控制回撤比盲目高追更重要。\n\n我整理了幾隻近期風險收益比較穩健的 AXA 基金選項：\n${topLines}\n\n方便的話今個星期約個 10 分鐘傾一傾，幫您一齊檢視下現有保單的基金配置比例需唔需要微調？`;
    } else if (state.channel === "article") {
      text = `# 香港 AXA 投連險點揀基金？${dateStr} 五維量化投研週報\n\n## 一、今日環球宏觀大市速覽（Yahoo Finance）\n• 美股：標普 500 報 ${fmtNum(sp?.price)}（1D ${fmtPct(sp?.chg_pct)} / YTD ${fmtPct(sp?.ret_ytd)}），納指 100 報 ${fmtNum(ndx?.price)}（1D ${fmtPct(ndx?.chg_pct)} / YTD ${fmtPct(ndx?.ret_ytd)}）\n• 中港：恆生指數報 ${fmtNum(hsi?.price)}（${fmtPct(hsi?.chg_pct)}），上證綜指報 ${fmtNum(ssec?.price)}（${fmtPct(ssec?.chg_pct)}）\n• 利率與黃金：10 年期美債收益率 ${fmtNum(tn?.price)}%，現貨黃金 ${fmtNum(gold?.price)} 美元/盎司\n\n## 二、點解我哋唔用「升幅榜」揀投連險基金？\nAXA 安盛「${planName}」內置過百隻環球精選基金，單睇短期排名極易於高波動階段追高被套。機構買方更著重五個維度：\n1. 宏觀賽道順風\n2. 夏普收益效率（單位風險換取多少超額回報）\n3. 基金公司與產品護城河\n4. 下行最大回撤（MDD）與派息保護\n5. 跨象限分散度（股、債、多資產低相關互補）\n\n## 三、本期 AXA「${planName}」定量觀察精選\n${topLines}\n\n## 四、實操建議\n投連險屬於中長期複利工具，建議每季度或半年做一次組合再平衡（Rebalancing），在控制回撤的前提下穩步增值。`;
    } else {
      text = `[客戶稱呼] 您好，\n\n趁著今個星期剛更新完 AXA「${planName}」全量基金的最新淨值與歷史回撤數據，為您送上一份簡短的持倉檢視提醒：\n\n目前 10 年期美債收益率位於 ${fmtNum(tn?.price)}%，美股（納指 ${fmtPct(ndx?.chg_pct)}）與港股（恆指 ${fmtPct(hsi?.chg_pct)}）節奏分化明顯。如您的保單組合超過半年未作再平衡，單一資產權重可能已偏離最初設定的風險目標。\n\n近期定量模型中綜合夏普與抗跌表現靠前的代表基金供您參考：\n${topLines}\n\n如您想查閱個別基金近 1-2 年相對大市（標普 500 / 恆指）的淨值走勢與最大回撤測算，隨時回覆基金名稱或最新保單截圖即可，我整理好發給您。`;
    }
  } else {
    if (state.channel === "dual_axa") {
      text = `[AXA Dual-Policy Wealth Architecture · Why ILAS & Multi-Currency Savings Work Better Together]\n\nWhen structuring a Hong Kong family wealth plan with AXA, clients often explore both AXA ILAS (e.g., "${planName}") and AXA multi-currency participating savings plans (such as our current flagship WealthAhead II). Rather than viewing them as an either-or choice, institutional planners pair them as two complementary pillars:\n\n1) AXA ILAS — Global Market Agility & Active Income Engine:\n• Transparent direct access to top-tier global mutual funds (BlackRock, Fidelity, AB, J.P. Morgan) with flexible switching across market cycles.\n• Can activate monthly distributing sleeves early on (sample options in "${planName}": ${topIncome3 || "leading monthly USD income funds"}) to generate ongoing cashflow—helping cushion medical renewals or co-fund savings plan premiums.\n\n2) AXA Multi-Currency Savings (e.g., WealthAhead II) — Long-Term Compounding & Legacy Anchor:\n• Built for multi-currency optionality, policy value locking, wealth-manager scheduled payouts, and multi-generational succession.\n• Quietly compounds a resilient long-horizon base without requiring active market monitoring.\n\n3) 1 + 1 > 2 Portfolio Synergy:\n• Together, one AXA policy delivers active liquidity and global upside while the other anchors multi-currency compounding and family legacy—two integrated engines serving different stages of life.\n\nHappy to map out a tailored dual-policy cashflow illustration alongside official AXA benefit illustrations based on your timeline.`;
    } else if (state.channel === "synergy") {
      text = `[Why Smart Policyholders Pair Protection Plans with an Annual-Contribution AXA ILAS]\n\nWhether you are in your 20s starting your career or in your 30s–40s supporting a family, medical insurance (VHIS / high-end medical) and long-term CI plans share a universal reality: renewal premiums climb steeply with age and medical inflation.\n\nViewing an ILAS as short-term stock trading misses its real lifecycle purpose—it is a Growth × Dividend Dual Engine for your family's protection stack:\n1) Engine 1 (Capital Growth): Contribute annually during your prime earning years into institutional global funds inside AXA "${planName}" (AB, BlackRock, J.P. Morgan, Fidelity) to enlarge your capital pool.\n2) Engine 2 (Dividend Cashflow): When medical renewals or retirement needs kick in, rotate flexibly into income-distributing sleeves so payouts from your enlarged capital help cushion renewal bills or fund monthly retirement income—while aiming to preserve underlying capital.\n\nSample official income options in AXA "${planName}": ${topIncome3 || "leading monthly USD income & dividend sleeves"}.\n\nHappy to run a quick, fee-adjusted projection (including a 75% conservative stress test) tailored to your exact age and policy goals.`;
    } else if (state.channel === "objection") {
      text = `[1-on-1 Advisory Playbook · Addressing Top 2 ILAS Objections]\n\n━━ Objection 1: "Isn't an ILAS too volatile? I want steady insurance, not stock trading." ━━\n• Empathize: "That's a completely sensible concern—an ILAS shouldn't be treated like short-term market timing."\n• Reframe via Dual Engine: "With annual regular contributions, dollar-cost averaging smooths entry volatility across R2–R3 balanced/core global funds early on. Later, when rising medical bills arrive, you can switch into steady USD income bond funds so distributions do the heavy lifting."\n• Stress-Test Proof: "Let's flip on the Conservative ×75% Stress Test right here—even after deducting estimated annual policy fees and cutting assumed returns by 25%, you can see clearly how much bill relief and capital remain."\n\n━━ Objection 2: "Why not just use a traditional participating savings plan?" ━━\n• Stay Objective: "Traditional par plans work well as ultra-low-volatility, long-horizon anchors—the two complement rather than conflict."\n• Highlight 3 ILAS Advantages:\n  1) Full Transparency: Direct exposure to published institutional mutual funds with daily NAVs and official payout records—no black-box bonuses.\n  2) Two-Phase Flexibility: Capture global equity/balanced upside early, then pivot into monthly dividend cashflow without waiting 15–20 years for high surrender liquidity.\n  3) Multi-Goal Utility: One AXA "${planName}" wrapper can adapt from medical renewal funding to CI premium offset or retirement income.`;
    } else if (state.channel === "wechat") {
      text = `[Global Market & AXA ILAS Pulse · ${dateStr}]\n\nJust finished today's live Yahoo Finance market scan and full quantitative screen across AXA HK's "${planName}":\n• S&P 500: ${fmtNum(sp?.price)} (${fmtPct(sp?.chg_pct)}) | Nasdaq 100: ${fmtNum(ndx?.price)} (${fmtPct(ndx?.chg_pct)})\n• Hang Seng: ${fmtNum(hsi?.price)} (${fmtPct(hsi?.chg_pct)}) | US 10Y: ${fmtNum(tn?.price)}% | Gold: $${fmtNum(gold?.price)}\n\nIn a diverging tape, chasing last month's top performer is the fastest way to suffer drawdowns. Our 5D buy-side framework evaluates every option on Macro Tailwind × Sharpe Efficiency × Manager Moat × Drawdown/Income × Cross-Asset Diversification.\n\nCross-sector standouts from this week's screen:\n${topLines}\n\nIf you hold an AXA Polaris or Pulsar II policy and would like a complimentary portfolio structure & volatility review, feel free to DM.`;
    } else if (state.channel === "whatsapp") {
      text = `Hi [Client Name], hope you're having a great week!\n\nI just refreshed our live Yahoo Finance macro dashboard and quantitative screen for AXA's "${planName}" (as of ${dateStr}). Two quick takeaways for your radar:\n1) Markets: S&P 500 closed at ${fmtNum(sp?.price)} (${fmtPct(sp?.chg_pct)}) and Nasdaq 100 at ${fmtNum(ndx?.price)} (${fmtPct(ndx?.chg_pct)}), while the US 10Y yield is holding around ${fmtNum(tn?.price)}% and Gold near $${fmtNum(gold?.price)}.\n2) Portfolio Positioning: Keeping a disciplined blend of core growth + USD dividend bond / multi-asset funds helps control drawdowns without stepping out of the market.\n\nA few AXA options currently ranking well on risk-adjusted efficiency:\n${topLines}\n\nWould you have 10 minutes this week to review your policy's current allocation and check if any rebalancing makes sense?`;
    } else if (state.channel === "article") {
      text = `# How to Screen AXA Hong Kong ILAS Funds Systematically (${dateStr} Quant Brief)\n\n## 1. Global Macro Snapshot (Yahoo Finance)\n• US Equities: S&P 500 at ${fmtNum(sp?.price)} (1D ${fmtPct(sp?.chg_pct)} / YTD ${fmtPct(sp?.ret_ytd)}), Nasdaq 100 at ${fmtNum(ndx?.price)} (1D ${fmtPct(ndx?.chg_pct)} / YTD ${fmtPct(ndx?.ret_ytd)})\n• Greater China: Hang Seng Index at ${fmtNum(hsi?.price)} (${fmtPct(hsi?.chg_pct)}), SSE Composite at ${fmtNum(ssec?.price)} (${fmtPct(ssec?.chg_pct)})\n• Rates & Gold: US 10Y Treasury Yield at ${fmtNum(tn?.price)}%, Spot Gold at $${fmtNum(gold?.price)}/oz\n\n## 2. Why Buy-Side Allocators Don't Pick Funds by Short-Term Rankings\nAXA "${planName}" offers over a hundred global investment options. Buying strictly off short-term leaderboards often leads to whipsaw risk. Instead, we score the universe across five pillars:\n1. Macro Regime & Momentum Alignment\n2. Risk-Adjusted Sharpe Efficiency\n3. Asset Manager Pedigree & Track Record\n4. Maximum Drawdown (MDD) Resilience & Income Buffer\n5. Cross-Quadrant Diversification\n\n## 3. Current Quantitative Watchlist — AXA "${planName}"\n${topLines}\n\n## 4. Implementation Discipline\nILAS plans are medium-to-long-term compounding vehicles. Reviewing allocations quarterly or semi-annually and rebalancing back to target risk weights keeps compounding steady through cycles.`;
    } else {
      text = `Dear [Client Name],\n\nFollowing this week's NAV and historical drawdown refresh for AXA "${planName}", here is a brief check-in on your portfolio:\n\nWith the US 10Y Treasury yield at ${fmtNum(tn?.price)}% and ongoing dispersion between US equities (Nasdaq 100 ${fmtPct(ndx?.chg_pct)}) and Hong Kong equities (HSI ${fmtPct(hsi?.chg_pct)}), portfolios that haven't been rebalanced in 6+ months can easily drift away from their intended risk profile.\n\nRepresentative options currently leading our risk-adjusted screen:\n${topLines}\n\nIf you'd like to inspect any specific fund's 1–2Y NAV curve, relative Alpha vs. S&P 500 / Hang Seng, or max drawdown profile, just reply with the fund name or your latest policy summary and I will prepare a tailored snapshot for you.`;
    }
  }

  const sig = pick({ sc: "\n\n— AXA 投连险量化投研笔记", tc: "\n\n— AXA 投連險量化投研筆記", en: "\n\n— AXA ILAS Quantitative Research Hub" });
  document.getElementById("copyTextarea").value = text + sig;
}

function copyCurrentText() {
  const content = document.getElementById("copyTextarea").value + "\n\n" + t("compliance");
  navigator.clipboard.writeText(content).then(() => showToast(t("toastCopied")));
}

/* ---------------- TAB 4: SOURCES & STATUS ---------------- */
function renderSourcesTab() {
  const pub = state.publicMode;
  const statuses = [true, true, pub ? true : state.liveServer, true, (state.market.items || []).some(x => x.live)];
  const rows = I18N[state.lang].sourceRows;
  document.getElementById("sourceTableBody").innerHTML = rows.map((r, i) => `
    <tr>
      <td style="font-weight:600;">${escHtml(r[0])}</td>
      <td class="mono" style="font-size:12px; color:var(--blue-text);">${escHtml(r[1])}</td>
      <td style="color:var(--text-2);">${escHtml(r[2])}</td>
      <td><span class="pill ${statuses[i] ? "live" : "offline"}"><span class="dot"></span>${statuses[i] ? (pub ? t("statusSnapshot") : t("statusConnected")) : t("statusNeedServer")}</span></td>
    </tr>
  `).join("");

  const methodEl = document.getElementById("methodBody");
  if (methodEl) {
    methodEl.innerHTML = pick({
      sc: `
        <div>• <strong>异常值清洗（Outlier Filtering）</strong>：针对公开净值源偶发的单日小数点错位尖峰（单日异动 > 40% 且次日回撤至原区间），在计算波动率与最大回撤前自动剔除，避免夏普与 MDD 失真。</div>
        <div>• <strong>风险调整后收益真算</strong>：年化波动率按日收益率样本标准差 × √252 计算；夏普比率以 4.25% 美元无风险利率为基准；最大回撤（MDD）按全周期滚动峰值回落逐日真算。</div>
        <div>• <strong>Yahoo Finance 大盘 Alpha 归因</strong>：在基金走势弹窗中叠加标普 500 / 纳指 100 / 恒指 / 上证 / 日经 / 黄金等基准时，按共同交易日向前对齐并归一化至起点 0%，实时呈现相对超额收益（Alpha）。</div>
        <div>• <strong>五维动态打分与分散约束</strong>：支持通过权重滑块在「宏观顺风 / 夏普效率 / 资管护城河 / 下行抗跌与派息 / 跨象限分散」间实时切换情景，默认单赛道上限 2 只以防单一风格过度集中。</div>`,
      tc: `
        <div>• <strong>異常值清洗（Outlier Filtering）</strong>：針對公開淨值源偶發的單日小數點錯位尖峰（單日異動 > 40% 且次日回撤至原區間），在計算波動率與最大回撤前自動剔除，避免夏普與 MDD 失真。</div>
        <div>• <strong>風險調整後回報真算</strong>：年化波動率按日收益率樣本標準差 × √252 計算；夏普比率以 4.25% 美元無風險利率為基準；最大回撤（MDD）按全週期滾動峰值回落逐日真算。</div>
        <div>• <strong>Yahoo Finance 大市 Alpha 歸因</strong>：在基金走勢彈窗中疊加標普 500 / 納指 100 / 恆指 / 上證 / 日經 / 黃金等基準時，按共同交易日向前對齊並歸一化至起點 0%，即時呈現相對超額回報（Alpha）。</div>
        <div>• <strong>五維動態打分與分散約束</strong>：支援透過權重滑塊在「宏觀順風 / 夏普效率 / 資管護城河 / 下行抗跌與派息 / 跨象限分散」間即時切換情景，默認單賽道上限 2 隻以防單一風格過度集中。</div>`,
      en: `
        <div>• <strong>Outlier & Spike Hygiene</strong>: Single-day decimal glitches from raw public NAV feeds (>40% jump reverting the next session) are automatically scrubbed before computing volatility and drawdown.</div>
        <div>• <strong>True Risk-Adjusted Metrics</strong>: Annualized volatility uses sample daily return std × √252; Sharpe ratio uses a 4.25% USD risk-free baseline; Maximum Drawdown (MDD) tracks peak-to-trough decline across every verified trading day.</div>
        <div>• <strong>Yahoo Finance Benchmark Alpha</strong>: Selecting any Yahoo Finance benchmark (S&P 500, Nasdaq 100, HSI, SSE, Nikkei, Gold, MSCI World) carry-forward aligns overlapping trading dates and rebases both curves to 0% to display live relative Alpha.</div>
        <div>• <strong>5D Dynamic Scoring & Diversification Cap</strong>: Interactive weights rebalance across Macro Tailwind, Sharpe Efficiency, Manager Moat, Downside/Yield, and Cross-Asset Diversification, with a default 2-fund-per-sector cap to prevent single-theme crowding.</div>`
    });
  }

  const cronEl = document.getElementById("cronCodeBlock");
  if (cronEl) {
    cronEl.textContent = pick({
      sc: `# 1. 手动立即同步全量缓存\npython3 ~/Documents/AXA-ILAS-Research/scripts/sync_axa_cache.py\n\n# 2. 加入 macOS crontab（每周一/三/五 09:30 自动更新）\n30 9 * * 1,3,5 /usr/bin/python3 /Users/davidzhang/Documents/AXA-ILAS-Research/scripts/sync_axa_cache.py >> /Users/davidzhang/Documents/AXA-ILAS-Research/data/sync.log 2>&1`,
      tc: `# 1. 手動立即同步全量緩存\npython3 ~/Documents/AXA-ILAS-Research/scripts/sync_axa_cache.py\n\n# 2. 加入 macOS crontab（每週一/三/五 09:30 自動更新）\n30 9 * * 1,3,5 /usr/bin/python3 /Users/davidzhang/Documents/AXA-ILAS-Research/scripts/sync_axa_cache.py >> /Users/davidzhang/Documents/AXA-ILAS-Research/data/sync.log 2>&1`,
      en: `# 1. Run manual full sync now\npython3 ~/Documents/AXA-ILAS-Research/scripts/sync_axa_cache.py\n\n# 2. Add to macOS crontab (auto-sync Mon/Wed/Fri at 09:30)\n30 9 * * 1,3,5 /usr/bin/python3 /Users/davidzhang/Documents/AXA-ILAS-Research/scripts/sync_axa_cache.py >> /Users/davidzhang/Documents/AXA-ILAS-Research/data/sync.log 2>&1`
    });
  }

  const inboxEl = document.getElementById("inboxList");
  const files = state.statusInfo?.inbox_files || [];
  if (files.length) {
    inboxEl.innerHTML = files.map(f => `<div style="padding:6px 0; border-bottom:1px solid var(--border);">📄 ${escHtml(f)}</div>`).join("");
  } else {
    inboxEl.innerHTML = pick({
      sc: `当前 <code>inbox/</code> 目录暂无自定义研报文件。您可以将晨星月报 PDF、AXA 最新《投资选择小册子》或内部投研纪要拖入 <code>~/Documents/AXA-ILAS-Research/inbox/</code>。`,
      tc: `當前 <code>inbox/</code> 目錄暫無自訂研報檔案。您可將晨星月報 PDF、AXA 最新《投資選擇小冊子》或內部投研紀要拖入 <code>~/Documents/AXA-ILAS-Research/inbox/</code>。`,
      en: `No custom research files in <code>inbox/</code> yet. Drop Morningstar PDFs, AXA Investment Options Leaflets, or internal notes into <code>~/Documents/AXA-ILAS-Research/inbox/</code>.`
    });
  }
}

async function checkServerStatus(silent = false) {
  if (!state.liveServer) {
    if (!silent) showToast(t("toastOfflineStatus"));
    return;
  }
  try {
    const r = await fetch("/api/status");
    const j = await r.json();
    state.statusInfo = j;
    renderSourcesTab();
    if (!silent) {
      showToast(pick({
        sc: `本地实时服务正常 · 已缓存 ${j.cached_histories} 只基金历史净值`,
        tc: `本地即時服務正常 · 已緩存 ${j.cached_histories} 隻基金歷史淨值`,
        en: `Local live server healthy · ${j.cached_histories} fund histories cached`
      }));
    }
  } catch (e) {
    if (!silent) showToast(pick({ sc: "检测失败：", tc: "檢測失敗：", en: "Check failed: " }) + e.message);
  }
}

function copyCronCmd() {
  navigator.clipboard.writeText(document.getElementById("cronCodeBlock").textContent).then(() => {
    showToast(t("toastCronCopied"));
  });
}

initApp();

// Register PWA Service Worker for full-screen mobile app mode & auto-synced offline support
if ("serviceWorker" in navigator && window.location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
