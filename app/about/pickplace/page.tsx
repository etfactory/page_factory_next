import type { Metadata } from "next";
import ProjectPage from "./project-page";

export const metadata: Metadata = {
  title: "PickPlace",
  description:
    "행정동별 인구와 업소 현황, 서울 상권의 매출 흐름을 함께 살펴보는 상권 진단 서비스 PickPlace의 개발 과정과 청운효자동 카페 분석 사례를 소개합니다.",
  alternates: {
    canonical: "https://etfactory.dev/about/pickplace",
    languages: {
      ko: "https://etfactory.dev/about/pickplace",
      en: "https://etfactory.dev/about/pickplace/en",
      "x-default": "https://etfactory.dev/about/pickplace",
    },
  },
};

export default function PickPlacePage() {
  return <ProjectPage locale="ko" />;
}
