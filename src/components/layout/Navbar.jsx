import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { ThemeToggle } from "../theme/ThemeToggle";
import { navItems } from "../../data/site";
import styles from "./Navbar.module.css";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Primary">
        <NavLink to="/" className={styles.brand} onClick={() => setIsOpen(false)}>
          <span className={styles.brandMark}>SO</span>
          <span>
            <strong>SmartOps</strong>
            <small>Research Portfolio</small>
          </span>
        </NavLink>

        <button
          type="button"
          className={styles.menuButton}
          onClick={() => setIsOpen((current) => !current)}
          aria-expanded={isOpen}
          aria-controls="site-navigation"
          aria-label="Toggle navigation menu"
        >
          <span />
          <span />
          <span />
        </button>

        <div id="site-navigation" className={`${styles.links} ${isOpen ? styles.linksOpen : ""}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) => (isActive ? styles.activeLink : styles.link)}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
