"use client";

import { useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type LanguageToggleProps = {
  locale: "ko" | "en";
  href: string;
  preserveSection?: boolean;
  onClick?: () => void;
};

export default function LanguageToggle({ locale, href, preserveSection, onClick }: LanguageToggleProps) {
  const link = useRef<HTMLAnchorElement>(null);
  const router = useRouter();
  const english = locale === "en";

  return (
    <Link
      ref={link}
      href={href}
      hrefLang={english ? "ko" : "en"}
      aria-label={english ? "Switch to Korean" : "영어로 전환"}
      onClick={onClick}
      onNavigate={(event) => {
        if (!preserveSection || !link.current) return;

        const article = link.current.closest("article");
        const header = link.current.closest("header");
        if (!article || !header) return;

        const readingLine = header.getBoundingClientRect().bottom + window.innerHeight * 0.2;
        const sections = article.querySelectorAll<HTMLElement>(":scope > section[id]");
        const current = Array.from(sections).reverse().find(section => section.getBoundingClientRect().top <= readingLine);
        if (current) {
          event.preventDefault();
          router.push(href + "#" + current.id);
        }
      }}
      className="inline-flex h-10 w-[72px] shrink-0 items-center rounded-full border border-[var(--pf-border-subtle)] bg-[var(--pf-bg-surface)] p-[3px] font-mono text-xs font-bold no-underline transition-colors hover:border-[var(--pf-border-strong)]"
    >
      {(["ko", "en"] as const).map(language => (
        <span
          key={language}
          aria-hidden="true"
          className={`flex h-8 w-8 items-center justify-center rounded-full ${locale === language ? "bg-[var(--pf-action-primary)] text-[var(--pf-action-on-primary)]" : "text-[var(--pf-text-secondary)]"}`}
        >{language.toUpperCase()}</span>
      ))}
    </Link>
  );
}
