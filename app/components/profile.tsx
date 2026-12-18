import FadeInSection from "./scrollfadein";
import Skills from "./skills";
import LinkButton from "./linkbutton";
import SectionAssembly from "./section-assembly";

export default function ProfileSection({ locale = "ko" }: { locale?: "ko" | "en" }) {
  return (
    <FadeInSection id="profile_section" delay={200}>
      <div className="pf-container pf-content-container pf-section">
        {/* --- About Me --- */}
        <p lang="en" className="pf-eyebrow">01 · Profile</p>
        <h2 lang="en" className="pf-subsection-title">About Me</h2>
        <SectionAssembly label="type" accent="purple">
        <div className="mb-16 max-w-[720px] border-l-2 border-[var(--pf-signal)] pl-5 text-left md:pl-8">
          <p className="mb-5 text-[1.125rem] leading-[1.7]">
            {locale === "ko"
              ? "모바일 앱의 사용 흐름을 설계하고 구현합니다. Android와 iOS 네이티브 앱을 개발했고, React Native와 Flutter를 활용한 크로스 플랫폼 앱 개발 경험도 있습니다."
              : "I design and build mobile app experiences. I’ve developed native apps for Android and iOS, as well as cross-platform apps with React Native and Flutter."}
          </p>
          <p className="mb-5 text-[1.125rem] leading-[1.7]">
            {locale === "ko"
              ? "웹에서는 React로 프론트엔드를, Spring Boot, NestJS, FastAPI로 백엔드를 개발합니다."
              : "I also build web frontends with React and backends with Spring Boot, NestJS, and FastAPI."}
          </p>
        </div>

        </SectionAssembly>

        {/* --- Education --- */}
        <h2 lang="en" className="pf-subsection-title">Education</h2>
        <SectionAssembly label="education" accent="cyan">
        <div className="mb-16 max-w-[720px] border-l-2 border-[var(--pf-signal)] pl-5 text-left md:pl-8">
          <ul className="mb-16 list-none p-0 text-[var(--pf-text-primary)]">
            <li>
              <span className="block text-[1.2rem] font-bold">{locale === "ko" ? "국립공주대학교" : "Kongju National University"}</span>
              <span className="mt-1.5 block text-[1rem] text-[var(--pf-text-secondary)]">{locale === "ko" ? "컴퓨터공학부 소프트웨어전공" : "Division of Computer Engineering, Major in Software"}</span>
            </li>
          </ul>
        </div>

        </SectionAssembly>

        {/* --- Certifications --- */}
        <h2 lang="en" className="pf-subsection-title">Licenses & Certifications</h2>
        <SectionAssembly label="certifications" accent="cyan">
        <div className="mb-16 max-w-[720px] border-l-2 border-[var(--pf-signal)] pl-5 text-left md:pl-8">
          <ul className="mb-16 list-none p-0 text-[var(--pf-text-primary)]">
            <li>
              <span className="block text-[1.2rem] font-bold">{locale === "ko" ? "정보처리기사" : "Engineer Information Processing"}</span>
              <span className="mt-1.5 block text-[1rem] text-[var(--pf-text-secondary)]">{locale === "ko" ? "한국산업인력공단 · 2026.12" : "HRD Korea · Dec 2026"}</span>
            </li>
          </ul>
        </div>
        </SectionAssembly>

        {locale === "en" && (
          <>
            <h2 lang="en" className="pf-subsection-title">Military Service</h2>
            <SectionAssembly label="service" accent="cyan">
              <div className="mb-16 max-w-[720px] border-l-2 border-[var(--pf-signal)] pl-5 text-left md:pl-8">
                <p className="block text-[1.2rem] font-bold">Republic of Korea Army, Sergeant (E-5)</p>
                <p className="mt-1.5 block text-[1rem] text-[var(--pf-text-secondary)]">Non-Commissioned Officer Academy Assist Drill Sergeant for Personal Weapon</p>
              </div>
            </SectionAssembly>
          </>
        )}

        {/* --- Links --- */}
        <h2 lang="en" className="pf-subsection-title">Links</h2>
        <SectionAssembly label="links" accent="coral">
        <div className="mb-16 flex flex-wrap gap-3">
          <LinkButton
            text="GitHub"
            href="https://github.com/etfactory"
            style={{ backgroundColor: "#000000" }}
          />
          <LinkButton
            text="Blog"
            href="https://blog.etfactory.dev"
            style={{ backgroundColor: "#000000" }}
          />
        </div>

        </SectionAssembly>

        {/* --- Skills --- */}
        <SectionAssembly label="components" accent="cyan">
          <Skills />
        </SectionAssembly>
      </div>
    </FadeInSection>
  );
}
