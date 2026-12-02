import Image from "next/image";
import { work } from "../../content_option";
import styles from "./work.module.css";

export function Work() {
  return (
    <section id="work" className={styles.section}>
      <h2 className={`pp title ${styles.heading}`}>
        Things I <span className="accent">built</span>
      </h2>
      <ul className={styles.grid}>
        {work.map(({ name, span, stack, img, link }) => (
          <li key={name} className={styles.item} style={{ "--span": span }}>
            <a
              className={`tile pp ${styles.card}`}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className={styles.media}>
                <Image
                  src={img}
                  alt={`${name} screenshot`}
                  sizes={`(max-width: 820px) 92vw, (max-width: 1280px) ${Math.round((span / 6) * 92)}vw, ${Math.round((span / 6) * 1180)}px`}
                />
              </div>
              <div className={styles.caption}>
                <span className={`display ${styles.name}`}>{name}</span>
                <span className={styles.stack}>{stack}</span>
                <span className="visually-hidden">(opens in a new tab)</span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
