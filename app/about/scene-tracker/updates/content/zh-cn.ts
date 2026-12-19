import { releaseVersionRange } from "../release-notes";
import type { UpdatesCopy } from "./types";

const { oldest, latest } = releaseVersionRange;

export const zhCn: UpdatesCopy = {
  metadata: {
    title: "更新记录 | Scene Tracker",
    description: `查看 Scene Tracker 从 ${oldest} 到 ${latest} 的主要更新内容。`,
  },
  header: { localeSwitchLabel: "页面语言", back: "返回项目 ↗" },
  hero: {
    title: "更新记录",
    body: "从首次发布到最新改进，了解 Scene Tracker 的变化。",
  },
  historyHeading: "各版本更新内容",
  footerLink: "了解 Scene Tracker ↗",
  releases: {
    "1.1.0": {
      title: "找到想看的作品，追随那个场景",
      summary: "改进了作品搜索和 iPhone Duo 的界面布局，并优化了打卡记录和界面跳转。",
      changes: [
        "现在可以通过上映年份、作品类型和制作国家区分同名的电影或电视剧。",
        "可以补充上映年份或演员姓名作为线索，重新搜索作品。",
        "候选作品会显示在搜索框正下方。在 iPhone 上，点按屏幕上的作品搜索按钮会收起键盘。搜索失败时会以提醒告知。",
        "根据 iPhone Duo 的屏幕宽度调整了主要界面的布局。在较宽的屏幕上，可以并排查看搜索框与结果，以及路线地图与到访顺序。",
        "修复了切换账号后仍显示上一个账号打卡记录的问题。",
        "改进了编辑打卡记录和旅行路线时的保存与返回操作。",
        "减少了首页、我的旅行和路线界面中的重复标注，数据提供方改为在地点详情界面查看。",
        "今天的咖啡很香。",
      ],
    },
    "1.0.4": {
      title: "周密而有计划的旅行",
      summary: "让制定旅行计划变得更方便。",
      changes: [
        "新增 AI 推荐旅行路线到访顺序的功能。",
        "修复了多项错误并改进了易用性。",
        "开发者依然缺咖啡因。",
      ],
    },
    "1.0.3": {
      title: "寻找、记录，再次出发的旅行",
      summary: "让作品搜索和旅行记录更加便捷。",
      changes: [
        "新增搜索自动补全，更快找到已保存的作品。",
        "可以根据打卡记录收集旅行印章。",
        "改进了查找作品信息和取景地的搜索流程。",
        "修复了界面显示和使用流程中发现的多项错误。",
        "开发者的咖啡因不足，需要补充。",
      ],
    },
    "1.0.2": {
      title: "完善发布界面和设备易用性",
      summary: "为首次公开做准备，稳定了在真机上显示的界面。",
      changes: [
        "改进了 iPhone 顶部安全区域和底部标签栏周围的布局。",
        "调整了边距，让 Liquid Glass 标签栏下方的内容也能滚动查看。",
        "在启动界面和应用图标中应用了 Scene Tracker 品牌。",
      ],
    },
    "1.0.1": {
      title: "为首次发布进行的稳定性改进",
      summary: "检查并完善了初始版本的界面、账号和旅行流程。",
      changes: [
        "调整了多个界面的滚动和安全区域。",
        "改进了应用启动和界面切换时的显示问题。",
      ],
    },
    "1.0": {
      title: "Scene Tracker 的起点",
      summary: "将喜爱作品的取景地连接到真实旅行的第一个版本。",
      changes: [
        "浏览电视剧、电影作品及其取景地和周边旅游信息。",
        "保存地点，创建专属的旅行路线。",
        "管理打卡记录和旅行偏好。",
        "提供会员账号和取景地投稿功能。",
      ],
    },
  },
};
