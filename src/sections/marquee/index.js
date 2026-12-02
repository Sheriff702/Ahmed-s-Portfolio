import { Fragment } from "react";
import { marquee } from "../../content_option";
import styles from "./marquee.module.css";

export function Marquee() {
  return (
    <div className={styles.band}>
      <p className="visually-hidden">Tools and channels: {marquee.join(", ")}</p>
      <div className={`mq ${styles.track}`} aria-hidden="true">
        {/* Two identical halves, so the loop at -50% is seamless */}
        {[0, 1].map((half) => (
          <div key={half} className={styles.half}>
            {[...marquee, ...marquee, ...marquee].map((word, i) => (
              <Fragment key={i}>
                <span>{word}</span>
                <span className="accent">*</span>
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
