import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./project-footer.module.css";

type ProjectFooterProps = {
  brand: ReactNode;
  course: string;
  team: string;
  locale: "ko" | "en";
  className: string;
};

export default function ProjectFooter({ brand, course, team, locale, className }: ProjectFooterProps) {
  const english = locale === "en";

  return (
    <footer id="project-footer" className={className}>
      <div className={styles.inner}>
        <div className={styles.credits}>
          <div className={styles.brand}>{brand}</div>
          <p>{course}</p>
          <p>{team}</p>
        </div>
        <Link href={english ? "/en#portfolio_section" : "/#portfolio_section"} className={styles.portfolio}>
          <Image
            src="/logo/page factory black.svg"
            alt={english ? "pageFactory portfolio" : "pageFactory 포트폴리오"}
            width={1064}
            height={159}
          />
        </Link>
      </div>
    </footer>
  );
}
