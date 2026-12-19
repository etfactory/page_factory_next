import type { AccountDeletionCopy } from "./types";

export const ja: AccountDeletionCopy = {
  metadata: {
    title: "アカウント削除のリクエスト | Scene Tracker",
    description:
      "Scene Trackerアプリにアクセスできない会員のための、アカウントと関連データの削除リクエストページです。",
  },
  header: {
    projectAriaLabel: "Scene Trackerプロジェクトページへ",
    localeSwitchLabel: "ページの言語",
    privacy: "プライバシーポリシー",
  },
  hero: {
    title: "アカウント削除のリクエスト",
    intro:
      "アプリを削除した場合やログインできない場合でも、このページからScene Trackerのアカウントと関連データの削除をリクエストできます。",
  },
  guide: {
    deletedTitle: "削除される情報",
    deletedItems: [
      "メールアドレス・パスワードハッシュ・認証セッション・同意履歴",
      "サーバーに保存された訪問記録と任意のメモ",
      "ロケ地投稿の原本・根拠URL・アカウントに紐づく審査履歴",
    ],
    timingTitle: "処理のタイミング",
    timing:
      "アカウントへのアクセスはリクエスト後すぐに遮断され、メールアドレスと認証情報は直ちに削除または匿名化されます。削除待ちのデータは通常の閲覧から直ちに除外され、30日以内に完全に削除されます。",
    deviceTitle: "別途削除が必要な端末の情報",
    device:
      "保存した場所、お気に入りの作品、旅行コース、旅行の条件、端末専用の自動訪問記録はサーバーのアカウントに保存されません。その端末でアプリのデータまたはアプリを直接削除してください。",
  },
  formCard: {
    title: "登録情報の確認",
    intro:
      "第三者によるアカウント削除を防ぐため、登録したメールアドレスと現在のパスワードを再度確認します。",
    supportQuestion: "パスワードを忘れた場合や、リクエストが処理されない場合",
    supportBefore: "",
    supportAfter: " までお問い合わせ",
    supportSubject: "[Scene Tracker] アカウント削除のお問い合わせ",
  },
  footerBack: "プロジェクトページに戻る",
  form: {
    notConfigured:
      "Webでのアカウント削除の連携を準備しています。下記のお問い合わせメールをご利用ください。",
    confirmRequired: "削除内容を確認し、同意してください。",
    rejected: "アカウント情報が正しくないか、すでに削除されています。",
    failed:
      "アカウント削除のリクエストを処理できませんでした。しばらくしてから再度お試しください。",
    successTitle: "アカウント削除のリクエストが完了しました",
    successBody:
      "メールアドレスと認証情報は直ちに削除または匿名化されました。サーバーの訪問記録とロケ地投稿の原本は通常の閲覧から直ちに除外され、30日以内に完全に削除されます。",
    emailLabel: "登録メールアドレス",
    emailPlaceholder: "登録したメールアドレス",
    passwordLabel: "現在のパスワード",
    passwordPlaceholder: "現在のパスワード",
    confirmation:
      "アカウントは復元できず、端末にのみ保存された場所・コース・旅行設定はアプリを直接削除または初期化する必要があることを確認しました。",
    submitting: "削除処理中",
    submit: "アカウントの完全削除をリクエスト",
    securityBefore:
      "入力したパスワードの原文は保存しません。必ずアドレスバーの ",
    securityAfter: " とHTTPS接続を確認してください。",
  },
};
