import { SceneTrackerOverview, overviewMetadata } from "../overview/scene-tracker-overview";

export const metadata = overviewMetadata("zh-cn");

export default function SimplifiedChineseSceneTrackerPage() {
  return <SceneTrackerOverview locale="zh-cn" />;
}
