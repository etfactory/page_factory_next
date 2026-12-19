import type { AccountDeletionCopy } from "./types";

export const zhCn: AccountDeletionCopy = {
  metadata: {
    title: "申请注销账号 | Scene Tracker",
    description:
      "供无法访问 Scene Tracker 应用的会员申请删除账号及关联数据的页面。",
  },
  header: {
    projectAriaLabel: "前往 Scene Tracker 项目页面",
    localeSwitchLabel: "页面语言",
    privacy: "隐私政策",
  },
  hero: {
    title: "申请注销账号",
    intro:
      "即使已删除应用或无法登录，也可以在此页面申请删除 Scene Tracker 账号及关联数据。",
  },
  guide: {
    deletedTitle: "将被删除的信息",
    deletedItems: [
      "电子邮箱、密码哈希、认证会话、同意记录",
      "服务器上保存的打卡记录和可选备注",
      "取景地提交原件、依据 URL、与账号关联的审核记录",
    ],
    timingTitle: "处理时间",
    timing:
      "提交申请后，账号访问会立即被阻止，电子邮箱和认证信息会立即删除或去标识化处理。待删除的数据会立即从常规查询中排除，并在 30 天内永久删除。",
    deviceTitle: "需要另行删除的设备信息",
    device:
      "已保存的地点、关注的作品、旅行路线、旅行条件以及仅保存在设备上的自动打卡记录不会保存在服务器账号中。请在该设备上直接删除应用数据或应用。",
  },
  formCard: {
    title: "确认注册信息",
    intro: "为防止他人删除您的账号，需要再次确认注册邮箱和当前密码。",
    supportQuestion: "忘记密码或申请未被处理？",
    supportBefore: "发送邮件至 ",
    supportAfter: "",
    supportSubject: "[Scene Tracker] 账号注销咨询",
  },
  footerBack: "返回项目页面",
  form: {
    notConfigured: "网页注销账号功能正在准备中。请使用下方的咨询邮箱。",
    confirmRequired: "请确认删除内容并同意。",
    rejected: "账号信息不正确，或账号已被删除。",
    failed: "无法处理注销账号申请。请稍后再试。",
    successTitle: "注销账号申请已完成",
    successBody:
      "电子邮箱和认证信息已立即删除或去标识化处理。服务器上的打卡记录和取景地提交原件会立即从常规查询中排除，并在 30 天内永久删除。",
    emailLabel: "注册邮箱",
    emailPlaceholder: "注册时使用的邮箱地址",
    passwordLabel: "当前密码",
    passwordPlaceholder: "当前密码",
    confirmation:
      "我已了解账号无法恢复，且仅保存在设备上的地点、路线和旅行设置需要自行删除或重置应用。",
    submitting: "正在处理删除",
    submit: "申请永久注销账号",
    securityBefore: "我们不会保存您输入的密码原文。请务必确认地址栏中的 ",
    securityAfter: " 和 HTTPS 连接。",
  },
};
