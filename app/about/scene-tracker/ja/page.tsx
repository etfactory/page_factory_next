import { SceneTrackerOverview, overviewMetadata } from "../overview/scene-tracker-overview";

export const metadata = overviewMetadata("ja");

export default function JapaneseSceneTrackerPage() {
  return <SceneTrackerOverview locale="ja" />;
}
