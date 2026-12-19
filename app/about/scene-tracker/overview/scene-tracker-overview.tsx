import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import {
  SCENE_TRACKER_LOCALES,
  sceneTrackerAlternates,
  sceneTrackerPath,
} from "@/lib/scene-tracker-locale";
import type { SceneTrackerLocale } from "@/lib/scene-tracker-locale";
import { SceneTrackerLocaleSwitch } from "../locale-switch";
import styles from "../scene-tracker.module.css";
import { en } from "./en";
import { FeatureIcon } from "./feature-icon";
import { ja } from "./ja";
import { ko } from "./ko";
import type { OverviewCopy } from "./types";
import { zhCn } from "./zh-cn";
import { zhTw } from "./zh-tw";

const COPY: Record<SceneTrackerLocale, OverviewCopy> = {
  ko,
  en,
  ja,
  "zh-cn": zhCn,
  "zh-tw": zhTw,
};

const APP_STORE_URL =
  "https://apps.apple.com/kr/app/scene-tracker-filming-location/id6805334478";
const UPDATES_PATH = "/about/scene-tracker/updates";

const FEATURE_ICONS = ["film", "compass", "sliders", "route", "visit", "submission"];
const STEP_LABELS = ["SCENE", "EVIDENCE", "PLAN", "VISIT", "RECORD"];
const DIAGRAM_LABELS = ["01 / DISCOVER", "02 / RESEARCH", "03 / CONNECT", "04 / REVIEW"];

/**
 * Builds the per-locale metadata of the project page.
 * @param locale Locale of the page being rendered
 */
export function overviewMetadata(locale: SceneTrackerLocale): Metadata {
  return {
    ...COPY[locale].metadata,
    alternates: sceneTrackerAlternates("overview", locale),
  };
}

/**
 * Returns the release-notes path for a locale; only Korean and English exist.
 * @param locale Locale of the project page
 */
function updatesPath(locale: SceneTrackerLocale) {
  return locale === "ko" ? UPDATES_PATH : `${UPDATES_PATH}/en`;
}

/**
 * Renders text lines separated by line breaks.
 * @param props.lines Lines in display order
 */
function Lines({ lines }: { lines: string[] }) {
  return lines.map((line, index) => (
    <Fragment key={line}>
      {index > 0 && <br />}
      {line}
    </Fragment>
  ));
}

/**
 * Renders the Scene Tracker project page in one locale.
 * @param props.locale Locale whose copy and links are used
 */
