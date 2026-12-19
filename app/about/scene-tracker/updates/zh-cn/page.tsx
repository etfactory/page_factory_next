import { UpdatesContent, updatesMetadata } from "../updates-content";

export const metadata = updatesMetadata("zh-cn");

export default function SimplifiedChineseUpdatesPage() {
  return <UpdatesContent locale="zh-cn" />;
}
