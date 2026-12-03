"use client";

import { useEffect, useRef } from "react";
import styles from "./Hero.module.css";

/**
 * Signature moment #1 — a soft terracotta light that drifts toward the cursor.
 * Touch devices get a slow autonomous drift; reduced-motion gets a still light.
 * The loop only runs while the hero is on screen.
 */
export default function HeroLight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host) return;

    let tx = 0.62;
    let ty = 0.4;
    let x = tx;
    let y = ty;
    const set = () => {
      el.style.setProperty("--x", `${(x * 100).toFixed(2)}%`);
      el.style.setProperty("--y", `${(y * 100).toFixed(2)}%`);
    };
    set();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const start = performance.now();
    let raf = 0;
    let running = false;

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width;
      ty = (e.clientY - r.top) / r.height;
    };

    const tick = (now: number) => {
      if (!fine) {
        const t = (now - start) / 1000;
        tx = 0.5 + 0.24 * Math.sin(t * 0.22);
        ty = 0.42 + 0.14 * Math.sin(t * 0.31 + 1.2);
      }
      // ease toward the target — the lag is what makes it feel like light
      x += (tx - x) * 0.055;
      y += (ty - y) * 0.055;
      set();
      if (running) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        raf = requestAnimationFrame(tick);
      } else if (!entry.isIntersecting) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(host);
    if (fine) host.addEventListener("pointermove", onMove);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <div ref={ref} className={styles.light} aria-hidden="true" />;
}
