import { AccountDeletionPage, accountDeletionMetadata } from "../account-deletion-page";

export const metadata = accountDeletionMetadata("zh-tw");

export default function TraditionalChineseAccountDeletionPage() {
  return <AccountDeletionPage locale="zh-tw" />;
}
