import type { AccountDeletionCopy } from "./types";

export const zhTw: AccountDeletionCopy = {
  metadata: {
    title: "申請刪除帳號 | Scene Tracker",
    description:
      "供無法存取 Scene Tracker App 的會員申請刪除帳號及相關資料的頁面。",
  },
  header: {
    projectAriaLabel: "前往 Scene Tracker 專案頁面",
    localeSwitchLabel: "頁面語言",
    privacy: "隱私權政策",
  },
  hero: {
    title: "申請刪除帳號",
    intro:
      "即使已刪除 App 或無法登入，也可以在此頁面申請刪除 Scene Tracker 帳號及相關資料。",
  },
  guide: {
    deletedTitle: "將被刪除的資訊",
    deletedItems: [
      "電子郵件、密碼雜湊、驗證工作階段、同意紀錄",
      "伺服器上儲存的打卡紀錄和選填備註",
      "取景地提交原件、依據 URL、與帳號連結的審核紀錄",
    ],
    timingTitle: "處理時間",
    timing:
      "提出申請後，帳號存取會立即被封鎖，電子郵件和驗證資訊會立即刪除或去識別化處理。待刪除的資料會立即從一般查詢中排除，並在 30 天內永久刪除。",
    deviceTitle: "需要另外刪除的裝置資訊",
    device:
      "已儲存的地點、關注的作品、旅行路線、旅行條件，以及僅儲存在裝置上的自動打卡紀錄，不會儲存在伺服器帳號中。請在該裝置上直接刪除 App 資料或 App。",
  },
  formCard: {
    title: "確認註冊資訊",
    intro: "為防止他人刪除您的帳號，需要再次確認註冊電子郵件和目前密碼。",
    supportQuestion: "忘記密碼或申請未被處理？",
    supportBefore: "寄信至 ",
    supportAfter: "",
    supportSubject: "[Scene Tracker] 刪除帳號諮詢",
  },
  footerBack: "返回專案頁面",
  form: {
    notConfigured: "網頁刪除帳號功能正在準備中。請使用下方的聯絡信箱。",
    confirmRequired: "請確認刪除內容並同意。",
    rejected: "帳號資訊不正確，或帳號已被刪除。",
    failed: "無法處理刪除帳號申請。請稍後再試。",
    successTitle: "刪除帳號申請已完成",
    successBody:
      "電子郵件和驗證資訊已立即刪除或去識別化處理。伺服器上的打卡紀錄和取景地提交原件會立即從一般查詢中排除，並在 30 天內永久刪除。",
    emailLabel: "註冊電子郵件",
    emailPlaceholder: "註冊時使用的電子郵件地址",
    passwordLabel: "目前密碼",
    passwordPlaceholder: "目前密碼",
    confirmation:
      "我已瞭解帳號無法復原，且僅儲存在裝置上的地點、路線和旅行設定需要自行刪除或重設 App。",
    submitting: "正在處理刪除",
    submit: "申請永久刪除帳號",
    securityBefore: "我們不會儲存您輸入的密碼原文。請務必確認網址列中的 ",
    securityAfter: " 和 HTTPS 連線。",
  },
};
