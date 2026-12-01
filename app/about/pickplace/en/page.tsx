import type { Metadata } from "next";
import ProjectPage from "../project-page";

export const metadata: Metadata = {
  title: "PickPlace",
  description:
    "Explore how PickPlace compares neighborhood populations, business counts and sales trends, with a case study of cafés in Cheongunhyoja-dong, Seoul.",
  alternates: {
    canonical: "https://etfactory.dev/about/pickplace/en",
    languages: {
      ko: "https://etfactory.dev/about/pickplace",
      en: "https://etfactory.dev/about/pickplace/en",
      "x-default": "https://etfactory.dev/about/pickplace",
    },
  },
};

export default function EnglishPickPlacePage() {
  return <ProjectPage locale="en" />;
}
