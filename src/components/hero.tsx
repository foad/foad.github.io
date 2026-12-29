import styles from "./hero.module.css";

export const Hero = () => {
  return (
    <div className={styles.hero_content}>
      <div className={styles.hero_splash}>
        <div className={styles.splash_image}>
          <picture>
            <source srcSet="/profile.webp" type="image/webp" />
            <img
              src="/profile.png"
              alt="Dan Foad Headshot"
              width={640}
              height={960}
            />
          </picture>
        </div>
      </div>
      <div className={styles.hero_text} id="hero">
        <h1 className={styles.title}>Dan Foad</h1>
        <p className={styles.subtitle}>
          <strong>Lead Developer</strong> at{" "}
          <strong>Cambridge University Press & Assessment</strong>
        </p>
        <p className={styles.subtitle}>
          <strong>MSc Student</strong> at the{" "}
          <strong>University of Bath</strong>, studying{" "}
          <strong>Artificial Intelligence</strong>
        </p>
        <p className={styles.subtitle}>
          (Very) Amateur <strong>Photographer</strong>
        </p>
      </div>
    </div>
  );
};
