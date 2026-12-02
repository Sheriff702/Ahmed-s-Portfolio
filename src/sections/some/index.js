import Image from "next/image";
import { caps, posts } from "../../content_option";
import styles from "./some.module.css";

export function Some() {
  return (
    <section id="some" className={`on-blue ${styles.section}`}>
      <div className={styles.inner}>
        <div className={styles.text}>
          <h2 className={`pp ${styles.heading}`}>
            Design
            <br />
            &amp; SoMe
          </h2>
          <p className={`pp ${styles.lead}`}>
            Brand identities, app UI and scroll-stopping social content for Instagram, TikTok and
            LinkedIn — designed in Figma and Photoshop, shipped on schedule.
          </p>
          <ul className={`pp ${styles.caps}`}>
            {caps.map((cap) => (
              <li key={cap} className={styles.cap}>
                {cap}
              </li>
            ))}
          </ul>
        </div>
        <ul className={`fan ${styles.fan}`}>
          {posts.map(({ tag, t, bg, fg, r, x, image }) => (
            <li
              key={t}
              className={`fc ${styles.card}`}
              style={{ "--bg": bg, "--fg": fg, "--r": r, "--x": x }}
            >
              {image ? (
                <Image
                  className={styles.image}
                  src={image}
                  alt={`${tag}: ${t}`}
                  fill
                  sizes="300px"
                />
              ) : (
                <>
                  <span className={styles.tag}>{tag}</span>
                  <span className={`display ${styles.title}`}>{t}</span>
                  <span className={styles.placeholder}>[ADD YOUR POST IMAGE]</span>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
