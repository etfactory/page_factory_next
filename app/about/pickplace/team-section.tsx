import { FaGithub } from "react-icons/fa";
import PresentationViewer from "@/app/components/presentation-viewer";
import { pickPlacePresentation } from "./presentation";
import project from "./pickplace.module.css";
import styles from "./team-section.module.css";

const members = [
  { name: { ko: "오은택", en: "Euntaek Oh" }, lead: true, role: "Full-Stack Developer", github: "https://github.com/etfactory" },
  { name: { ko: "정주원", en: "Juwon Jeong" }, role: "Backend Developer", github: "https://github.com/dreamcoffee" },
  { name: { ko: "김준서", en: "Joonseo Kim" }, role: "Backend Developer", github: "https://github.com/Joonseo123" },
];

const copy = {
  ko: {
    kicker: "팀원 소개",
    title: "팀 터잡이",
    intro: "국립공주대학교 컴퓨터공학부 소프트웨어전공 학생들이 캡스톤디자인프로젝트 II에서 PickPlace를 개발했어요.",
    rosterTitle: "팀원과 역할",
    practicesTitle: "어떻게 협업했나요?",
    githubLabel: (name: string) => name + " GitHub 프로필 (새 탭)",
    practices: [
      {
        title: "작업을 나눌 때",
        description: "기능별로 이슈를 열고 누가 맡을지, 무엇을 먼저 할지, 어디까지 구현하면 마칠지를 적기로 했어요.",
      },
      {
        title: "화면과 서버를 연결할 때",
        description: "API나 데이터베이스 구조, AI 모델이 주고받는 값이 바뀌면 관련 담당자가 먼저 합의하고 주요 결정은 이슈나 PR에 남기기로 했어요.",
      },
      {
        title: "코드를 합칠 때",
        description: "변경 사항을 실행하고 테스트한 뒤 리뷰를 요청해요. 백엔드 작업은 한 명 이상이 검토하고 승인한 뒤 합치도록 했어요.",
      },
    ],
  },
  en: {
    kicker: "Team",
    title: "GroundBreakers",
    intro: "Software engineering students at Kongju National University built PickPlace for their Capstone Design II project.",
    rosterTitle: "Members and roles",
    practicesTitle: "How we worked together",
    githubLabel: (name: string) => name + " on GitHub (opens in a new tab)",
    practices: [
      {
        title: "Dividing the work",
        description: "We opened an issue for each feature and agreed on who would own it, how urgent it was, and what would count as complete.",
      },
      {
        title: "Connecting the interface and server",
        description: "We agreed on changes to the API, database schema, and model inputs or outputs with the developers involved. We recorded key decisions in issues or pull requests.",
      },
      {
        title: "Reviewing changes",
        description: "We ran and tested changes before requesting a review. Backend pull requests needed approval from at least one reviewer before we merged them.",
      },
    ],
  },
};

export default function TeamSection({ locale }: { locale: "ko" | "en" }) {
  const text = copy[locale];

  return (
    <section id="team" className={styles.team} aria-labelledby="team-title">
      <div className={project.section}>
        <p className={project.kicker}>{text.kicker}</p>
        <h2 id="team-title">{text.title}{locale === "ko" && <> <span lang="en">GroundBreakers</span></>}</h2>
        <p className={project.sectionIntro}>{text.intro}</p>
        <div className={styles.columns}>
          <div className={styles.roster}>
            <h3>{text.rosterTitle}</h3>
            <dl>
              {members.map(({ name, lead, role, github }) => (
                <div key={github}>
                  <dt>{name[locale]}</dt>
                  <dd className={`${styles.role} ${project.englishLabel}`} lang="en">
                    <span>{role}</span>{lead && " · LEADER"}
                  </dd>
                  <dd className={styles.profile}>
                    <a
                      href={github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.githubLink}
                      aria-label={text.githubLabel(name[locale])}
                    >
                      <FaGithub size={20} aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3>{text.practicesTitle}</h3>
            <dl className={styles.practices}>
              {text.practices.map(({ title, description }) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <PresentationViewer deck={pickPlacePresentation(locale)} locale={locale} className={styles.presentation} />
      </div>
    </section>
  );
}
