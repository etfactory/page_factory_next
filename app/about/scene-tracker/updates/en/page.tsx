import { UpdatesContent, updatesMetadata } from "../updates-content";

export const metadata = updatesMetadata("en");

export default function EnglishUpdatesPage() {
  return <UpdatesContent locale="en" />;
}
