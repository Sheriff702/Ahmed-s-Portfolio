import Image from "next/image";
import { cv, intro, portrait } from "../../content_option";
import { Badge } from "../../components/badge";

import styles from "./intro.module.css";

export function Intro() {
  return (
    <section id="about">
      <div className={styles.intro}>
        <Badge id="badge-intro" className={styles.badge} />
        <Image
          className={`pp ${styles.portrait}`}
          src={portrait}
          alt="Ahmed Sharif sitting, smiling"
          sizes="(max-width: 820px) 70vw, 34vw"
          priority
        />
        <div className={styles.text}>
          <p className={`pp ${styles.hello}`}>{intro.hello}</p>
          <h2 className={`pp ${styles.lead}`}>
            {intro.lead} <span className="mark">{intro.highlight}</span>
          </h2>
          <p className={`pp ${styles.body}`}>{intro.text}</p>
          <ul className={`pp ${styles.tags}`}>
            {intro.tags.map((tag) => (
              <li key={tag} className={styles.tag}>
                {tag}
              </li>
            ))}
          </ul>
          <a className={`pp pill ${styles.cv}`} href={cv} download>
            Download CV&nbsp;<span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
