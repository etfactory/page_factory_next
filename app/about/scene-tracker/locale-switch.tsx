"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import {
  SCENE_TRACKER_LOCALES,
  SCENE_TRACKER_LOCALE_COOKIE,
  sceneTrackerPath,
} from "@/lib/scene-tracker-locale";
import type {
  SceneTrackerLocale,
  SceneTrackerPage,
} from "@/lib/scene-tracker-locale";
import styles from "./locale-switch.module.css";

type SceneTrackerLocaleSwitchProps = {
  page: SceneTrackerPage;
  current: SceneTrackerLocale;
  ariaLabel: string;
  tone?: "light" | "dark";
};

/**
 * Stores the visitor's explicit language choice so the middleware stops auto-detecting.
 * @param locale Chosen locale code
 */
function rememberLocale(locale: SceneTrackerLocale) {
  const { name, maxAgeSeconds, path } = SCENE_TRACKER_LOCALE_COOKIE;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${name}=${locale}; Max-Age=${maxAgeSeconds}; Path=${path}; SameSite=Lax${secure}`;
}

/** Globe icon shown before the current language name. */
function GlobeIcon() {
  return (
    <svg className={styles.globe} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
    </svg>
  );
}

/**
 * Renders the Scene Tracker page-language dropdown.
 * Options stay real links so crawlers can follow every language version; prefetch is off
 * because the Korean base path response depends on the cookie set on click.
 * @param props.page Page family whose language versions are linked
 * @param props.current Locale of the current page
 * @param props.ariaLabel Localized accessible name of the language choice
 * @param props.tone Light headers use the default; the dark project header uses "dark"
 */
export function SceneTrackerLocaleSwitch({
  page,
  current,
  ariaLabel,
  tone = "light",
}: SceneTrackerLocaleSwitchProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const listId = useId();
  const currentIndex = SCENE_TRACKER_LOCALES.findIndex(({ code }) => code === current);
  const currentLocale = SCENE_TRACKER_LOCALES[currentIndex];

  // Close when a pointer goes down outside the dropdown.
  useEffect(() => {
    if (!open) return;
    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, [open]);

  /**
   * Opens the list and moves focus to one option once it is visible.
   * @param index Option index to focus
   */
  const openAt = (index: number) => {
    setOpen(true);
    requestAnimationFrame(() => optionRefs.current[index]?.focus());
  };

  /** Closes the list and returns focus to the button. */
  const closeToButton = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };

  /** Opens the list with arrow keys; Enter and Space open it through the native click. */
  const handleButtonKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      openAt(currentIndex);
    }
  };

  /** Moves focus between options, activates with Space, and closes on Escape or Tab. */
  const handleListKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    const count = SCENE_TRACKER_LOCALES.length;
    const focused = optionRefs.current.findIndex(
      (option) => option === document.activeElement,
    );
    const moves: Record<string, number> = {
      ArrowDown: (focused + 1) % count,
      ArrowUp: (focused - 1 + count) % count,
      Home: 0,
      End: count - 1,
    };
    if (event.key in moves) {
      event.preventDefault();
      optionRefs.current[moves[event.key]]?.focus();
    } else if (event.key === "Escape") {
      event.preventDefault();
      closeToButton();
    } else if (event.key === "Tab") {
      setOpen(false);
    } else if (event.key === " " && focused >= 0) {
      event.preventDefault();
      optionRefs.current[focused]?.click();
    }
  };

  const rootClassName =
    tone === "dark" ? `${styles.dropdown} ${styles.dark}` : styles.dropdown;

  return (
    <div ref={rootRef} className={rootClassName} data-open={open || undefined}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.trigger}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${ariaLabel}: ${currentLocale.label}`}
        onClick={() => (open ? setOpen(false) : openAt(currentIndex))}
        onKeyDown={handleButtonKeyDown}
      >
        <GlobeIcon />
        <span lang={currentLocale.hrefLang}>{currentLocale.label}</span>
        <svg className={styles.chevron} viewBox="0 0 24 24" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <ul
        id={listId}
        role="listbox"
        aria-label={ariaLabel}
        className={styles.popover}
        onKeyDown={handleListKeyDown}
      >
        {SCENE_TRACKER_LOCALES.map(({ code, hrefLang, label }, index) => (
          <li key={code} role="presentation">
            <Link
              ref={(element) => {
                optionRefs.current[index] = element;
              }}
              href={sceneTrackerPath(page, code)}
              role="option"
              aria-selected={code === current}
              tabIndex={-1}
              className={code === current ? styles.optionActive : styles.option}
              hrefLang={hrefLang}
              lang={hrefLang}
              prefetch={false}
              onClick={() => {
                rememberLocale(code);
                setOpen(false);
              }}
            >
              {label}
              {code === current && (
                <svg className={styles.check} viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m5 12 5 5 9-10" />
                </svg>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
