import type { ReleaseVersion } from "../release-notes";

/** Translated notes of one release. */
export type ReleaseCopy = {
  title: string;
  summary: string;
  changes: string[];
};

/** Translated copy of the Scene Tracker release-notes page. */
export type UpdatesCopy = {
  metadata: { title: string; description: string };
  header: { localeSwitchLabel: string; back: string };
  hero: { title: string; body: string };
  historyHeading: string;
  footerLink: string;
  /** Notes for every release in `RELEASES`; the type makes a missing version a compile error. */
  releases: Record<ReleaseVersion, ReleaseCopy>;
};
