import { SceneTrackerOverview, overviewMetadata } from "../overview/scene-tracker-overview";

export const metadata = overviewMetadata("en");

export default function EnglishSceneTrackerPage() {
  return <SceneTrackerOverview locale="en" />;
}
