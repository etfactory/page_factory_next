import type { Metadata } from "next";
import HomePage from "./components/home-page";

export const metadata: Metadata = {
  title: "pageFactory",
  description: "소프트웨어 개발자 오은택의 포트폴리오입니다. 모바일 앱, 웹 프론트엔드, 백엔드 작업을 소개합니다.",
  alternates: {
    canonical: "https://etfactory.dev/",
    languages: { ko: "https://etfactory.dev/", en: "https://etfactory.dev/en", "x-default": "https://etfactory.dev/" },
  },
};

export default function Home() {
  return <HomePage locale="ko" />;
}
