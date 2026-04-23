import { useTheme } from "./ThemeProvider";
import styles from "./ThemeToggle.module.css";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const nextTheme = theme === "light" ? "dark" : "light";

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggleTheme}
      aria-label={`Switch to ${nextTheme} mode`}
      aria-pressed={theme === "dark"}
      data-theme={theme}
    >
      <span className={styles.track}>
        <span className={styles.option}>Light</span>
        <span className={styles.option}>Dark</span>
        <span className={styles.thumb} />
      </span>
    </button>
  );
}