export function SceneTrackerOverview({ locale }: { locale: SceneTrackerLocale }) {
  const copy = COPY[locale];
  const htmlLang =
    SCENE_TRACKER_LOCALES.find(({ code }) => code === locale)?.hrefLang ?? "ko";
  const privacyPath = sceneTrackerPath("privacyPolicy", locale);
  const stack = [
    ["Mobile", "React Native · Expo Router · TypeScript"],
    ["API", "NestJS · Zod · TanStack Query"],
    ["Data", "PostgreSQL · PostGIS · TypeORM"],
    ["Travel data", copy.status.stack.travelData],
    ["Research", copy.status.stack.research],
    ["Trust", copy.status.stack.trust],
    ["Operations", copy.status.stack.operations],
    ["Delivery", copy.status.stack.delivery],
  ];

  return (
    <main className={styles.page} lang={htmlLang}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand} aria-label={copy.header.homeAriaLabel}>
          <Image
            src="/logo/page factory black.svg"
            alt="pageFactory"
            width={1064}
            height={159}
            sizes="120px"
          />
        </Link>
        <nav aria-label={copy.header.navAriaLabel}>
          <a href="#experience">Experience</a>
          <a href="#system">System</a>
          <a href="#status">Status</a>
          <Link href={updatesPath(locale)}>Updates</Link>
          <Link href={privacyPath}>Privacy</Link>
        </nav>
        <div className={styles.headerActions}>
          <SceneTrackerLocaleSwitch
            page="overview"
            current={locale}
            ariaLabel={copy.header.localeSwitchLabel}
            tone="dark"
          />
          <a className={styles.downloadLink} href="#download">
            {copy.header.download} <span aria-hidden="true">↓</span>
          </a>
        </div>
      </header>

      <section className={styles.hero} aria-labelledby="scene-title">
        <div className={styles.heroArtwork}>
          <div className={styles.heroCopy}>
            <p className={styles.heroBrand} lang="en">SCENE TRACKER</p>
            <h1 id="scene-title">
              {copy.hero.titleLead}<br />
              <em>{copy.hero.titleEmphasis}</em>
            </h1>
          </div>
          <Image
            className={styles.postcard}
            src="/images/scene-tracker/seoul-postcard.webp"
            width={464}
            height={348}
            alt=""
            loading="eager"
            unoptimized
          />
        </div>
        <div className={styles.heroFooter}>
          <a href="#experience" className={styles.exploreLink}>
            {copy.hero.explore} <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <section className={styles.statement}>
        <p>WHY</p>
        <div>
          <h2>
            {copy.statement.titleLead}
            <br />
            {copy.statement.titleBefore}<span>{copy.statement.titleHighlight}</span>{copy.statement.titleAfter}
          </h2>
          <p>
            <Lines lines={copy.statement.body} />
          </p>
        </div>
      </section>

      <section id="experience" className={styles.features}>
        <div className={styles.sectionIntro}>
          <p className={styles.eyebrow}>
            <span /> CORE EXPERIENCE
          </p>
          <h2><Lines lines={copy.features.title} /></h2>
        </div>
        <div className={styles.featureGrid}>
          {copy.features.items.map((feature, index) => (
            <article key={FEATURE_ICONS[index]} className={styles.featureCard}>
              <div className={styles.featureTop}>
                <span>0{index + 1}</span>
                <i><FeatureIcon name={FEATURE_ICONS[index]} /></i>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.flow}>
        <div className={styles.sectionIntro}>
          <p className={styles.eyebrow}>
            <span /> HOW IT WORKS
          </p>
          <h2><Lines lines={copy.flow.title} /></h2>
        </div>
        <ol>
          {STEP_LABELS.map((label, index) => (
            <li key={label}>
              <span>0{index + 1}</span>
              <b>{label}</b>
              <p>{copy.flow.steps[index]}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="system" className={styles.system}>
        <div className={styles.systemCopy}>
          <p className={styles.eyebrow}>
            <span /> RELIABLE BY DESIGN
          </p>
          <h2><Lines lines={copy.system.title} /></h2>
          <p>{copy.system.body}</p>
          <ul>
            {copy.system.checks.map((check) => (
              <li key={check}>{check}</li>
            ))}
          </ul>
        </div>
        <div className={styles.dataDiagram}>
          {DIAGRAM_LABELS.map((label, index) => (
            <Fragment key={label}>
              {index > 0 && <i>→</i>}
              <div
                className={
                  index === 1
                    ? `${styles.dataNode} ${styles.dataNodeAccent}`
                    : styles.dataNode
                }
              >
                <small>{label}</small>
                <b>{copy.system.nodes[index].title}</b>
                <span>{copy.system.nodes[index].detail}</span>
              </div>
            </Fragment>
          ))}
        </div>
      </section>

      <section id="status" className={styles.status}>
        <div className={styles.statusHeading}>
          <div>
            <p className={styles.eyebrow}>
              <span /> BUILD STATUS
            </p>
            <h2><Lines lines={copy.status.title} /></h2>
          </div>
          <p>{copy.status.body}</p>
        </div>
        <div className={styles.statusGrid}>
          <div className={styles.progressCard}>
            <span>IMPLEMENTED</span>
            <strong>KO·EN</strong>
            <p>{copy.status.implemented.summary}</p>
            <div><i /></div>
            <small>{copy.status.implemented.detail}</small>
          </div>
          <div className={styles.progressCard}>
            <span>PLANNED</span>
            <strong>NEXT</strong>
            <p>{copy.status.planned.summary}</p>
            <div><i /></div>
            <small>{copy.status.planned.detail}</small>
          </div>
          <div className={styles.stackCard}>
            {stack.map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <b>{value}</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="download" className={styles.finalCta}>
        <p>FROM SCREEN TO STREET</p>
        <h2>
          {copy.cta.titleLead}
          <br />
          <span>{copy.cta.titleHighlight}</span>
        </h2>
        <Link href={APP_STORE_URL} className={styles.appStoreButton} target="_blank">
          <Image
            src="/app-store-badge.svg"
            alt={copy.cta.appStoreAlt}
            width={130}
            height={40}
            sizes="180px"
          />
        </Link>
        <Link href="/" className={styles.primaryButton}>
          {copy.cta.backHome} <span aria-hidden="true">↗</span>
        </Link>
        <div className={styles.footerLinks}>
          <Link href={privacyPath} className={styles.privacyLink}>
            {copy.cta.privacy}
          </Link>
          <span aria-hidden="true">·</span>
          <Link href={updatesPath(locale)} className={styles.privacyLink}>
            {copy.cta.updates}
          </Link>
        </div>
      </section>
    </main>
  );
}
