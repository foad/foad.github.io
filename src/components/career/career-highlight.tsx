import { Link } from "react-router-dom";
import { ArrowRight, Download } from "lucide-react";
import styles from "./career-highlight.module.css";

const timeline = [
  {
    range: "2024 – Present",
    role: "Lead Software Engineer",
    org: "Cambridge University Press & Assessment",
  },
  {
    range: "2024 – Present",
    role: "MSc Artificial Intelligence",
    org: "University of Bath",
  },
  {
    range: "2018 – 2024",
    role: "Senior Software Engineer, Engineering Manager",
    org: "Sky UK",
  },
  {
    range: "2015 – 2018",
    role: "BEng Computer Systems Engineering",
    org: "University of Birmingham",
  },
];

export const CareerHighlight = () => {
  return (
    <section className={styles.career} aria-labelledby="career-heading">
      <h2 id="career-heading" className={styles.title}>
        Career
        <Link to="/about" className={styles.cta}>
          Full history
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </h2>

      <div className={styles.content}>
        <ol className={styles.timeline}>
          {timeline.map((item) => (
            <li key={item.role} className={styles.row}>
              <span className={styles.range}>{item.range}</span>
              <span className={styles.role}>{item.role}</span>
              <span className={styles.org}>{item.org}</span>
            </li>
          ))}
        </ol>
        <a href="/dan-foad-cv.pdf" download className={styles.cv}>
          Download CV
          <Download size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
};
