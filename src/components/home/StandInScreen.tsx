import styles from "./StandInScreen.module.css";

/**
 * Art-directed stand-in product screens — abstract UI silhouettes in the
 * brand's surfaces, shown until real product screens are added.
 * 0 = landing, 1 = catalogue grid, 2 = dashboard.
 */
export default function StandInScreen({ variant }: { variant: number }) {
  const v = variant % 3;

  if (v === 0) {
    return (
      <div className={`${styles.screen} ${styles.landing}`}>
        <div className={styles.topbar}>
          <span className={styles.logo} />
          <span className={styles.navs}>
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className={styles.heroRow}>
          <div className={styles.heroText}>
            <span className={styles.h1} />
            <span className={styles.h1short} />
            <span className={styles.p} />
            <span className={styles.p} />
            <span className={styles.btn} />
          </div>
          <div className={styles.heroMedia} />
        </div>
      </div>
    );
  }

  if (v === 1) {
    return (
      <div className={`${styles.screen} ${styles.catalogue}`}>
        <span className={styles.h2} />
        <div className={styles.cards}>
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.cardMedia} />
              <span className={styles.cardLine} />
              <span className={styles.cardLineShort} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.screen} ${styles.dashboard}`}>
      <aside className={styles.side}>
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className={i === 1 ? styles.sideActive : styles.sideItem} />
        ))}
      </aside>
      <div className={styles.main}>
        <div className={styles.stats}>
          {Array.from({ length: 3 }, (_, i) => (
            <div key={i} className={styles.stat}>
              <span className={styles.statLabel} />
              <span className={styles.statValue} />
            </div>
          ))}
        </div>
        <div className={styles.chart}>
          {[38, 55, 46, 70, 62, 84, 58, 76, 92, 68, 80, 96].map((h, i) => (
            <span key={i} style={{ height: `${h}%` }} className={i === 8 ? styles.barAccent : styles.bar} />
          ))}
        </div>
      </div>
    </div>
  );
}
