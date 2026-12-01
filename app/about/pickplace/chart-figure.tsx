"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./background-section.module.css";

export default function ChartFigure({ children }: { children: ReactNode }) {
  const figureRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const figure = figureRef.current;
    if (!figure || !window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.2) return;
      figure.dataset.motion = "draw";
      observer.disconnect();
    }, { threshold: 0.2 });

    figure.dataset.motion = "waiting";
    observer.observe(figure);
    return () => {
      observer.disconnect();
      delete figure.dataset.motion;
    };
  }, []);

  return <figure ref={figureRef} className={styles.chart}>{children}</figure>;
}
