import { StatGroup, StatNumber } from "./animated-stats";
import project from "./pickplace.module.css";
import styles from "./background-section.module.css";

const challenges = [
  { ko: "경쟁 심화", en: "Stronger competition", percent: 61.0 },
  { ko: "원재료비", en: "Cost of raw materials", percent: 49.6 },
  { ko: "상권 쇠퇴", en: "Declining local business activity", percent: 33.5 },
];

const copy = {
  ko: {
    kicker: "개발 배경",
    title: "같은 업종도 동네마다 경쟁이 달라요",
    intro: "소상공인이 경영의 어려움으로 가장 많이 꼽은 건 ‘경쟁 심화’였어요. 그래서 예비 창업자가 답사를 나가기 전에 후보지마다 같은 업종이 몇 곳이고, 그 업종의 매출이 어떻게 변하는지 비교할 수 있도록 했어요.",
    employmentTitle: "취업자 중 자영업자 비중",
    employmentContext: "2025년 · 전국 취업자 기준",
    approximate: "약 ",
    countLabel: "국내 자영업자",
    count: { prefix: "약 ", value: 562, fractionDigits: 0, suffix: "만 명" },
    countDescription: "취업자 다섯 명 중 한 명꼴이에요.",
    sourceLabel: "자료",
    employmentSource: "국가데이터처, 2025년 연간 고용동향",
    challengesTitle: "소상공인이 꼽은 경영 어려움",
    challengesContext: "2024년 기준 · 복수응답 상위 3개 항목",
    challengesSource: "중소벤처기업부·소상공인시장진흥공단, 소상공인실태조사",
  },
  en: {
    kicker: "Background",
    title: "Competition varies from one neighborhood to the next",
    intro: "Stronger competition was the challenge small business owners cited most often. PickPlace helps founders see how many similar businesses operate in each neighborhood and how sales in that sector are changing before they visit a potential site.",
    employmentTitle: "Share of workers who are self-employed",
    employmentContext: "2025 · All employed people in South Korea",
    approximate: "≈",
    countLabel: "Self-employed workers in South Korea",
    count: { prefix: "About ", value: 5.62, fractionDigits: 2, suffix: " million" },
    countDescription: "Roughly one in five people with a job was self-employed.",
    sourceLabel: "Source",
    employmentSource: "Ministry of Data and Statistics, 2025 annual employment trends",
    challengesTitle: "Challenges small business owners reported",
    challengesContext: "2024 · Top three responses, multiple selections allowed",
    challengesSource: "Ministry of SMEs and Startups and the Small Enterprise and Market Service, Survey of Small Businesses",
  },
};

export default function BackgroundSection({ locale }: { locale: "ko" | "en" }) {
  const text = copy[locale];

  return (
    <section id="background" className={styles.background} aria-labelledby="background-title">
      <div className={project.section}>
        <p className={project.kicker}>{text.kicker}</p>
        <h2 id="background-title">{text.title}</h2>
        <p className={project.sectionIntro}>{text.intro}</p>
        <div className={styles.charts}>
          <StatGroup as="figure" className={styles.chart}>
            <figcaption>
              <h3>{text.employmentTitle}</h3>
              <p className={styles.context}>{text.employmentContext}</p>
            </figcaption>
            <div className={styles.employment}>
              <div className={styles.donut}>
                <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
                  <defs>
                    <mask id="pickplace-ring-reveal">
                      <circle className={styles.trackSweep} cx="60" cy="60" r="48" pathLength="100"
                        stroke="white" strokeWidth="20" strokeDasharray="100 100" />
                    </mask>
                  </defs>
                  <g transform="rotate(-90 60 60)" mask="url(#pickplace-ring-reveal)" strokeWidth="16">
                    <circle cx="60" cy="60" r="48" stroke="var(--line)" />
                    <circle className={styles.sweep} cx="60" cy="60" r="48" stroke="var(--pine)" pathLength="100" strokeDasharray="20 100" />
                  </g>
                </svg>
                <span className={styles.percent}>
                  {text.approximate}<b><StatNumber value={20} locale={locale} fractionDigits={0} duration={1100} /></b>%
                </span>
              </div>
              <div className={styles.count}>
                <p>{text.countLabel}</p>
                <strong>
                  {text.count.prefix}<StatNumber value={text.count.value} locale={locale} fractionDigits={text.count.fractionDigits} duration={1100} />{text.count.suffix}
                </strong>
                <p>{text.countDescription}</p>
              </div>
            </div>
            <p className={styles.source}>
              {text.sourceLabel} · <a href="https://mods.go.kr/board.es?act=view&bid=210&list_no=443017&mid=a10301030200">{text.employmentSource}</a>
            </p>
          </StatGroup>
          <StatGroup as="figure" className={styles.chart}>
            <figcaption>
              <h3>{text.challengesTitle}</h3>
              <p className={styles.context}>{text.challengesContext}</p>
            </figcaption>
            <ul className={styles.bars}>
              {challenges.map((challenge, index) => (
                <li key={challenge.ko}>
                  <div className={styles.barLabel}>
                    <span>{challenge[locale]}</span>
                    <b><StatNumber value={challenge.percent} locale={locale} fractionDigits={1} duration={850} delay={index * 90} />%</b>
                  </div>
                  <div className={styles.track} aria-hidden="true">
                    <span className={styles.fill} style={{ width: challenge.percent + "%" }} />
                  </div>
                </li>
              ))}
            </ul>
            <p className={styles.source}>
              {text.sourceLabel} · <a href="https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1066231&cbIdx=86">{text.challengesSource}</a>
            </p>
          </StatGroup>
        </div>
      </div>
    </section>
  );
}
