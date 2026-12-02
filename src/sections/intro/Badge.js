import styles from "./badge.module.css";

export function Badge() {
  return (
    <div className={styles.badge}>
      <svg className="ring" viewBox="0 0 200 200" role="img" aria-label="Available for projects">
        <defs>
          <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <circle cx="100" cy="100" r="98" fill="#161616" />
        <text className={styles.text}>
          <textPath href="#badge-circle">AVAILABLE FOR PROJECTS • STOCKHOLM • </textPath>
        </text>
      </svg>
      <span className={styles.initials} aria-hidden="true">AS</span>
    </div>
  );
}
