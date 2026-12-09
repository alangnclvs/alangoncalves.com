import styles from "./hero.module.css";

/** The top of the home: role and place on one small line, the stacked signature, and one sentence on what Alan builds. */
export function Hero() {
  return (
    <div className={styles.hero}>
      <p className={`${styles.kicker} m`}>
        <span>
          {"///"} <b>AI Engineer</b>
          <span className={styles.skills}>
            <span className={styles.dot}> · </span>LLMs · AI agents · RAG · Python
          </span>
        </span>
        <span>Curitiba, Brazil · UTC−3</span>
      </p>
      <div className={`${styles.grid} g12`}>
        <h1 className={`${styles.signature} d`}>
          <span className={styles.row}>
            Alan<span className="star" aria-hidden="true" />
          </span>
          <span className={`${styles.row} ol`}>Gonçalves</span>
        </h1>
        <p className={styles.lead}>
          I build LLM applications: agent workflows, RAG over internal knowledge, and the tracing that shows what every
          call <span className="ink-under">costs</span> and how long it takes.
        </p>
      </div>
    </div>
  );
}
