import { AccountDeletionPage, accountDeletionMetadata } from "../account-deletion-page";

export const metadata = accountDeletionMetadata("ja");

export default function JapaneseAccountDeletionPage() {
  return <AccountDeletionPage locale="ja" />;
}
