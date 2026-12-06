"use client";

import { useEffect, useRef } from "react";
import styles from "./TawkChat.module.css";

declare global {
  interface Window {
    Tawk_API?: {
      hideWidget?: () => void;
      showWidget?: () => void;
      toggle?: () => void;
      maximize?: () => void;
      minimize?: () => void;
      onLoad?: () => void;
      [key: string]: unknown;
    };
    Tawk_LoadStart?: Date;
  }
}

const TAWK_PROPERTY_ID = "6b146337c351633d025cb051";
const TAWK_WIDGET_ID = "1k93q74mm";

/**
 * Loads Tawk.to's chat engine but hides its default launcher bubble,
 * replacing it with our own button using the logo's "head" mark so
 * the chat launcher matches brand instead of Tawk's green default.
 */
export default function TawkChat() {
  const injected = useRef(false);

  useEffect(() => {
    if (injected.current) return;
    if (document.getElementById("tawk-script")) return;
    injected.current = true;

    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();

    window.Tawk_API.onLoad = function () {
      window.Tawk_API?.hideWidget?.();
    };

    const script = document.createElement("script");
    script.id = "tawk-script";
    script.async = true;
    script.src = `https://embed.tawk.to/${TAWK_PROPERTY_ID}/${TAWK_WIDGET_ID}`;
    script.charset = "UTF-8";
    script.setAttribute("crossorigin", "*");
    document.body.appendChild(script);
  }, []);

  function handleClick() {
    window.Tawk_API?.toggle?.();
  }

  return (
    <button
      type="button"
      className={styles.launcher}
      onClick={handleClick}
      aria-label="Chat with Geegee Co"
    >
      <svg viewBox="-10 -10 300 270" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        {/* head — top circle, same path as Logo.tsx mark */}
        <path
          d="M101.035 12.22C150.639-12.811 210.939-0.517 246.784 41.936C282.629 84.389 284.643 145.896 251.653 190.604C218.663 235.311 159.297 251.525 108.162 229.793C57.026 208.062 27.496 154.069 36.785 99.29C59.904 105.617 84.533 97.072 98.765 77.785C112.996 58.499 113.899 32.445 101.035 12.22Z"
          fill="currentColor"
        />
        {/* eye — orange dot */}
        <path
          d="M6.095 43.35C6.095 68.755 26.69 89.35 52.095 89.35C77.5 89.35 98.095 68.755 98.095 43.35C98.095 17.945 77.5-2.65 52.095-2.65C26.69-2.65 6.095 17.945 6.095 43.35Z"
          fill="var(--orange, #ff8500)"
        />
      </svg>
      <span className={styles.badge} />
    </button>
  );
}
