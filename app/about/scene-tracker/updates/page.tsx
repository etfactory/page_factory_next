import { UpdatesContent, updatesMetadata } from "./updates-content";

export const metadata = updatesMetadata("ko");

export default function UpdatesPage() {
  return <UpdatesContent locale="ko" />;
}
