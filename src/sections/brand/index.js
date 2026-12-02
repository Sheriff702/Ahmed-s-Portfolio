import { Logo } from "./Logo";
import { PrintMockup } from "./PrintMockup";
import { SocialMockup } from "./SocialMockup";
import styles from "./brand.module.css";

const facts = [
  ["ROLE", "Logo, identity, website"],
  ["DELIVERABLES", "Mark · wordmark · icon · light & dark"],
  ["PALETTE", "Monochrome — black & white"],
];

export function Brand() {
  return (
    <section id="brand" className={styles.brand}>
      <div className={styles.head}>
        <div>
          <span className={`pp ${styles.label} ${styles.tag}`}>CASE — BRAND IDENTITY</span>
          <h2 className="pp title">
            Creatune<span className="accent">.</span>
          </h2>
        </div>
        <p className={`pp ${styles.lead}`}>
          My own studio — the company behind client sites like Wilfix. I designed the identity: a
          dimensional C, a clean wordmark and one line, <b>Create dreams</b>.
        </p>
      </div>

      <dl className={`pp ${styles.facts}`}>
        {facts.map(([term, value]) => (
          <div key={term}>
            <dt className={`accent ${styles.label}`}>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <div className={`sc ${styles.primary}`}>
        <div className={`${styles.row} ${styles.label}`}>
          <span>01 — PRIMARY LOGO</span>
          <span className={styles.soft}>ON DARK</span>
        </div>
        <div className={styles.stage}>
          <Logo
            name="dark"
            alt="Creatune logo, white on black"
            sizes="(max-width: 820px) 62vw, 520px"
            className={styles.primaryLogo}
          />
        </div>
        <div className={`${styles.row} ${styles.caption} ${styles.soft}`}>
          <span>Wordmark + tagline lock-up</span>
          <span>“Create dreams”</span>
        </div>
      </div>

      <div className={styles.cards}>
        <div className={`pp ${styles.card} ${styles.blue}`}>
          <span className={styles.label}>02 — THE MARK</span>
          <div className={styles.stage}>
            <Logo
              name="outline"
              alt="Creatune C mark, outline version"
              className={`sc ${styles.mark}`}
            />
          </div>
          <span className={styles.caption}>Dimensional C, outline variant</span>
        </div>

        <div className={`pp ${styles.card} ${styles.white}`}>
          <span className={styles.label}>03 — ON LIGHT</span>
          <div className={styles.stage}>
            <Logo
              name="light"
              alt="Creatune logo, black on white"
              sizes="(max-width: 820px) 80vw, 350px"
              className={styles.lightLogo}
            />
          </div>
          <span className={`${styles.caption} ${styles.muted}`}>Documents, quotes, the web</span>
        </div>

        <div className={`pp ${styles.card} ${styles.sand}`}>
          <span className={styles.label}>04 — APP ICON</span>
          <div className={`${styles.stage} ${styles.icons}`}>
            <div className={`sc ${styles.icon} ${styles.iconL}`}>
              <Logo name="icon" alt="Creatune app icon" sizes="78px" />
            </div>
            <div className={`${styles.icon} ${styles.iconM}`}>
              <Logo name="icon" sizes="42px" />
            </div>
            <div className={`${styles.icon} ${styles.iconS}`}>
              <Logo name="icon" sizes="22px" />
            </div>
          </div>
          <span className={`${styles.caption} ${styles.muted}`}>Scales from 1024 px to favicon</span>
        </div>
      </div>

      <div className={`pp ${styles.mockups}`}>
        <PrintMockup />
        <SocialMockup />
      </div>
    </section>
  );
}
