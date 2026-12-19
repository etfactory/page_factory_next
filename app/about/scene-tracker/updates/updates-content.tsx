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
import { en } from "./content/en";
import { ja } from "./content/ja";
import { ko } from "./content/ko";
import type { UpdatesCopy } from "./content/types";
import { zhCn } from "./content/zh-cn";
import { zhTw } from "./content/zh-tw";
import { RELEASES, releaseVersionRange } from "./release-notes";
import styles from "./updates.module.css";

const COPY: Record<SceneTrackerLocale, UpdatesCopy> = {
  ko,
  en,
  ja,
  "zh-cn": zhCn,
  "zh-tw": zhTw,
};

/**
 * Builds the per-locale metadata of the release-notes page.
 * @param locale Locale of the page being rendered
 */
export function updatesMetadata(locale: SceneTrackerLocale): Metadata {
  return {
    ...COPY[locale].metadata,
    alternates: sceneTrackerAlternates("updates", locale),
  };
}

/**
 * Renders the Scene Tracker release notes in one locale.
 * @param props.locale Locale whose copy and links are used
 */
export function UpdatesContent({ locale }: { locale: SceneTrackerLocale }) {
  const copy = COPY[locale];
  const htmlLang =
    SCENE_TRACKER_LOCALES.find(({ code }) => code === locale)?.hrefLang ?? "ko";
  const overviewPath = sceneTrackerPath("overview", locale);

  return (
    <main className={`${sceneStyles.page} ${styles.page}`} lang={htmlLang}>
      <header className={styles.header}>
        <Link href={overviewPath} className={styles.brand}>
          <Image src="/logo/page factory black.svg" alt="pageFactory" width={1064} height={159} sizes="120px" />
          <span aria-hidden="true" /> SCENE TRACKER
        </Link>
        <div className={styles.actions}>
          <SceneTrackerLocaleSwitch
            page="updates"
            current={locale}
            ariaLabel={copy.header.localeSwitchLabel}
          />
          <Link href={overviewPath} className={styles.back}>
            {copy.header.back}
          </Link>
        </div>
      </header>

      <section className={styles.hero}>
        <p className={styles.eyebrow} lang="en">SCENE TRACKER · RELEASE NOTES</p>
        <h1>{copy.hero.title}</h1>
        <p>{copy.hero.body}</p>
      </section>

      <section className={styles.content} aria-labelledby="releases-heading">
        <div className={styles.intro}>
          <h2 id="releases-heading">{copy.historyHeading}</h2>
          <span>{releaseVersionRange.oldest} — {releaseVersionRange.latest}</span>
        </div>
        <div className={styles.list}>
          {RELEASES.map(({ version, date }) => {
            const notes = copy.releases[version];
            return (
              <article className={styles.release} key={version}>
                <div>
                  <span className={styles.version}>v{version}</span>
                  {date && <time className={styles.date} dateTime={date}>{date}</time>}
                </div>
                <div>
                  <h3>{notes.title}</h3>
                  <p>{notes.summary}</p>
                  <ul>{notes.changes.map((change) => <li key={change}>{change}</li>)}</ul>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <footer className={styles.footer}>
        <Link href={overviewPath}>{copy.footerLink}</Link>
      </footer>
    </main>
  );
}
