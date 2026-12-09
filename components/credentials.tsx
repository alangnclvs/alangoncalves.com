import { awsCertifications } from "@/data/certifications";
import { credentials } from "@/data/credentials";
import styles from "./credentials.module.css";

/** Under the name: the AWS count with each certification as a tag, and the degree, postgrad and years beside it. */
export function Credentials() {
  return (
    <div className={`${styles.credentials} g12 torn-top flip`}>
      <div className={styles.aws}>
        <p className={styles.count}>
          <b className="d ol">{awsCertifications.length}×</b>
          <span className="d">
            AWS
            <br />
            Certified
          </span>
        </p>
        <ul className={styles.tags}>
          {awsCertifications.map((certification) => (
            <li key={certification.name} className="tag ms" title={certification.name}>
              {certification.shortName}
            </li>
          ))}
        </ul>
      </div>
      <ul className={styles.list}>
        {credentials.map((credential) => (
          <li key={credential.title} className={styles.item}>
            <span className={`${styles.title} d`}>{credential.title}</span>
            <span className={`${styles.detail} m`}>{credential.detail}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
