import type { Metadata } from "next";
import { releaseVersionRange } from "./release-notes";
import { UpdatesContent } from "./updates-content";

export const metadata: Metadata = {
  title: "업데이트 내역 | Scene Tracker",
  description: `Scene Tracker ${releaseVersionRange.oldest}부터 ${releaseVersionRange.latest}까지의 주요 업데이트 내역을 확인하세요.`,
  alternates: {
    canonical: "https://etfactory.dev/about/scene-tracker/updates",
    languages: {
      "ko-KR": "https://etfactory.dev/about/scene-tracker/updates",
      "en-US": "https://etfactory.dev/about/scene-tracker/updates/en",
    },
  },
};

export default function UpdatesPage() {
  return <UpdatesContent language="ko" />;
}
