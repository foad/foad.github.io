import { Download } from "lucide-react";
import { Link } from "react-router-dom";
import { Nav } from "../components/nav";
import { Footer } from "../components/footer/footer";
import { Timeline } from "../components/timeline";
import app from "../app.module.css";
import styles from "./about.module.css";

export const About = () => {
  return (
    <div className={app.page}>
      <header>
        <Nav />
      </header>
      <main className={app.main}>
        <section className={styles.intro} aria-labelledby="about-heading">
          <h1 id="about-heading" className={styles.heading}>
            About
          </h1>
          <div className={styles.columns}>
            <div className={styles.text}>
              <div className={styles.bio}>
                <p>
                  I am a Lead Software Engineer at Cambridge University Press
                  &amp; Assessment, focusing on the safe use of modern AI
                  technology in the educational sector. I work in the Ideation
                  team, exploring innovative applications of AI while ensuring
                  ethical and responsible design. Before that I spent roughly
                  six years at Sky, building cross-platform streaming
                  applications for millions of concurrent users.
                </p>
                <p>
                  I have just submitted an MSc in Artificial Intelligence at the
                  University of Bath, with a{" "}
                  <Link to="/projects" className={styles.inline_link}>
                    dissertation
                  </Link>{" "}
                  measuring how the formatting of metadata affects cross-encoder
                  reranking models, and exploring how to mitigate those effects.
                </p>
                <p>
                  Outside work I enjoy photography, you can see my portfolio{" "}
                  <Link to="/photography" className={styles.inline_link}>
                    here
                  </Link>
                  .
                </p>
              </div>
              <a href="/dan-foad-cv.pdf" download className={styles.cv}>
                Download CV
                <Download size={16} aria-hidden="true" />
              </a>
            </div>
            <img
              src="/presenting.webp"
              alt="Me speaking at a conference"
              width={800}
              height={1000}
              className={styles.photo}
            />
          </div>
        </section>

        <section aria-labelledby="journey-heading">
          <Timeline />
        </section>
      </main>
      <Footer />
    </div>
  );
};
