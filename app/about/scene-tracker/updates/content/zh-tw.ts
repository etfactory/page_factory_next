import { releaseVersionRange } from "../release-notes";
import type { UpdatesCopy } from "./types";

const { oldest, latest } = releaseVersionRange;

export const zhTw: UpdatesCopy = {
  metadata: {
    title: "更新紀錄 | Scene Tracker",
    description: `查看 Scene Tracker 從 ${oldest} 到 ${latest} 的主要更新內容。`,
  },
  header: { localeSwitchLabel: "頁面語言", back: "返回專案 ↗" },
  hero: {
    title: "更新紀錄",
    body: "從首次上架到最新改進，了解 Scene Tracker 的變化。",
  },
  historyHeading: "各版本更新內容",
  footerLink: "認識 Scene Tracker ↗",
  releases: {
    "1.1.0": {
      title: "找到想看的作品，跟著場景出發",
      summary: "改善了作品搜尋和 iPhone Duo 的畫面配置，並調整了打卡紀錄和畫面切換。",
      changes: [
        "現在可以依上映年份、作品類型和製作國家區分同名的電影或影集。",
        "可以補充上映年份或演員名字作為線索，重新搜尋作品。",
        "候選作品會顯示在搜尋欄正下方。在 iPhone 上，點一下畫面上的作品搜尋按鈕會收起鍵盤。搜尋失敗時會以提示通知。",
        "依 iPhone Duo 的畫面寬度調整了主要畫面的配置。在較寬的畫面上，可以並排查看搜尋欄與結果，以及路線地圖與造訪順序。",
        "修正了切換帳號後仍顯示前一個帳號打卡紀錄的問題。",
        "改善了編輯打卡紀錄和旅遊路線時的儲存與返回操作。",
        "減少了首頁、我的旅程和路線畫面中的重複標示，資料提供者改為在地點詳情畫面查看。",
        "今天的咖啡很香。",
      ],
    },
    "1.0.4": {
      title: "周詳而有計畫的旅程",
      summary: "讓規劃旅程變得更方便。",
      changes: [
        "新增由 AI 建議旅遊路線造訪順序的功能。",
        "修正了多項錯誤並改善了易用性。",
        "開發者依然缺咖啡因。",
      ],
    },
    "1.0.3": {
      title: "尋找、記錄，再次出發的旅程",
      summary: "讓作品搜尋和旅遊紀錄更加便利。",
      changes: [
        "新增搜尋自動完成，更快找到已儲存的作品。",
        "可以依打卡紀錄收集旅遊印章。",
        "改善了查找作品資訊和取景地的搜尋流程。",
        "修正了畫面顯示和使用流程中發現的多項錯誤。",
        "開發者的咖啡因不足，需要補充。",
      ],
    },
    "1.0.2": {
      title: "整理上架畫面與裝置易用性",
      summary: "為首次公開做準備，穩定了在實機上顯示的畫面。",
      changes: [
        "改善了 iPhone 頂部安全區域和底部分頁列周圍的配置。",
        "調整了邊距，讓 Liquid Glass 分頁列下方的內容也能捲動查看。",
        "在啟動畫面和 App 圖示中套用了 Scene Tracker 品牌。",
      ],
    },
    "1.0.1": {
      title: "為首次上架進行的穩定性改善",
      summary: "檢查並調整了初始版本的畫面、帳號和旅遊流程。",
      changes: [
        "調整了多個畫面的捲動和安全區域。",
        "改善了 App 啟動和畫面切換時的顯示問題。",
      ],
    },
    "1.0": {
      title: "Scene Tracker 的起點",
      summary: "將喜愛作品的取景地連結到真實旅行的第一個版本。",
      changes: [
        "探索影集、電影作品及其取景地和周邊旅遊資訊。",
        "儲存地點，建立專屬的旅遊路線。",
        "管理打卡紀錄和旅遊偏好。",
        "提供會員帳號和取景地投稿功能。",
      ],
    },
  },
};
