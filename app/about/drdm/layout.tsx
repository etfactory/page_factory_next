import type { Metadata } from "next";
import Image from "next/image";
import ProjectFooter from "@/app/components/project-footer";
import styles from "./footer.module.css";

export const metadata: Metadata = {
  title: "Dr.DM",
  description: "Dr.DM Project Report",
};

export default function DrDMLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {children}
      <ProjectFooter
        className={styles.footer}
        locale="ko"
        brand={
          <span className={styles.brand}>
            <Image src="/logo/drdm.png" alt="" width={32} height={32} />
            Dr.DM
          </span>
        }
        course="국립공주대학교 · 2026년 1학기 캡스톤디자인 프로젝트"
        team="Team MedicalScript"
      />
    </>
  );
}
