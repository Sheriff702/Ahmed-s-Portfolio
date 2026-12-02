import { introBar } from "../../content_option";
import styles from "./introbar.module.css";

export function IntroBar() {
  return (
    <div className={styles.bar}>
      <p className={styles.tagline}>{introBar.tagline}</p>
      <div className={styles.side}>
        {/* <span className={styles.place}>{introBar.place}</span> */}
        <a className={styles.button} href={introBar.work.href}>
          {introBar.work.label}
        </a>
        {/* <a
          className={`${styles.button} ${styles.start}`}
          href={introBar.start.href}
        >
          {introBar.start.label} <span aria-hidden="true">→</span>
        </a> */}
      </div>
    </div>
  );
}
