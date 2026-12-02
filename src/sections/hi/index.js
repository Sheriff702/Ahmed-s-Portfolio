import { email } from "../../content_option";
import styles from "./hi.module.css";
import { IntroBar } from "../introbar";

export function SayHi() {
  return (
    <section id="hi" className={styles.section}>
      {/* <IntroBar /> */}
      <p className={`pp ${styles.lead}`}>
        Got a project, a brand or a launch you need help with?
      </p>
      <h2>
        <a href={`mailto:${email}`} className={`lt ${styles.big}`}>
          <span>Say</span>{" "}
          <span className="accent" style={{ animationDelay: "0.1s" }}>
            hi.
          </span>
        </a>
      </h2>
      <p className={styles.email}>
        <a href={`mailto:${email}`}>{email}</a>
      </p>
    </section>
  );
}
