/**
 * Scene Tracker releases, newest first. Translated titles and changes live in `content/<locale>.ts`,
 * keyed by version, so every locale shares one version list and date.
 */
export const RELEASES = [
  { version: "1.1.0", date: null },
  { version: "1.0.4", date: "2026-09-16" },
  { version: "1.0.3", date: "2026-09-12" },
  { version: "1.0.2", date: "2026-08-26" },
  { version: "1.0.1", date: null },
  { version: "1.0", date: null },
] as const;

export type ReleaseVersion = (typeof RELEASES)[number]["version"];

export const releaseVersionRange = {
  oldest: (RELEASES.at(-1) ?? RELEASES[0]).version,
  latest: RELEASES[0].version,
} as const;
