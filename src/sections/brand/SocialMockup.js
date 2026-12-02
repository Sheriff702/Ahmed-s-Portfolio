import { Logo } from "./Logo";
import styles from "./social.module.css";

export function SocialMockup() {
  return (
    <div className={styles.panel}>
      <span className={styles.label}>
        06 — SOCIAL &amp; WEB <span className={styles.soft}>(MOCKUP)</span>
      </span>
      <div className={styles.content} aria-hidden="true">
        <div className={styles.profile}>
          <div className={styles.avatar}>
            <Logo name="icon" sizes="32px" />
          </div>
          <div className={styles.bio}>
            <b>creatune</b>
            <br />
            <span className={styles.muted}>Create dreams · Web &amp; design studio</span>
          </div>
          <span className={styles.follow}>Follow</span>
        </div>

        <div className={styles.feed}>
          <div className={styles.blue}>
            <Logo name="outline" className={styles.mark} />
          </div>
          <div className={styles.white}>
            <Logo name="light" className={styles.wordmark} />
          </div>
          <div className={styles.volt}>
            Create
            <br />
            dreams
          </div>
          <div className={styles.black}>
            <Logo name="dark" className={styles.wordmark} />
          </div>
          <div className={styles.sand}>
            <Logo name="icon" className={styles.mark} />
          </div>
          <div className={styles.ink}>
            New site
            <br />
            live ↗
          </div>
        </div>

        <div className={styles.bar}>
          <Logo name="light" sizes="80px" className={styles.barLogo} />
          <span className={styles.barNav}>
            <span>Work</span>
            <span>About</span>
            <span className={styles.cta}>Start a project</span>
          </span>
        </div>
      </div>
    </div>
  );
}
