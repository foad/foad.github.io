import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu } from "lucide-react";
import { Logo } from "./logo";
import styles from "./compact-nav.module.css";

const PAGES = [
  { to: "/projects", label: "Projects" },
  { to: "/photography", label: "Photography" },
  { to: "/about", label: "About" },
];

export const CompactNav = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className={styles.nav} aria-label="Primary">
      <Link to="/" className={styles.brand} aria-label="Home">
        <Logo height={26} />
      </Link>
      <button
        type="button"
        className={styles.hamburger}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={isOpen}
        aria-controls="compact-menu"
      >
        <Menu aria-hidden="true" />
      </button>
      <ul
        className={[styles.links, isOpen ? styles.open : ""].join(" ")}
        id="compact-menu"
      >
        {PAGES.map((page) => (
          <li key={page.to}>
            <NavLink
              to={page.to}
              className={({ isActive }) =>
                [styles.link, isActive ? styles.active : ""].join(" ")
              }
              onClick={() => setIsOpen(false)}
            >
              {page.label}
            </NavLink>
          </li>
        ))}
        <li>
          <a href="https://linkedin.com/in/danfoad" className={styles.link}>
            Contact
          </a>
        </li>
        <li className={styles.socials}>
          <a
            href="https://github.com/foad"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            <img src="/gh-logo.svg" alt="GitHub" height={18} width={18} />
          </a>
          <a
            href="https://linkedin.com/in/danfoad"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            <img src="/ln-logo.png" alt="LinkedIn" height={17} width={17} />
          </a>
        </li>
      </ul>
    </nav>
  );
};
