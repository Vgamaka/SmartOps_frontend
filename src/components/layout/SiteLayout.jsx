import { Outlet, useLocation } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import styles from "./SiteLayout.module.css";

export function SiteLayout() {
  const location = useLocation();

  return (
    <div className={styles.shell}>
      <div className={styles.backdrop} aria-hidden="true" />
      <Navbar />
      <main key={location.pathname} className={styles.main}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
