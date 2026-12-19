import type { OverviewCopy } from "./types";

export const zhTw: OverviewCopy = {
  metadata: {
    title: "Scene Tracker | pageFactory",
    description:
      "將喜愛作品的取景地連結到真實旅行的 Scene Tracker 專案介紹",
  },
  header: {
    homeAriaLabel: "前往 pageFactory 首頁",
    navAriaLabel: "Scene Tracker 頁面導覽",
    localeSwitchLabel: "頁面語言",
    download: "下載 App",
  },
  hero: {
    titleLead: "跟隨場景，",
    titleEmphasis: "旅行由此開始。",
    explore: "瞭解專案",
  },
  statement: {
    titleLead: "取景地資訊分散各處，",
    titleBefore: "旅行需要",
    titleHighlight: "脈絡",
    titleAfter: "。",
    body: [
      "散落在作品介紹、部落格和社群媒體中的取景地資訊，往往缺少準確位置和周邊旅遊資訊。",
      "Scene Tracker 確認地點的依據並整合資料，回答「今天真的能去嗎？」",
    ],
  },
  features: {
    title: ["從發現場景的那一刻", "到出發的那一刻。"],
    items: [
      {
        title: "從作品開始探索",
        description:
          "搜尋電視劇、電影、綜藝節目名稱，透過自動完成找到已收錄的作品。可以查看連結了公開依據的取景地候選。",
      },
      {
        title: "旅行所需的脈絡",
        description:
          "以取景地座標為基準，一次查看天氣以及半徑 3km 內的觀光景點、文化設施和餐廳。",
      },
      {
        title: "依我的條件做準備",
        description:
          "儲存同行者、交通方式、步行便利需求和興趣後，地點詳情中會提供所需的造訪資訊。",
      },
      {
        title: "親手規劃的旅行路線",
        description:
          "選擇已儲存的地點並自行決定順序，或確認 Gemini AI 建議的順序後再套用。建議順序保留第一個造訪地點，以直線距離為基礎，僅供參考，不保證實際移動路線或最短路線。導航會開啟外部地圖 App。",
      },
      {
        title: "持續累積的打卡紀錄",
        description:
          "查看打卡紀錄、路線進度，以及依造訪地點數量獲得的印章。手動紀錄會在登入時同步到伺服器；經同意的自動打卡紀錄只在使用 App 時判定，並保存在裝置上。",
      },
      {
        title: "共同完善的取景地",
        description:
          "會員提交取景地和依據後，由營運者經過補充、核准、合併等流程，作為已審核的地點發布。",
      },
    ],
  },
  flow: {
    title: ["不是收集資訊的 App，", "而是連結信任的流程。"],
    steps: [
      "搜尋喜愛的作品。",
      "查看連結了出處的取景地候選。",
      "儲存地點，自行決定造訪順序。",
      "依照地圖和分段導航前往。",
      "記錄造訪，查看路線進度。",
    ],
  },
  system: {
    title: ["AI 負責尋找，", "依據與邊界負責確認。"],
    body: "對於尚未收錄的作品，會根據公開依據調查取景地候選。結果與已確認的事實分開儲存，不會推測座標，也不會強行連結到外部提供的地點資訊。用於現場確認的目前位置只在裝置內處理。",
    checks: [
      "重複使用資料庫中同一作品的結果，避免重複呼叫",
      "儲存原文 URL、發布者、依據語句和調查時間",
      "阻止將目前座標、精確度和自動打卡判定傳送到伺服器",
      "不含電子郵件、位置和自由搜尋詞的最少營運指標",
    ],
    nodes: [
      { title: "作品搜尋", detail: "優先查詢資料庫" },
      { title: "以依據為本的調查", detail: "Gemini Grounding" },
      { title: "周邊旅遊資訊", detail: "即時查詢半徑 3km" },
      { title: "管理員審核與發布", detail: "AI 候選 · 會員提交" },
    ],
  },
  status: {
    title: ["從搜尋到打卡紀錄，", "上架後持續改進的旅行 App。"],
    body: "App 畫面支援韓語、英語、日語、簡體中文和繁體中文 5 種語言。地點、天氣和取景地資訊透過韓國觀光公社多語言 API 和機器翻譯，以所選語言顯示。另提供旅遊資訊連結、作品搜尋自動完成，以及依打卡紀錄提供的印章。1.0.4 新增了 AI 造訪順序建議。1.1.0 改善了同名作品搜尋和 iPhone Duo 的畫面配置，並調整了打卡紀錄和畫面切換。資料提供者可在地點詳情畫面查看。個人化排名推薦和實際移動路線最佳化屬於未來的評估範圍，可安裝的版本請至 App Store 查看。",
    implemented: {
      summary: "支援 5 種語言：韓語、英語、日語、簡體中文和繁體中文",
      detail: "多語言地點、天氣和取景地資訊 · 搜尋自動完成 · 路線 · 地圖連結 · 打卡紀錄 · 印章",
    },
    planned: {
      summary: "未來評估的功能",
      detail: "個人化排名推薦 · 實際移動路線最佳化",
    },
    stack: {
      travelData: "旅遊資訊 · 取景地資訊 · 韓國氣象廳天氣",
      research: "Gemini Grounding · 依據儲存 · 管理員審核",
      trust: "電子郵件驗證 · 管理員 TOTP MFA · 請求限制",
      operations: "AWS Lightsail 首爾 · PostgreSQL · 最少收集指標",
      delivery: "EAS Build · TestFlight 實機驗證 · 商店簽署",
    },
  },
  cta: {
    titleLead: "喜愛的場景，",
    titleHighlight: "化為你的旅行。",
    appStoreAlt: "在 App Store 下載 Scene Tracker",
    backHome: "返回 pageFactory",
    privacy: "隱私權政策",
    updates: "更新紀錄",
  },
};
