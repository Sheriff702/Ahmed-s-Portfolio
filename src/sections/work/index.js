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
        {work.map(
          ({ name, span, stack, img, link, github, focus, fit, height }) => (
            <li
              key={name}
              className={styles.item}
              style={{ "--span": span, "--fit": fit, "--height": height }}
            >
              <article className={`tile pp ${styles.card}`}>
                <div className={styles.media}>
                  <Image
                    src={img}
                    alt={`${name} screenshot`}
                    style={focus && { objectPosition: focus }}
                    sizes={`(max-width: 820px) 92vw, (max-width: 1600px) ${Math.round((span / 6) * 98)}vw, ${Math.round((span / 6) * 1580)}px`}
                  />
                </div>
                <div className={styles.caption}>
                  {/* Stretched over the whole card */}
                  <a
                    className={`display ${styles.name}`}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {name}
                    <span className="visually-hidden">
                      {" "}
                      (opens in a new tab)
                    </span>
                  </a>
                  <span className={styles.tags}>
                    {github && (
                      <a
                        className={`${styles.stack} ${styles.github}`}
                        href={github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub
                        <span className="visually-hidden">
                          {" "}
                          code for {name} (opens in a new tab)
                        </span>
                      </a>
                    )}
                    <span className={styles.stack}>{stack}</span>
                  </span>
                </div>
              </article>
            </li>
          ),
        )}
      </ul>
    </section>
  );
}
