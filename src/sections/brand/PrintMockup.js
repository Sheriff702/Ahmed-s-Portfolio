import { Logo } from "./Logo";
import styles from "./print.module.css";

export function PrintMockup() {
  return (
    <div className={styles.panel}>
      <span className={styles.label}>
        05 — PRINT <span className={styles.soft}>(MOCKUP)</span>
      </span>
      <div
        className={styles.stage}
        role="img"
        aria-label="Creatune business card mockup, front and back"
      >
        <div className={`${styles.card} ${styles.back}`}>
          <Logo name="outline" sizes="96px" className={styles.mark} />
        </div>
        <div className={`${styles.card} ${styles.front}`}>
          <Logo name="light" sizes="168px" className={styles.wordmark} />
          <div className={styles.details}>
            <div>
              <b>Ahmed Sharif</b>
              <br />
              Founder · Frontend &amp; design
            </div>
            <div className={styles.contact}>
              ahmed.sharif@live.se
              <br />
              Stockholm, SE
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
