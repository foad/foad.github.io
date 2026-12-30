import { ArrowUpRight } from "lucide-react";
import { Nav } from "../components/nav";
import { Footer } from "../components/footer/footer";
import { allProjects } from "../data/projects";
import app from "../app.module.css";
import styles from "./projects.module.css";

export const Projects = () => {
  const projects = allProjects();

  return (
    <div className={app.page}>
      <header>
        <Nav />
      </header>
      <main className={app.main}>
        <div className={styles.intro}>
          <h1 className={styles.heading}>Projects</h1>
        </div>

        <div className={styles.list}>
          {projects.map((project) => (
            <section
              key={project.id}
              id={project.id}
              className={[
                styles.project,
                project.image ? styles.with_image : "",
              ].join(" ")}
              aria-labelledby={`${project.id}-title`}
            >
              {project.image && (
                <div
                  className={
                    project.darkImage ? styles.media_dark : styles.media
                  }
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt ?? ""}
                    loading="lazy"
                  />
                </div>
              )}

              <div className={styles.body}>
                <div className={styles.head}>
                  <h2 id={`${project.id}-title`} className={styles.title}>
                    {project.title}
                  </h2>
                  <p className={styles.subtitle}>{project.subtitle}</p>
                </div>

                <p className={styles.blurb}>{project.blurb}</p>

                {project.links.length > 0 && (
                  <div className={styles.links}>
                    {project.links.map((link) =>
                      link.pending ? (
                        <span
                          key={link.label}
                          className={styles.pending}
                          aria-disabled="true"
                        >
                          {link.label}
                          <ArrowUpRight size={16} aria-hidden="true" />
                          {link.note && (
                            <span className={styles.note}>({link.note})</span>
                          )}
                        </span>
                      ) : (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.link}
                        >
                          {link.label}
                          <ArrowUpRight size={16} aria-hidden="true" />
                        </a>
                      ),
                    )}
                  </div>
                )}
              </div>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};
