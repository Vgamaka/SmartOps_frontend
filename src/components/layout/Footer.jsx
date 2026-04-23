import { Link } from "react-router-dom";
import { footerQuickLinks, footerResourceLinks } from "../../data/site";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandBlock}>
          <span className={styles.kicker}>SmartOps</span>
          <p className={styles.title}>Research portfolio for resilient, AI-governed cloud ERP operations.</p>
          <p className={styles.copy}>
            Final-year research portfolio for an AI-driven autonomous framework for resilient cloud-based ERP systems on Kubernetes.
          </p>
        </div>
        <div className={styles.navBlock}>
          <p className={styles.groupTitle}>Quick Links</p>
          <div className={styles.linkGroup}>
            {footerQuickLinks.map((item) => (
              <Link key={item.label} to={item.to} className={styles.link}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div className={styles.navBlock}>
          <p className={styles.groupTitle}>Resources</p>
          <div className={styles.linkGroup}>
            {footerResourceLinks.map((item) => (
              <a key={item.label} href={item.href} className={styles.link} target="_blank" rel="noreferrer">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
