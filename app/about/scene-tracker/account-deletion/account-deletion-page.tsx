/** Scene Tracker 공개 계정 삭제 요청 페이지 (언어별 공용 레이아웃) */
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import {
  SCENE_TRACKER_LOCALES,
  sceneTrackerAlternates,
  sceneTrackerPath,
} from "@/lib/scene-tracker-locale";
import type { SceneTrackerLocale } from "@/lib/scene-tracker-locale";
import { SceneTrackerLocaleSwitch } from "../locale-switch";
import sceneStyles from "../scene-tracker.module.css";
import AccountDeletionForm from "./account-deletion-form";
import styles from "./account-deletion.module.css";
import { en } from "./content/en";
import { ja } from "./content/ja";
import { ko } from "./content/ko";
import type { AccountDeletionCopy } from "./content/types";
import { zhCn } from "./content/zh-cn";
import { zhTw } from "./content/zh-tw";

const COPY: Record<SceneTrackerLocale, AccountDeletionCopy> = {
  ko,
  en,
  ja,
  "zh-cn": zhCn,
  "zh-tw": zhTw,
};

const SUPPORT_EMAIL = "factory@etfactory.dev";

/** 끝 슬래시 제거 운영 API 주소 */
const apiBaseUrl =
  process.env.NEXT_PUBLIC_SCENE_TRACKER_API_BASE_URL?.trim().replace(
    /\/+$/,
    "",
  ) || null;

/**
 * Builds the per-locale metadata of the account deletion page.
 * @param locale Locale of the page being rendered
 */
export function accountDeletionMetadata(locale: SceneTrackerLocale): Metadata {
  return {
    ...COPY[locale].metadata,
    alternates: sceneTrackerAlternates("accountDeletion", locale),
  };
}

/**
 * Renders the account deletion page in one locale.
 * @param props.locale Locale whose copy and links are used
 */
export function AccountDeletionPage({ locale }: { locale: SceneTrackerLocale }) {
  const copy = COPY[locale];
  const htmlLang =
    SCENE_TRACKER_LOCALES.find(({ code }) => code === locale)?.hrefLang ?? "ko";
  const projectPath = sceneTrackerPath("overview", locale);
  const supportHref = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
    copy.formCard.supportSubject,
  )}`;

  return (
    <div className={`${sceneStyles.page} ${styles.page}`} lang={htmlLang}>
      <header className={styles.header}>
        <Link
          href={projectPath}
          className={styles.brand}
          aria-label={copy.header.projectAriaLabel}
        >
          <Image
            src="/logo/page factory black.svg"
            alt="pageFactory"
            width={1064}
            height={159}
            sizes="120px"
          />
          <span aria-hidden="true" />
          <b>SCENE TRACKER</b>
        </Link>
        <div className={styles.headerActions}>
          <SceneTrackerLocaleSwitch
            page="accountDeletion"
            current={locale}
            ariaLabel={copy.header.localeSwitchLabel}
          />
          <Link
            href={sceneTrackerPath("privacyPolicy", locale)}
            className={styles.policyLink}
          >
            {copy.header.privacy} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </header>

      <main>
        <section className={styles.hero} aria-labelledby="deletion-title">
          <p>ACCOUNT &amp; DATA DELETION</p>
          <h1 id="deletion-title">{copy.hero.title}</h1>
          <span>{copy.hero.intro}</span>
        </section>

        <div className={styles.shell}>
          <section className={styles.guide} aria-labelledby="deletion-guide">
            <p>BEFORE YOU CONTINUE</p>
            <h2 id="deletion-guide">{copy.guide.deletedTitle}</h2>
            <ul>
              {copy.guide.deletedItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h2>{copy.guide.timingTitle}</h2>
            <p>{copy.guide.timing}</p>
            <h2>{copy.guide.deviceTitle}</h2>
            <p>{copy.guide.device}</p>
          </section>

          <section
            className={styles.formCard}
            aria-labelledby="deletion-form-title"
          >
            <p>IDENTITY CONFIRMATION</p>
            <h2 id="deletion-form-title">{copy.formCard.title}</h2>
            <span>{copy.formCard.intro}</span>
            <AccountDeletionForm apiBaseUrl={apiBaseUrl} copy={copy.form} />
            <div className={styles.support}>
              <b>{copy.formCard.supportQuestion}</b>
              <a href={supportHref}>
                {copy.formCard.supportBefore}
                {SUPPORT_EMAIL}
                {copy.formCard.supportAfter}
              </a>
            </div>
          </section>
        </div>
      </main>

      <footer className={styles.footer}>
        <span>SCENE TRACKER · ACCOUNT DELETION</span>
        <Link href={projectPath}>{copy.footerBack}</Link>
      </footer>
    </div>
  );
}
