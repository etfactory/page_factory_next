"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import styles from "./animated-stats.module.css";

type Motion = "static" | "waiting" | "draw";
const StatMotion = createContext<Motion>("static");

type StatGroupProps = {
  as: "figure" | "div";
  className?: string;
  children: ReactNode;
};

export function StatGroup({ as: Tag, className, children }: StatGroupProps) {
  const group = useRef<HTMLElement | null>(null);
  const [motion, setMotion] = useState<Motion>("static");

  useEffect(() => {
    if (!group.current || !window.IntersectionObserver) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.5) return;
      setMotion("draw");
      observer.disconnect();
    }, { threshold: 0.5 });

    function stopMotion() {
      if (preference.matches) {
        observer.disconnect();
        setMotion("static");
      }
    }

    setMotion("waiting");
    const firstNumber = group.current.querySelector("." + styles.number);
    observer.observe(firstNumber ?? group.current);
    preference.addEventListener("change", stopMotion);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", stopMotion);
    };
  }, []);

  return (
    <StatMotion.Provider value={motion}>
      <Tag ref={node => { group.current = node; }} className={className} data-motion={motion}>
        {children}
      </Tag>
    </StatMotion.Provider>
  );
}

type StatNumberProps = {
  value: number;
  locale: "ko" | "en";
  fractionDigits?: number;
  duration?: number;
  delay?: number;
};

export function StatNumber({ value, locale, fractionDigits = 0, duration = 850, delay = 0 }: StatNumberProps) {
  const motion = useContext(StatMotion);
  const output = useRef<HTMLSpanElement>(null);
  const format = useMemo(() => {
    const formatter = new Intl.NumberFormat(locale, {
      minimumFractionDigits: fractionDigits,
      maximumFractionDigits: fractionDigits,
    });
    return (n: number) => formatter.format(n).replace("-", "−");
  }, [locale, fractionDigits]);
  const finalValue = format(value);

  useEffect(() => {
    const node = output.current;
    if (motion !== "draw" || !node) return;

    const start = performance.now() + delay;
    const scale = 10 ** fractionDigits;
    let frame: number;

    const tick = (time: number) => {
      const progress = Math.max(0, Math.min(1, (time - start) / duration));
      const eased = 1 - (1 - progress) ** 3;
      const rounded = Math.round(value * eased * scale) / scale;
      const display = progress === 1 ? finalValue : format(rounded || 0);
      if (node.textContent !== display) node.textContent = display;
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [motion, value, duration, delay, fractionDigits, format, finalValue]);

  return (
    <span className={styles.number} data-animating={motion !== "static" || undefined}>
      <span className={styles.finalValue}>{finalValue}</span>
      {motion !== "static" && <span ref={output} className={styles.counter} aria-hidden="true">{format(0)}</span>}
    </span>
  );
}
