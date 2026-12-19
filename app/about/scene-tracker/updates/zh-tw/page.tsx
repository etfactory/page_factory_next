import { UpdatesContent, updatesMetadata } from "../updates-content";

export const metadata = updatesMetadata("zh-tw");

export default function TraditionalChineseUpdatesPage() {
  return <UpdatesContent locale="zh-tw" />;
}
