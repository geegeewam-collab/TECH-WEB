"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import styles from "./work.module.css";

export type StripItem = {
  href: string;
  src: string;
  name: string;
  tag: string;
};

// a mix of crops so the strip feels collaged, not gridded
const ratios = ["4 / 5", "16 / 11", "1 / 1", "4 / 5", "16 / 11", "5 / 6"];

/**
 * Horizontal gallery that bleeds off the right edge. Native swipe on touch,
 * click-and-drag with the mouse. Each tile links to its case study.
 */
export default function WorkStrip({ items }: { items: StripItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, startX: 0, startLeft: 0, moved: false });

  const onMouseDown = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    drag.current = {
      down: true,
      startX: e.pageX,
      startLeft: el.scrollLeft,
      moved: false,
    };
  };
  const onMouseMove = (e: React.MouseEvent) => {
    const d = drag.current;
    const el = ref.current;
    if (!d.down || !el) return;
    const dx = e.pageX - d.startX;
    if (Math.abs(dx) > 5) d.moved = true;
    el.scrollLeft = d.startLeft - dx;
  };
  const end = () => {
    drag.current.down = false;
  };

  return (
    <div
      ref={ref}
      className={styles.strip}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={end}
      onMouseLeave={end}
      onClickCapture={(e) => {
        if (drag.current.moved) {
          e.preventDefault();
          e.stopPropagation();
          drag.current.moved = false;
        }
      }}
    >
      {items.map((item, i) => (
        <Link
          key={`${item.href}-${i}`}
          href={item.href}
          draggable={false}
          className={`${styles.tile} ${i % 2 ? styles.tileUp : styles.tileDown}`}
          style={{ aspectRatio: ratios[i % ratios.length] }}
        >
          <Image
            src={item.src}
            alt={`${item.name} — screen`}
            fill
            draggable={false}
            sizes="(max-width: 900px) 70vw, 30vw"
            style={{ objectFit: "cover" }}
          />
          <span className={styles.tileCap}>
            <b>{item.name}</b>
            <span>{item.tag}</span>
          </span>
        </Link>
      ))}
      <span className={styles.stripEnd} aria-hidden="true" />
    </div>
  );
}
