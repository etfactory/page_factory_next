import type { PresentationDeck } from "@/app/components/presentation-viewer";

const titles = [
  "Dr.DM 기획 및 설계 보고",
  "목차 · 개요, 기능, 기술 설계",
  "목차 · 의료 시스템 설계, 연구과제, 부록",
  "프로젝트 주제와 선정 배경",
  "핵심 목표",
  "팀 구성",
  "기능 구성 · 혈당과 활동 기록, 통계",
  "기능 구성 · 계정과 알림, 시연",
  "메인 화면과 오늘의 기록",
  "혈당 기록과 연속혈당측정기 연동",
  "식단과 운동 기록",
  "통계와 보고서 생성",
  "마이 페이지와 혈당 목표 설정",
  "알림, 로그인, 회원가입",
  "서비스 시연 영상",
  "모바일 앱, 서버, AI의 전체 구성",
  "프론트엔드 설계",
  "백엔드 설계",
  "인공지능 모델과 주요 기능",
  "의료 시스템의 전체 구성",
  "운동과 식단 가이드라인 설계",
  "응답 결과 검증과 실시간 전송",
  "향후 연구과제",
  "참고문헌",
  "Dr.DM 기획 및 설계 보고 마무리",
];

export const drdmPresentation = {
  title: "Presentation Material",
  description: "Dr.DM 프로젝트 기획 및 설계 발표 자료",
  pdfHref: "/pdf/drdm/presentation.pdf",
  imageDir: "/images/drdm/presentation",
  width: 1600,
  height: 900,
  slideTitles: titles,
} satisfies PresentationDeck;
