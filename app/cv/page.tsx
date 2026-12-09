import type { Metadata } from "next";
import { certifications } from "@/data/certifications";
import { CV_PDF, education, experience, languages, profile, skills } from "@/data/cv";
import styles from "./cv_page.module.css";

export const metadata: Metadata = {
  title: "CV · Alan Gonçalves",
  description: "CV of Alan Gonçalves, AI Engineer: experience, skills, education and certifications.",
};

function Block({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`${styles.block} g12 torn-top rule-full`}>
      <h2 className={`${styles.blockTitle} d`}>{title}</h2>
      <div className={className ? `${styles.body} ${className}` : styles.body}>{children}</div>
    </section>
  );
}

export default function CvPage() {
  return (
    <main>
      <div className={`${styles.head} g12`}>
        <p className={`${styles.kicker} m`}>
          <span>
            {"///"} <b>CV</b> · AI Engineer
          </span>
          <span>Curitiba, Brazil · UTC−3</span>
        </p>
        <h1 className={`${styles.title} d ol`}>CV</h1>
        <div className={styles.side}>
          <p>The same CV as below, as a one-page PDF.</p>
          <a className={`${styles.download} m`} href={CV_PDF} download>
            Download PDF <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      <Block title="Profile" className={styles.profile}>
        {profile.map((paragraph) => (
          <p key={paragraph} className={styles.paragraph}>
            {paragraph}
          </p>
        ))}
      </Block>

      <Block title="Skills">
        <ul className={styles.tags}>
          {skills.map((skill) => (
            <li key={skill} className="tag ms">
              {skill}
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Experience">
        {experience.map((job) => (
          <article key={job.role + job.company} className={styles.entry}>
            <h3 className={`${styles.entryTitle} d`}>{job.role}</h3>
            <span className={`${styles.meta} m`}>
              {job.company} · {job.period} · {job.location}
            </span>
            <p className={styles.intro}>{job.intro}</p>
            <ul className={styles.highlights}>
              {job.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </article>
        ))}
      </Block>

      <Block title="Education">
        {education.map((course) => (
          <article key={course.title} className={styles.entry}>
            <h3 className={`${styles.entryTitle} d`}>{course.title}</h3>
            <span className={`${styles.meta} m`}>
              {course.school} · {course.period}
            </span>
          </article>
        ))}
      </Block>

      <Block title="Licenses & certifications">
        <ul className={styles.certs}>
          {certifications.map((certification) => (
            <li key={certification.name}>
              <span>{certification.name}</span>
              {certification.code ? <span className={`${styles.code} m`}>{certification.code}</span> : null}
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Languages">
        <p className={styles.languages}>
          {languages.map((entry) => (
            <span key={entry.language}>
              <b>{entry.language}</b> · {entry.level}
            </span>
          ))}
        </p>
      </Block>
    </main>
  );
}
