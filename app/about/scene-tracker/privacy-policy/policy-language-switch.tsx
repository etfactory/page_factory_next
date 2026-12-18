import Link from "next/link";
import styles from "./privacy-policy.module.css";

const BASE_PATH = "/about/scene-tracker/privacy-policy";

/** Privacy Policy document languages, in display order. */
export const POLICY_LANGUAGES = [
  { code: "ko", hrefLang: "ko", path: BASE_PATH, label: "한국어" },
  { code: "en", hrefLang: "en", path: `${BASE_PATH}/en`, label: "English" },
  { code: "ja", hrefLang: "ja", path: `${BASE_PATH}/ja`, label: "日本語" },
  {
    code: "zh-cn",
    hrefLang: "zh-CN",
    path: `${BASE_PATH}/zh-cn`,
    label: "简体中文",
  },
  {
    code: "zh-tw",
    hrefLang: "zh-TW",
    path: `${BASE_PATH}/zh-tw`,
    label: "繁體中文",
  },
] as const;

export type PolicyLanguageCode = (typeof POLICY_LANGUAGES)[number]["code"];

const SITE_ORIGIN = "https://etfactory.dev";

/**
 * Builds the `alternates` metadata shared by every Privacy Policy language page.
 * @param current Language code of the page being rendered
 * @returns Canonical URL and hreflang map for Next.js metadata
 */
export function policyAlternates(current: PolicyLanguageCode) {
  const page = POLICY_LANGUAGES.find(({ code }) => code === current);
  return {
    canonical: `${SITE_ORIGIN}${page?.path ?? BASE_PATH}`,
    languages: {
      "ko-KR": `${SITE_ORIGIN}${BASE_PATH}`,
      "en-US": `${SITE_ORIGIN}${BASE_PATH}/en`,
      "ja-JP": `${SITE_ORIGIN}${BASE_PATH}/ja`,
      "zh-CN": `${SITE_ORIGIN}${BASE_PATH}/zh-cn`,
      "zh-TW": `${SITE_ORIGIN}${BASE_PATH}/zh-tw`,
      "x-default": `${SITE_ORIGIN}${BASE_PATH}`,
    },
  };
}

type PolicyLanguageSwitchProps = {
  current: PolicyLanguageCode;
  ariaLabel: string;
};

/**
 * Renders the document-language links, marking the current page.
 * @param props.current Language code of the current page
 * @param props.ariaLabel Localized accessible name of the navigation
 */
export function PolicyLanguageSwitch({
  current,
  ariaLabel,
}: PolicyLanguageSwitchProps) {
  return (
    <nav className={styles.languageSwitch} aria-label={ariaLabel}>
      {POLICY_LANGUAGES.map(({ code, hrefLang, path, label }) =>
        code === current ? (
          <span
            key={code}
            className={styles.languageButtonActive}
            aria-current="page"
            lang={hrefLang}
          >
            {label}
          </span>
        ) : (
          <Link
            key={code}
            href={path}
            className={styles.languageButton}
            hrefLang={hrefLang}
            lang={hrefLang}
          >
            {label}
          </Link>
        ),
      )}
    </nav>
  );
}
