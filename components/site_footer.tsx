import styles from "./site_footer.module.css";

/** The last line of every page. */
export function SiteFooter() {
  return (
    <footer className={`${styles.footer} ms torn-top flip rule-full`}>
      <span>
        <span className="star" aria-hidden="true" />© 2026 Alan Gonçalves
      </span>
      <a href="#">Back to top ↑</a>
    </footer>
  );
}
