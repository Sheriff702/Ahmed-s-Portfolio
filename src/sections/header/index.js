import { nav } from "../../content_option";
import styles from "./header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <a href="#top" className={styles.logo} aria-label="Ahmed Sharif, to the top">
        AHMED<span className="accent">/</span>SHARIF
      </a>
      <nav className={styles.nav} aria-label="Main">
        {nav.map(({ label, href, primary }) => (
          <a key={href} href={href} className={primary ? "pill pill--electric" : "pill"}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
