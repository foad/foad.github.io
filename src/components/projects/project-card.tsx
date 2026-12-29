import { ArrowUpRight } from "lucide-react";
import type { Project } from "../../data/projects";
import styles from "./project-card.module.css";

type Props = {
  project: Project;
};

export const ProjectCard = ({ project }: Props) => {
  return (
    <article className={styles.card}>
      <div className={styles.head}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.subtitle}>{project.subtitle}</p>
      </div>

      <p className={styles.blurb}>{project.blurb}</p>

      <div className={styles.links}>
        {project.links.map((link) =>
          link.pending ? (
            <span
              key={link.label}
              className={styles.pending}
              aria-disabled="true"
            >
              {link.label}
              <ArrowUpRight size={15} aria-hidden="true" />
              {link.note && <span className={styles.note}>({link.note})</span>}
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
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ),
        )}
      </div>
    </article>
  );
};
