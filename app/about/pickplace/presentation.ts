import type { PresentationDeck } from "@/app/components/presentation-viewer";

const slideTitles = [
  { ko: "표지", en: "Cover" },
  { ko: "목차 · 개요와 설계", en: "Contents · Overview and design" },
  { ko: "목차 · 일정과 부록", en: "Contents · Schedule and appendix" },
  { ko: "변화하는 지역 상권", en: "Changing local markets" },
  { ko: "소비층의 변화", en: "Changing consumer demographics" },
  { ko: "창업 후보지의 경쟁", en: "Competition at a potential site" },
  { ko: "핵심 목표", en: "Project goals" },
  { ko: "기대효과", en: "Expected benefits" },
  { ko: "팀 구성", en: "Project team" },
  { ko: "주요 기능", en: "Key features" },
  { ko: "서비스 시연", en: "Product demo" },
  { ko: "기술 설계", en: "System architecture" },
  { ko: "프론트엔드", en: "Frontend" },
  { ko: "백엔드", en: "Backend" },
  { ko: "인공지능", en: "Machine learning pipeline" },
  { ko: "모델 학습 데이터", en: "Model training data" },
  { ko: "Huber 회귀 선택", en: "Choosing Huber regression" },
  { ko: "과거 분기 평가", en: "Evaluation on past quarters" },
  { ko: "자료가 부족할 때의 처리", en: "Handling missing data" },
  { ko: "주요 프로젝트 계획", en: "Project timeline" },
  { ko: "간트 차트", en: "Gantt chart" },
  { ko: "연구과제", en: "Future work" },
  { ko: "협업 규칙 · 이슈와 브랜치", en: "Collaboration · Issues and branches" },
  { ko: "협업 규칙 · 리뷰와 배포", en: "Collaboration · Reviews and releases" },
  { ko: "마무리", en: "Closing slide" },
];

export function pickPlacePresentation(locale: "ko" | "en"): PresentationDeck {
  return {
    title: locale === "en" ? "Final presentation (in Korean)" : "최종 발표자료",
    pdfHref: "/pdf/pickplace/presentation.pdf",
    imageDir: "/images/pickplace/presentation",
    width: 1600,
    height: 900,
    slideTitles: slideTitles.map(slide => slide[locale]),
  };
}
