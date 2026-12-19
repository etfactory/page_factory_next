import { AccountDeletionPage, accountDeletionMetadata } from "../account-deletion-page";

export const metadata = accountDeletionMetadata("en");

export default function EnglishAccountDeletionPage() {
  return <AccountDeletionPage locale="en" />;
}
