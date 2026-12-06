"use client";

import {
  useEffect,
  useState,
  type ReactNode,
  type ElementType,
} from "react";

type Props = {
  children: ReactNode;
  /** stagger delay in ms */
  delay?: number;
  as?: ElementType;
  className?: string;
};

/**
 * Restrained scroll-reveal: fades + rises once, when the element enters view.
 * Respects prefers-reduced-motion via the CSS in globals.css.
 */
export default function Reveal({
  children,
  delay = 0,
  as,
  className,
}: Props) {
  const Tag: ElementType = as ?? "div";
  const [el, setEl] = useState<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [el]);

  return (
    <Tag
      ref={setEl}
      className={`reveal ${visible ? "is-visible" : ""} ${className ?? ""}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
