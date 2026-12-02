import { info } from "../../content_option";
import styles from "./infolist.module.css";

export function InfoList() {
  return (
    <ul className={styles.list}>
      {info.map((item) => (
        <li key={item}>{item}</li>
      ))}
      <li className={styles.scroll}>
        <span className="pulse">
          Scroll <span aria-hidden="true">↓</span>
        </span>
      </li>
    </ul>
  );
}
