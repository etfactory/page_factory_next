import { SceneTrackerOverview, overviewMetadata } from "./overview/scene-tracker-overview";

export const metadata = overviewMetadata("ko");

export default function SceneTrackerPage() {
  return <SceneTrackerOverview locale="ko" />;
}
