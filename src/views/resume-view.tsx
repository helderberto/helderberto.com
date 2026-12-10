import { PageFrame, PageTransition } from '@/components';
import { detailedExperience, earlierExperience, PrintButton, resume } from '@/features/resume';
import styles from './resume-view.module.css';

export function ResumeView() {
  return (
    <PageTransition>
      <PageFrame className={styles.frame}>
        <div className="rs-root">
          <article className={`rs-sheet ${styles.sheet}`} lang="en">
            <div className={styles.main}>
              <header className={`${styles.masthead} ${styles.first}`}>
                <div className={styles.titleRow}>
                  <h1 className={styles.name}>{resume.name}</h1>
                  <PrintButton />
                </div>
                <p className={styles.headline}>{resume.headline}</p>
                <address className={styles.contact}>
                  <span>{resume.location}</span>
                  <span className="rs-print-only"> · {resume.phone}</span>
                  <span>
                    {' · '}
                    <a href={`mailto:${resume.email}`}>{resume.email}</a>
                  </span>
                  {resume.links.map((link) => (
                    <span key={link.href}>
                      {' · '}
                      <a href={link.href}>{link.label}</a>
                    </span>
                  ))}
                </address>
              </header>

              <section className={`${styles.section} ${styles.second}`}>
                <h2 className={styles.sectionTitle}>Summary</h2>
                <p className={styles.summary}>{resume.summary}</p>
              </section>

              <section className={`${styles.section} ${styles.fourth}`}>
                <h2 className={styles.sectionTitle}>Experience</h2>
                {detailedExperience.map((job) => (
                  <article
                    key={`${job.company}-${job.period}`}
                    className={`${styles.job} rs-avoid-break`}
                  >
                    {job.positions.length > 0 ? (
                      job.positions.map((position) => (
                        <div key={position.level} className={styles.positionBlock}>
                          <h3 className={styles.jobTitle}>{position.level}</h3>
                          <p className={styles.jobMeta}>
                            {job.company} · {job.location} · {position.period}
                          </p>
                          <ul className={styles.bullets}>
                            {position.bullets.map((bullet) => (
                              <li key={bullet}>{bullet}</li>
                            ))}
                          </ul>
                        </div>
                      ))
                    ) : (
                      <>
                        <h3 className={styles.jobTitle}>{job.role}</h3>
                        <p className={styles.jobMeta}>
                          {job.company} · {job.location} · {job.period}
                        </p>
                        <ul className={styles.bullets}>
                          {job.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      </>
                    )}

                    {job.tech.length > 0 && <p className={styles.tech}>{job.tech.join(' · ')}</p>}
                  </article>
                ))}

                <div className={styles.earlier}>
                  {earlierExperience.map((job) => (
                    <p key={`${job.company}-${job.period}`}>
                      <strong>{job.role}</strong>, {job.company} · {job.location} · {job.period}
                    </p>
                  ))}
                </div>
              </section>
            </div>

            <div className={styles.aside}>
              <section className={`${styles.section} ${styles.third}`}>
                <h2 className={styles.sectionTitle}>Skills</h2>
                {resume.skills.map((skill) => (
                  <p key={skill.group} className={styles.skillRow}>
                    <strong>{skill.group}</strong>
                    <span>{skill.items.join(', ')}</span>
                  </p>
                ))}
              </section>

              <div className={`${styles.trio} ${styles.fifth}`}>
                <section className={styles.section}>
                  <h2 className={styles.sectionTitle}>Education</h2>
                  {resume.education.map((item) => (
                    <p key={item.school} className={styles.inlineRow}>
                      {item.program}, {item.school}, {item.location} ({item.period})
                    </p>
                  ))}
                </section>

                <section className={styles.section}>
                  <h2 className={styles.sectionTitle}>Certifications</h2>
                  {resume.certifications.map((certification) => (
                    <p key={certification.href} className={styles.inlineRow}>
                      <a href={certification.href}>{certification.name}</a> — {certification.issuer}
                      , {certification.issued}
                    </p>
                  ))}
                </section>

                <section className={styles.section}>
                  <h2 className={styles.sectionTitle}>Languages</h2>
                  <p className={styles.inlineRow}>
                    {resume.languages
                      .map((language) => `${language.name} (${language.level})`)
                      .join(' · ')}
                  </p>
                </section>
              </div>
            </div>
          </article>
        </div>
      </PageFrame>
    </PageTransition>
  );
}
