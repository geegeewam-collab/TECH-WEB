import Image, { type StaticImageData } from "next/image";
import styles from "./parts.module.css";

/** A real app screen on a tilted phone. */
export function Phone({ screen, alt, right }: { screen: StaticImageData; alt: string; right?: boolean }) {
  return (
    <figure className={`${styles.phone} ${right ? styles.right : ""}`}>
      <div>
        <Image src={screen} alt={alt} sizes="340px" />
      </div>
      <figcaption>Sample data</figcaption>
    </figure>
  );
}

/** The NFLY card, drawn at whatever width its parent gives it. */
export function Card({ signal }: { signal?: boolean }) {
  return (
    <div className={styles.card} role="img" aria-label="A blue NFLY card with an agent's name and role">
      {signal && (
        <svg className={styles.signal} viewBox="0 0 400 400">
          <circle cx="200" cy="200" r="95" />
          <circle cx="200" cy="200" r="130" />
          <circle cx="200" cy="200" r="165" />
          <circle cx="200" cy="200" r="198" />
        </svg>
      )}
      <div className={styles.cardBack} />
      <div className={styles.cardFront}>
        <b>NFLY.</b>
        <span>
          Neema Wanjiku
          <small>Senior Loan Officer</small>
        </span>
        <svg viewBox="0 0 48 48">
          <circle cx="24" cy="24" r="7" />
          <circle cx="24" cy="24" r="14" />
          <circle cx="24" cy="24" r="21" />
        </svg>
      </div>
    </div>
  );
}

// Navy line, then the orange part.
const ICONS = {
  card: ["M3 5h18v14H3zM10.500 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0M5.500 16c.3-1.800 1.400-2.600 3-2.600s2.700.8 3 2.600", "M15 10h3M15 14h3"],
  chart: ["M3 21h18M6 21v-6M11 21v-9M16 21V11", "M4 9l5-4 4 2 7-5M15.500 2H20v4.500"],
  team: ["M15 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0M6.500 20c0-4 2.200-6 5.500-6s5.500 2 5.500 6z", "M5.500 6.500a2 2 0 1 0 0 4M2 17c0-2 1-3.500 3-3.800M18.500 6.500a2 2 0 1 1 0 4M22 17c0-2-1-3.500-3-3.800"],
  tap: ["M4 2.500h10v19H4zM8 18.500h2", "M17 9a4.500 4.500 0 0 1 0 6M19.500 6.500a8 8 0 0 1 0 11"],
  bell: ["M4 17a8 8 0 0 1 16 0zM2.500 20h19", "M12 9V6M10 6h4M7.500 14a4.500 4.500 0 0 1 2.500-3"],
  door: ["M12 2.500l8 3v6c0 5-3.500 8.500-8 10-4.500-1.500-8-5-8-10v-6z", "M13.800 10.500a1.800 1.800 0 1 1-3.600 0 1.800 1.800 0 0 1 3.600 0M12 12.500v3"],
  pay: ["M2.500 6h14v12h-14zM2.500 10h14M5.500 14.500h3", "M19 9a4.500 4.500 0 0 1 0 6M21.300 6.500a8 8 0 0 1 0 11"],
};

/** One line of a ruled list. */
export function Row({ icon, title, text, href, note }: { icon: keyof typeof ICONS; title: string; text: string; href?: string; note?: string }) {
  const inside = (
    <>
      <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
        <path d={ICONS[icon][0]} />
        <path className={styles.accent} d={ICONS[icon][1]} />
      </svg>
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      {note && <small>{note}</small>}
      {href && (
        <svg className={styles.go} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 18L18 6M8 6h10v10" />
        </svg>
      )}
    </>
  );
  return (
    <li>
      {href ? (
        <a className={styles.row} href={href}>
          {inside}
        </a>
      ) : (
        <div className={styles.row}>{inside}</div>
      )}
    </li>
  );
}

const COMPANIES = [
  ["Mfano Motors", "#ff7a00", "#031525"],
  ["Mfano Homes", "#f4f1ea", "#031525"],
  ["Mfano Tours", "#0b6b57", "#ffffff"],
  ["Mfano Credit", "#0878d5", "#ffffff"],
];

/** Cards as clients get them: same card, each company's own name and colour. */
export function CompanyCards({ caption = "Your name, your colour. These companies are made up." }: { caption?: string }) {
  return (
    <figure className={styles.deck}>
      <div>
        {COMPANIES.map(([company, background, color]) => (
          <div key={company} style={{ background, color }}>
            <b>{company}</b>
            <span>
              Neema Wanjiku
              <small>Senior Loan Officer</small>
            </span>
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <circle cx="24" cy="24" r="7" />
              <circle cx="24" cy="24" r="14" />
              <circle cx="24" cy="24" r="21" />
            </svg>
          </div>
        ))}
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
