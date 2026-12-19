import { UpdatesContent, updatesMetadata } from "../updates-content";

export const metadata = updatesMetadata("ja");

export default function JapaneseUpdatesPage() {
  return <UpdatesContent locale="ja" />;
}
