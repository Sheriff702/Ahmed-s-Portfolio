import { socials } from "../../content_option";
import styles from "./hi.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.bar}>
        <span>© 2026 Ahmed Sharif</span>
        <ul className={styles.socials} aria-label="Social links">
          {socials.map(({ label, href }) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
