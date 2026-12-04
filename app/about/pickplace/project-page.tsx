import Image from "next/image";
import { FiBarChart2, FiCoffee, FiCompass, FiPlay } from "react-icons/fi";
import { PickPlaceFooter, PickPlaceHeader } from "./project-shell";
import BackgroundSection from "./background-section";
import { StatGroup, StatNumber } from "./animated-stats";
import TeamSection from "./team-section";
import { projectCopy } from "./project-copy";
import styles from "./pickplace.module.css";

const imageRoot = "/images/pickplace";

export default function ProjectPage({ locale }: { locale: "ko" | "en" }) {
  const { hero, details, overview, caseStudy, technology } = projectCopy[locale];
  return (
    <article id="top" lang={locale} className={styles.page}>
      <PickPlaceHeader locale={locale} />

      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker} lang="en">Capstone Design II · 2026</p>
            <h1 id="hero-title">{hero.title}<br /><em>{hero.emphasis}</em></h1>
            <p className={styles.intro}>{hero.intro}</p>
            <div className={styles.actions}>
              <a href="#background" className={styles.primary}><FiBarChart2 aria-hidden="true" />{hero.backgroundLink}</a>
              <a href="https://youtu.be/8EN3_JPQ2dI" className={styles.secondary}><FiPlay aria-hidden="true" />{hero.demoLink}</a>
            </div>
          </div>
          <div className={styles.art}>
            <Image
              src={imageRoot + "/neighborhood.webp"}
              alt={hero.imageAlt}
              width={1448}
              height={1086}
              sizes="(max-width: 760px) 94vw, (max-width: 1340px) 51vw, 680px"
              className={styles.neighborhood}
              preload
            />
          </div>
        </div>
      </section>

      <div className={styles.summary}>
        <dl className={styles.summaryInner}>
          {details.map(({ label, value, icon: Icon }) => (
            <div key={label} className={styles.summaryItem}>
              <dt><Icon aria-hidden="true" />{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <BackgroundSection locale={locale} />

      <section id="overview" className={styles.section} aria-labelledby="overview-title">
        <p className={styles.kicker}>{overview.label}</p>
        <h2 id="overview-title">{overview.title}</h2>
        <p className={styles.sectionIntro}>{overview.intro}</p>
        <div className={styles.overview}>
          <figure className={styles.mapFigure}>
            <Image
              src={imageRoot + "/district-map.webp"}
              width={1442}
              height={748}
              sizes="(max-width: 900px) 92vw, 57vw"
              alt={overview.imageAlt}
            />
            <figcaption><FiCompass aria-hidden="true" />{overview.caption}</figcaption>
          </figure>
          <ol className={styles.steps}>
            {overview.steps.map(({ icon: Icon, title, description }) => (
              <li key={title}>
                <Icon aria-hidden="true" />
                <div><h3>{title}</h3><p>{description}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="case-study" className={styles.caseSection} aria-labelledby="case-title">
        <div className={styles.section}>
          <p className={styles.kicker}>{caseStudy.label}</p>
          <h2 id="case-title">{caseStudy.title}</h2>
          <p className={styles.sectionIntro}>{caseStudy.intro}</p>
          <dl className={styles.indicators}>
            {caseStudy.indicators.map(({ label, value, fractionDigits, unit, note }) => (
              <StatGroup as="div" key={label}>
                <dt>{label}</dt>
                <dd>
                  <strong><StatNumber value={value} locale={locale} fractionDigits={fractionDigits} /></strong>
                  {unit && <span>{unit}</span>}
                </dd>
                <dd className={styles.note}>{note}</dd>
              </StatGroup>
            ))}
          </dl>
          <div className={styles.caseMethod}>
            <div>
              <h3>{caseStudy.methodTitle}</h3>
              <p>{caseStudy.method}</p>
            </div>
            <div className={styles.calculation}>
              <p>{caseStudy.calculation}</p>
              <p>{caseStudy.result}</p>
            </div>
          </div>
          <div className={styles.caseReading}>
            <FiCoffee aria-hidden="true" />
            <p><strong>{caseStudy.visitTitle}</strong>{caseStudy.visit}</p>
          </div>
          <details className={styles.details}>
            <summary>{caseStudy.screenshotLink}</summary>
            <Image src={imageRoot + "/analysis-result.webp"} width={1070} height={1024}
              sizes="(max-width: 640px) 90vw, 535px"
              alt={caseStudy.imageAlt} />
          </details>
        </div>
      </section>

      <section id="technology" className={styles.section} aria-labelledby="tech-title">
        <p className={styles.kicker}>{technology.label}</p>
        <h2 id="tech-title">{technology.title}</h2>
        <div className={styles.techList}>
          {technology.architecture.map(([title, stack, description]) => (
            <div key={title}><h3>{title}</h3><p className={styles.stack}>{stack}</p><p>{description}</p></div>
          ))}
        </div>
        <div className={styles.model}>
          <div>
            <h3>{technology.modelTitle}</h3>
            <p>{technology.training}</p>
            <p>{technology.evaluation}</p>
          </div>
          <table className={styles.table}>
            <caption>{technology.tableCaption}</caption>
            <thead>
              <tr>{technology.tableHeaders.map((heading) => <th key={heading} scope="col">{heading}</th>)}</tr>
            </thead>
            <tbody>
              <tr><th scope="row">{technology.nextQuarter}</th><td>2,398{technology.sampleUnit}</td><td>22.1{technology.errorUnit}</td><td>15.9{technology.errorUnit}</td></tr>
              <tr><th scope="row">{technology.twoQuarters}</th><td>2,397{technology.sampleUnit}</td><td>22.8{technology.errorUnit}</td><td>19.6{technology.errorUnit}</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <TeamSection locale={locale} />
      <PickPlaceFooter locale={locale} />
    </article>
  );
}
