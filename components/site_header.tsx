import Link from "next/link";
import { NavLinks } from "./nav_links";
import { ThemeToggle } from "./theme_toggle";
import styles from "./site_header.module.css";

/** The bar on top of every page: the star (home), the menu and the theme switch. */
export function SiteHeader() {
  return (
    <header className={`${styles.header} torn-bottom rule-full`}>
      <Link className={`${styles.brand} d`} href="/" aria-label="Alan Gonçalves, home">
        <span className="star" />
      </Link>
      <nav className={`${styles.nav} m`} aria-label="Main">
        <NavLinks />
        <ThemeToggle className={styles.toggle} />
      </nav>
    </header>
  );
}
