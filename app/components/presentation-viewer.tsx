"use client";

import { useState } from "react";
import Image from "next/image";
import { FiChevronLeft, FiChevronRight, FiExternalLink } from "react-icons/fi";
import styles from "./presentation-viewer.module.css";

export type PresentationDeck = {
  title: string;
  description?: string;
  pdfHref: string;
  imageDir: string;
  width: number;
  height: number;
  slideTitles: readonly string[];
};

type PresentationViewerProps = {
  deck: PresentationDeck;
  locale: "ko" | "en";
  className?: string;
  id?: string;
};

export default function PresentationViewer({ deck, locale, className = "", id = "presentation" }: PresentationViewerProps) {
  const [selectedPage, setPage] = useState(1);
  const total = deck.slideTitles.length;
  const page = Math.min(selectedPage, total);
  const english = locale === "en";
  const position = english ? `Slide ${page} of ${total}` : `전체 ${total}쪽 중 ${page}쪽`;
  const pdfLabel = english ? "Open PDF" : "PDF로 열기";

  return (
    <section id={id} className={`${styles.presentation} ${className}`} aria-labelledby={`${id}-title`}>
      <div className={styles.heading}>
        <div>
          <h3 id={`${id}-title`}>{deck.title}</h3>
          {deck.description && <p className={styles.description}>{deck.description}</p>}
        </div>
        <a
          href={page ? `${deck.pdfHref}#page=${page}` : deck.pdfHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={page ? (english ? `Open slide ${page} in the PDF (new tab)` : `발표자료 ${page}쪽을 PDF로 열기 (새 탭)`) : undefined}
        >
          {pdfLabel}<FiExternalLink aria-hidden="true" />
        </a>
      </div>
      {total > 0 && (
        <div className={styles.viewer}>
          <Image
            src={`${deck.imageDir}/slide-${String(page).padStart(2, "0")}.webp`}
            width={deck.width}
            height={deck.height}
            alt={`${position} · ${deck.slideTitles[page - 1]}`}
            className={styles.slide}
            unoptimized
          />
          <div className={styles.controls}>
            <select
              value={page}
              onChange={event => setPage(Number(event.target.value))}
              aria-label={english ? "Go to slide" : "슬라이드 선택"}
            >
              {deck.slideTitles.map((title, index) => (
                <option key={index + 1} value={index + 1}>{index + 1}. {title}</option>
              ))}
            </select>
            <div className={styles.pager}>
              <button
                type="button" disabled={page === 1}
                aria-label={english ? "Previous slide" : "이전 슬라이드"}
                onClick={() => setPage(page - 1)}
              ><FiChevronLeft aria-hidden="true" /></button>
              <output aria-live="polite" aria-atomic="true">{page} / {total}</output>
              <button
                type="button" disabled={page === total}
                aria-label={english ? "Next slide" : "다음 슬라이드"}
                onClick={() => setPage(page + 1)}
              ><FiChevronRight aria-hidden="true" /></button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
