/**
 * Locale routing shared by the Scene Tracker pages and the middleware.
 * Keep this module free of React and Node APIs so the Edge middleware can import it.
 */

const SITE_ORIGIN = "https://etfactory.dev";
const SCENE_TRACKER_PATH = "/about/scene-tracker";

/** Scene Tracker page languages, in switcher display order. The Korean page stays at the base path. */
export const SCENE_TRACKER_LOCALES = [
  { code: "ko", hrefLang: "ko", label: "한국어" },
  { code: "en", hrefLang: "en", label: "English" },
  { code: "ja", hrefLang: "ja", label: "日本語" },
  { code: "zh-cn", hrefLang: "zh-Hans", label: "简体中文" },
  { code: "zh-tw", hrefLang: "zh-Hant", label: "繁體中文" },
] as const;

export type SceneTrackerLocale = (typeof SCENE_TRACKER_LOCALES)[number]["code"];

/** Base paths of the page families that exist in every Scene Tracker locale. */
export const SCENE_TRACKER_PAGES = {
  overview: SCENE_TRACKER_PATH,
  privacyPolicy: `${SCENE_TRACKER_PATH}/privacy-policy`,
  accountDeletion: `${SCENE_TRACKER_PATH}/account-deletion`,
  updates: `${SCENE_TRACKER_PATH}/updates`,
} as const;

export type SceneTrackerPage = keyof typeof SCENE_TRACKER_PAGES;

/**
 * Cookie that stores the visitor's explicit language choice from the switcher.
 * Every page family lives under the Scene Tracker path, so the choice carries across all of them.
 */
export const SCENE_TRACKER_LOCALE_COOKIE = {
  name: "st_locale",
  maxAgeSeconds: 60 * 60 * 24 * 365,
  path: SCENE_TRACKER_PATH,
} as const;

/**
 * Checks whether a value is one of the supported Scene Tracker locale codes.
 * @param value Raw value, e.g. from a cookie
 */
export function isSceneTrackerLocale(
  value: string | undefined | null,
): value is SceneTrackerLocale {
  return SCENE_TRACKER_LOCALES.some(({ code }) => code === value);
}

/**
 * Returns the path of a page family in the given locale.
 * @param page Page family
 * @param locale Locale code; Korean maps to the base path
 */
export function sceneTrackerPath(
  page: SceneTrackerPage,
  locale: SceneTrackerLocale,
): string {
  const basePath = SCENE_TRACKER_PAGES[page];
  return locale === "ko" ? basePath : `${basePath}/${locale}`;
}

/**
 * Finds the page family whose Korean base path equals the pathname.
 * Locale subpaths deliberately return null so they are never redirected.
 * @param pathname Request pathname
 */
export function sceneTrackerPageForBasePath(
  pathname: string,
): SceneTrackerPage | null {
  const normalized =
    pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const entry = Object.entries(SCENE_TRACKER_PAGES).find(
    ([, basePath]) => basePath === normalized,
  );
  return entry ? (entry[0] as SceneTrackerPage) : null;
}

/**
 * Builds the canonical URL and hreflang map for a page family.
 * @param page Page family
 * @param current Locale of the page being rendered
 * @returns Next.js `alternates` metadata
 */
export function sceneTrackerAlternates(
  page: SceneTrackerPage,
  current: SceneTrackerLocale,
) {
  const url = (locale: SceneTrackerLocale) =>
    `${SITE_ORIGIN}${sceneTrackerPath(page, locale)}`;
  return {
    canonical: url(current),
    languages: {
      ko: url("ko"),
      en: url("en"),
      ja: url("ja"),
      "zh-Hans": url("zh-cn"),
      "zh-Hant": url("zh-tw"),
      "x-default": url("ko"),
    },
  };
}

/**
 * Maps one language tag to a supported locale.
 * @param tag Lowercased BCP 47 tag such as `zh-hant-tw`
 * @returns Locale code, or null when the language is not supported
 */
function localeForLanguageTag(tag: string): SceneTrackerLocale | null {
  const [language, ...subtags] = tag.split("-");
  if (language === "ko" || language === "ja" || language === "en") {
    return language;
  }
  if (language !== "zh") return null;
  if (subtags.includes("hant")) return "zh-tw";
  if (subtags.includes("hans")) return "zh-cn";
  const isTraditionalRegion = subtags.some((subtag) =>
    ["tw", "hk", "mo"].includes(subtag),
  );
  return isTraditionalRegion ? "zh-tw" : "zh-cn";
}

/**
 * Parses an Accept-Language header into tags ordered by q-weight.
 * Entries with q=0, an invalid q value or the `*` wildcard are dropped; ties keep header order.
 * @param header Accept-Language header value
 */
function rankedLanguageTags(header: string): string[] {
  return header
    .split(",")
    .map((entry, index) => {
      const [rawTag, ...params] = entry.trim().split(";");
      const qParam = params.find((param) => param.trim().startsWith("q="));
      const quality = qParam ? Number(qParam.trim().slice(2)) : 1;
      return { tag: rawTag.trim().toLowerCase(), quality, index };
    })
    .filter(
      ({ tag, quality }) =>
        tag.length > 0 &&
        tag !== "*" &&
        Number.isFinite(quality) &&
        quality > 0 &&
        quality <= 1,
    )
    .sort((a, b) => b.quality - a.quality || a.index - b.index)
    .map(({ tag }) => tag);
}

/**
 * Picks the Scene Tracker locale for an Accept-Language header.
 * The highest-weighted supported language wins; when only unsupported languages are listed, English is used.
 * @param header Accept-Language header value
 * @returns Locale code, or null when the header names no language (empty or only `*`)
 */
export function negotiateSceneTrackerLocale(
  header: string,
): SceneTrackerLocale | null {
  const tags = rankedLanguageTags(header);
  if (tags.length === 0) return null;
  for (const tag of tags) {
    const locale = localeForLanguageTag(tag);
    if (locale) return locale;
  }
  return "en";
}
