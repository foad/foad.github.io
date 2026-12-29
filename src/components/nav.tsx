import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu } from "lucide-react";
import { ShortLogo } from "./logo";
import styles from "./nav.module.css";

export const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className={styles.nav_spacer} />
      <nav className={styles.nav} aria-label="Primary">
        <Link to="/" className={styles.nav_logo} aria-label="Home">
          <ShortLogo height={50} />
          <div className={styles.nav_name}>
            <span>Dan</span>
            <span>Foad</span>
          </div>
        </Link>
        <ul className={styles.nav_links}>
          <li>
            <Link to="/projects">Projects</Link>
          </li>
          <li>
            <Link to="/photography">Photography</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <a href="https://linkedin.com/in/danfoad">Contact</a>
          </li>
        </ul>
        <div className={styles.nav_socials}>
          <a
            href="https://github.com/foad"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.github}
          >
            <img src="/gh-logo.svg" alt="GitHub" height={20} width={20} />
          </a>
          <a
            href="https://linkedin.com/in/danfoad"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.linkedin}
          >
            <img src="/ln-logo.png" alt="LinkedIn" height={19} width={19} />
          </a>
        </div>
        <button
          type="button"
          className={styles.hamburger}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          <Menu aria-hidden="true" />
        </button>
        {isOpen && (
          <ul className={styles.mobile_menu} id="mobile-menu">
            <li>
              <Link to="/projects" onClick={() => setIsOpen(false)}>
                Projects
              </Link>
            </li>
            <li>
              <Link to="/photography" onClick={() => setIsOpen(false)}>
                Photography
              </Link>
            </li>
            <li>
              <Link to="/about" onClick={() => setIsOpen(false)}>
                About
              </Link>
            </li>
            <li>
              <a
                href="https://linkedin.com/in/danfoad"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </a>
            </li>
            <li className={styles.mobile_spacer} />
            <li className={styles.mobile_socials}>
              <a
                href="https://github.com/foad"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.github}
                onClick={() => setIsOpen(false)}
              >
                <img src="/gh-logo.svg" alt="GitHub" height={20} width={20} />
              </a>
              <a
                href="https://linkedin.com/in/danfoad"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.linkedin}
                onClick={() => setIsOpen(false)}
              >
                <img src="/ln-logo.png" alt="LinkedIn" height={19} width={19} />
              </a>
            </li>
          </ul>
        )}
      </nav>
    </>
  );
};
