import Image from "next/image";
import Link from "next/link";
import { FiGrid } from "react-icons/fi";
import LanguageToggle from "@/app/components/language-toggle";
import styles from "./pickplace.module.css";

type LocaleProps = { locale: "ko" | "en" };

const sections = [
  { id: "background", ko: ["개발 배경", "배경"], en: ["Background", "Why"] },
  { id: "overview", ko: ["서비스 소개", "서비스"], en: ["Overview", "Overview"] },
  { id: "case-study", ko: ["분석 사례", "사례"], en: ["Case study", "Case"] },
  { id: "technology", ko: ["기술 구성", "기술"], en: ["Technology", "Tech"] },
  { id: "team", ko: ["팀원 소개", "팀원"], en: ["Team", "Team"] },
];

function Brand() {
  return (
    <span className={styles.brand}>
      <Image src="/images/pickplace/pin.webp" alt="" width={26} height={35} />
      PickPlace
    </span>
  );
}

export function PickPlaceHeader({ locale }: LocaleProps) {
  const english = locale === "en";
  return (
    <>
      <a className={styles.skip} href="#background">{english ? "Skip to content" : "본문으로 이동"}</a>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a href="#top" className={styles.home} aria-label={english ? "PickPlace, back to top" : "PickPlace 프로젝트 처음으로"}>
            <Brand />
          </a>
          <nav className={styles.nav} aria-label={english ? "Project navigation" : "PickPlace 페이지 탐색"}>
            {sections.map(section => (
              <a key={section.id} href={"#" + section.id} aria-label={section[locale][0]}>
                <span className={styles.navLabel}>{section[locale][0]}</span>
                <span className={styles.shortNavLabel}>{section[locale][1]}</span>
              </a>
            ))}
          </nav>
          <div className={styles.headerActions}>
            <Link href={(english ? "/en" : "/") + "#portfolio_section"} className={styles.portfolio}>
              <FiGrid aria-hidden="true" />{english ? "Portfolio" : "포트폴리오"}
            </Link>
            <LanguageToggle locale={locale} href={english ? "/about/pickplace" : "/about/pickplace/en"} preserveSection />
          </div>
        </div>
      </header>
    </>
  );
}

export function PickPlaceFooter({ locale }: LocaleProps) {
  const english = locale === "en";
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div>
          <Brand />
          <p>{english ? "Kongju National University · Industry–Academic Capstone Design II, Fall 2026" : "국립공주대학교 · 2026년 2학기 산학캡스톤디자인프로젝트 II"}</p>
          <p>{english ? "Team GroundBreakers" : "터잡이 · GroundBreakers"}</p>
        </div>
        <Link href={(english ? "/en" : "/") + "#portfolio_section"} className={styles.portfolioLogo}>
          <Image
            src="/logo/page factory black.svg"
            alt={english ? "pageFactory portfolio" : "pageFactory 포트폴리오"}
            width={1064}
            height={159}
          />
        </Link>
      </div>
    </footer>
  );
}
