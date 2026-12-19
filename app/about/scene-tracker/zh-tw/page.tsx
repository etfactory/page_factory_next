import { SceneTrackerOverview, overviewMetadata } from "../overview/scene-tracker-overview";

export const metadata = overviewMetadata("zh-tw");

export default function TraditionalChineseSceneTrackerPage() {
  return <SceneTrackerOverview locale="zh-tw" />;
}
