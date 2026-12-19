import type { OverviewCopy } from "./types";

export const zhCn: OverviewCopy = {
  metadata: {
    title: "Scene Tracker | pageFactory",
    description:
      "将喜爱作品的取景地连接到真实旅行的 Scene Tracker 项目介绍",
  },
  header: {
    homeAriaLabel: "前往 pageFactory 首页",
    navAriaLabel: "Scene Tracker 页面导航",
    localeSwitchLabel: "页面语言",
    download: "下载应用",
  },
  hero: {
    titleLead: "跟随场景，",
    titleEmphasis: "旅行由此开始。",
    explore: "了解项目",
  },
  statement: {
    titleLead: "取景地信息分散各处，",
    titleBefore: "旅行需要",
    titleHighlight: "脉络",
    titleAfter: "。",
    body: [
      "散落在作品介绍、博客和社交媒体中的取景地信息，往往缺少准确位置和周边旅行信息。",
      "Scene Tracker 核实地点的依据并整合数据，回答“今天真的能去吗？”",
    ],
  },
  features: {
    title: ["从发现场景的那一刻", "到出发的那一刻。"],
    items: [
      {
        title: "从作品开始探索",
        description:
          "搜索电视剧、电影、综艺节目名称，通过自动补全找到已收录的作品。可以查看关联了公开依据的取景地候选。",
      },
      {
        title: "旅行所需的脉络",
        description:
          "以取景地坐标为基准，一次查看天气以及半径 3km 内的旅游景点、文化设施和餐厅。",
      },
      {
        title: "按我的条件做准备",
        description:
          "保存同行人、交通方式、步行便利需求和兴趣后，地点详情中会提供所需的到访信息。",
      },
      {
        title: "亲手制定的旅行路线",
        description:
          "选择已保存的地点并自行决定顺序，或确认 Gemini AI 建议的顺序后再应用。建议顺序保留第一个到访地点，基于直线距离，仅供参考，不保证实际移动路线或最短路线。导航会跳转到外部地图应用。",
      },
      {
        title: "不断积累的打卡记录",
        description:
          "查看打卡记录、路线进度以及按到访地点数量获得的印章。手动记录在登录时同步到服务器；经同意的自动打卡记录仅在使用应用时判定，并保存在设备上。",
      },
      {
        title: "共同完善的取景地",
        description:
          "会员提交取景地和依据后，由运营者经过补充、批准、合并等流程，作为已审核的地点发布。",
      },
    ],
  },
  flow: {
    title: ["不是收集信息的应用，", "而是连接信任的流程。"],
    steps: [
      "搜索喜爱的作品。",
      "查看关联了出处的取景地候选。",
      "保存地点，自行决定到访顺序。",
      "按照地图和分段导航前往。",
      "记录到访，查看路线进度。",
    ],
  },
  system: {
    title: ["AI 负责查找，", "依据与边界负责核实。"],
    body: "对于尚未收录的作品，会根据公开依据调查取景地候选。结果与已确认的事实分开保存，不会推测坐标，也不会强行关联到外部提供的地点信息。用于现场确认的当前位置仅在设备内处理。",
    checks: [
      "重复使用数据库中同一作品的结果，避免重复调用",
      "保存原文 URL、发布者、依据语句和调查时间",
      "阻止将当前坐标、精度和自动打卡判定发送到服务器",
      "不含电子邮箱、位置和自由搜索词的最少运营指标",
    ],
    nodes: [
      { title: "作品搜索", detail: "优先查询数据库" },
      { title: "基于依据的调查", detail: "Gemini Grounding" },
      { title: "周边旅行信息", detail: "实时查询半径 3km" },
      { title: "管理员审核与发布", detail: "AI 候选 · 会员提交" },
    ],
  },
  status: {
    title: ["从搜索到打卡记录，", "上线后持续改进的旅行应用。"],
    body: "应用界面支持韩语、英语、日语、简体中文和繁体中文 5 种语言。地点、天气和取景地信息通过韩国观光公社多语言 API 和机器翻译，以所选语言显示。另提供旅行信息关联、作品搜索自动补全以及基于打卡记录的印章。1.0.4 新增了 AI 到访顺序推荐。1.1.0 改进了同名作品搜索和 iPhone Duo 的界面布局，并优化了打卡记录和界面跳转。数据提供方可在地点详情界面查看。个性化排名推荐和实际移动路线优化属于今后的考虑范围，可安装的版本请在 App Store 查看。",
    implemented: {
      summary: "支持 5 种语言：韩语、英语、日语、简体中文和繁体中文",
      detail: "多语言地点、天气和取景地信息 · 搜索自动补全 · 路线 · 地图关联 · 打卡记录 · 印章",
    },
    planned: {
      summary: "今后考虑的功能",
      detail: "个性化排名推荐 · 实际移动路线优化",
    },
    stack: {
      travelData: "旅行信息 · 取景地信息 · 韩国气象厅天气",
      research: "Gemini Grounding · 依据保存 · 管理员审核",
      trust: "邮箱验证 · 管理员 TOTP MFA · 请求限制",
      operations: "AWS Lightsail 首尔 · PostgreSQL · 最少收集指标",
      delivery: "EAS Build · TestFlight 真机验证 · 商店签名",
    },
  },
  cta: {
    titleLead: "喜爱的场景，",
    titleHighlight: "化作你的旅行。",
    appStoreAlt: "在 App Store 下载 Scene Tracker",
    backHome: "返回 pageFactory",
    privacy: "隐私政策",
    updates: "更新记录",
  },
};
