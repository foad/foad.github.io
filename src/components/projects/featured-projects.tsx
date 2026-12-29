import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { featuredProjects } from "../../data/projects";
import { ProjectCard } from "./project-card";
import styles from "./featured-projects.module.css";

export const FeaturedProjects = () => {
  const projects = featuredProjects();
  if (!projects.length) return null;

  return (
    <section className={styles.featured} aria-labelledby="work-heading">
      <h2 id="work-heading" className={styles.title}>
        Selected Work
        <Link to="/projects" className={styles.cta}>
          All projects
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </h2>

      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
};
