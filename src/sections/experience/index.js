import { jobs } from "../../content_option";
import styles from "./experience.module.css";

export function Experience() {
  return (
    <section className={styles.section}>
      <h2 className={`pp title ${styles.heading}`}>
        Been <span className="accent">there.</span> Done{" "}
        <span className="accent">that.</span>
      </h2>
      <ul>
        {jobs.map(({ role, where, date, d }) => (
          <li key={`${role}-${where}`} className={`xp pp ${styles.row}`}>
            <h3 className={styles.role}>{role}</h3>
            <p className={styles.meta}>
              {where} · {date}
            </p>
            <p className={styles.desc}>{d}</p>
          </li>
        ))}
      </ul>
      <ul className={`pp ${styles.facts}`} aria-label="Education and languages">
        <li className="pill pill--ink">
          Frontend Developer — Hyper Island, 2023–2025
        </li>
        <li className="pill">Swedish · English · Somali</li>
      </ul>
    </section>
  );
}
