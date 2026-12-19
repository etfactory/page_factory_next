import { AccountDeletionPage, accountDeletionMetadata } from "../account-deletion-page";

export const metadata = accountDeletionMetadata("zh-cn");

export default function SimplifiedChineseAccountDeletionPage() {
  return <AccountDeletionPage locale="zh-cn" />;
}
