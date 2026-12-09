import Link from "next/link";
import { projects, WORK_SLOTS, type Project } from "@/data/projects";
import { SectionHeading } from "./section_heading";
import styles from "./work_section.module.css";

function slotNumber(index: number) {
  return String(index + 1).padStart(2, "0");
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const content = (
    <>
      <span className={`${styles.label} m`}>
        {slotNumber(index)} · {project.label}
      </span>
      <h3 className={`${styles.title} d`}>{project.title}</h3>
      <p className={styles.summary}>{project.summary}</p>
      <ul className={styles.tags}>
        {project.tags.map((tag) => (
          <li key={tag} className="tag ms">
            {tag}
          </li>
        ))}
      </ul>
    </>
  );
  return project.hasCaseStudy ? (
    <Link className={styles.card} href={`/work/${project.slug}`}>
      {content}
    </Link>
  ) : (
    <article className={styles.card}>{content}</article>
  );
}

function ComingSoonCard({ index }: { index: number }) {
  return (
    <article className={`${styles.card} ${styles.soon}`}>
      <span className={`${styles.label} m`}>{slotNumber(index)} · Next</span>
      <div className={styles.bars} aria-hidden="true">
        <i />
        <i />
      </div>
      <p className="sr-only">A project to be announced.</p>
      <ul className={styles.tags}>
        <li className="tag ms">Coming soon</li>
      </ul>
    </article>
  );
}

/** Work: always WORK_SLOTS cards, the projects first, then Coming soon cards for the free slots. */
export function WorkSection() {
  const freeSlots = Math.max(WORK_SLOTS - projects.length, 0);
  return (
    <section id="work" className={`${styles.section} torn-top rule-full`}>
      <SectionHeading title="Work" aside="2024 – 2027" />
      <div className={`${styles.cards} g12`}>
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
        {Array.from({ length: freeSlots }, (_, offset) => (
          <ComingSoonCard key={offset} index={projects.length + offset} />
        ))}
      </div>
    </section>
  );
}
