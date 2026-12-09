import { contactLinks, type ContactLink } from "@/data/contact_links";
import { CopyButton } from "./copy_button";
import styles from "./contact_section.module.css";

function RowAction({ link }: { link: ContactLink }) {
  const className = `${styles.action} m`;
  if (link.action.kind === "copy") return <CopyButton text={link.action.text} className={className} />;
  return (
    <span className={className} aria-hidden="true">
      {link.action.kind === "external" ? "↗" : "↓"}
    </span>
  );
}

/** Contact: GET IN TOUCH. on the left, one row per channel on the right. */
export function ContactSection() {
  return (
    <section id="contact" className={`${styles.section} g12 torn-top rule-full`}>
      <div className={styles.head}>
        <span className="m muted">{"///"} Contact</span>
        <h2 className={`${styles.title} d ol`}>
          Get in
          <br />
          touch.
        </h2>
      </div>
      <ul className={styles.rows}>
        {contactLinks.map((link, index) => {
          const isLast = index === contactLinks.length - 1;
          const external = link.action.kind === "external";
          return (
            <li key={link.label} className={`${styles.row} torn-top${isLast ? " torn-bottom" : ""}`}>
              <span className={`${styles.label} m`}>{link.label}</span>
              <a
                className={styles.value}
                href={link.href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                {...(link.action.kind === "download" ? { download: true } : {})}
              >
                {link.value}
              </a>
              <RowAction link={link} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
