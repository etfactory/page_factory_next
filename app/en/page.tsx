import type { Metadata } from "next";
import HomePage from "../components/home-page";

export const metadata: Metadata = {
  title: "pageFactory",
  description: "Euntaek Oh’s software development portfolio, featuring mobile apps, web interfaces, and backend services.",
  alternates: {
    canonical: "https://etfactory.dev/en",
    languages: { ko: "https://etfactory.dev/", en: "https://etfactory.dev/en", "x-default": "https://etfactory.dev/" },
  },
};

export default function EnglishHome() {
  return <HomePage locale="en" />;
}
