import styles from "./footer.module.css";

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <small className={styles.copyright}>
        &copy; {new Date().getFullYear()} Dan Foad
      </small>
      <div className={styles.links}>
        <a
          href="https://github.com/foad"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          <img src="/gh-logo.svg" alt="GitHub" height={20} width={20} />
        </a>
        <a
          href="https://linkedin.com/in/danfoad"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          <img src="/ln-logo.png" alt="LinkedIn" height={19} width={19} />
        </a>
      </div>
    </footer>
  );
};
