import Image from "next/image";
import { cv, portrait } from "../../content_option";
import { Badge } from "./Badge";
import styles from "./intro.module.css";

export function Intro() {
  return (
    <section id="about" className={styles.intro}>
      <Badge />
      <Image
        className={`pp ${styles.portrait}`}
        src={portrait}
        alt="Ahmed Sharif sitting, smiling"
        sizes="(max-width: 820px) 70vw, 34vw"
        priority
      />
      <div className={styles.text}>
        <p className={`pp ${styles.lead}`}>
          Hi, I&apos;m Ahmed. I build apps, design brands and make the content that launches them.{" "}
          <span className="accent">Founder &amp; CTO at SaveMeal</span>, entrepreneur, ex-DJ and Hyper Island graduate.
        </p>
        <a className={`pp pill ${styles.cv}`} href={cv} download>
          Download CV&nbsp;<span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
