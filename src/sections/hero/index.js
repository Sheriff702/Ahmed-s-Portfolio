import Image from "next/image";
// VERSION A also needs heroRows
import { heroPortrait, heroWords } from "../../content_option";
import { Badge } from "../../components/badge";
import styles from "./hero.module.css";

/* VERSION A (rolling rows): uncomment together with the block below.
// How far into the loop each row starts, so the rows are staggered.
const OFFSET = ["-9s", "-3s", "-7s", "-5s"];
// Enough copies to cover very wide screens while one copy scrolls past.
const COPIES = [0, 1, 2, 3];
*/

// VERSION B: where each word lands first. 0 = far left, 1 = far right.
// After that all words gather on the left and the portrait appears.
const POSITION = [0.93, 0.02, 0.8, 0.002];

export function Hero() {
  return (
    <section className={styles.hero}>
      <h1 className="visually-hidden">
        Ahmed Sharif: developer, designer, SoMe creator and founder
      </h1>
      <div aria-hidden="true">
        {/* VERSION A (rolling rows)
        {heroRows.map(([solid, outline], i) => (
          <div
            key={solid}
            className={`${styles.row} ${i % 2 ? "sr" : "sl"} ${i === 1 ? "accent" : ""}`}
          >
            <div
              className={`loop ${i % 2 ? "loop--right" : ""}`}
              style={{ animationDelay: OFFSET[i] }}
            >
              {COPIES.map((copy) => (
                <div key={copy} className={`lt ${styles.copy}`}>
                  <span style={{ animationDelay: `${i * 0.15}s` }}>{solid}</span>
                  <span
                    className={styles.outline}
                    style={{ animationDelay: `${i * 0.15 + 0.1}s` }}
                  >
                    {outline}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
        */}

        {/* VERSION B */}
        {heroWords.map(({ word, prefix, indent = "0.4em" }, i) => (
          <div
            key={word}
            className={`hoist gather ${styles.still} ${i === 0 ? "accent" : ""}${i === 2 ? "mark" : ""}`}
            style={{ "--pos": POSITION[i], "--indent": indent }}
          >
            <span
              className={styles.word}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              {prefix && <span className={styles.prefix}>{prefix}</span>}
              {word}
            </span>
          </div>
        ))}
      </div>
      <div className={`reveal ${styles.figure}`}>
        <Image
          src={heroPortrait}
          alt="Ahmed Sharif smiling, in a black shirt and red braces, in an office lounge"
          sizes="(max-width: 700px) 100vw, 65vw"
          priority
        />
      </div>
      <Badge id="badge-hero" className={`badge-in ${styles.badge}`} />
    </section>
  );
}
