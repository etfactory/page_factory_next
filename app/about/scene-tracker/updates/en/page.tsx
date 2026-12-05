import type { Metadata } from "next";
import { releaseVersionRange } from "../release-notes";
import { UpdatesContent } from "../updates-content";

export const metadata: Metadata = {
  title: "Release Notes | Scene Tracker",
  description: `See what changed in Scene Tracker from version ${releaseVersionRange.oldest} through ${releaseVersionRange.latest}.`,
  alternates: {
    canonical: "https://etfactory.dev/about/scene-tracker/updates/en",
    languages: {
      "ko-KR": "https://etfactory.dev/about/scene-tracker/updates",
      "en-US": "https://etfactory.dev/about/scene-tracker/updates/en",
    },
  },
};

export default function EnglishUpdatesPage() {
  return <UpdatesContent language="en" />;
}
