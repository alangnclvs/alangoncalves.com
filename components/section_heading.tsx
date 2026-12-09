import styles from "./section_heading.module.css";

/** A section title with the /// mark, and an optional small label on the right. */
export function SectionHeading({ title, aside }: { title: string; aside?: string }) {
  return (
    <div className={styles.heading}>
      <h2 className={`${styles.title} d`}>{"///"} {title}</h2>
      {aside ? <span className={`${styles.aside} m`}>{aside}</span> : null}
    </div>
  );
}
