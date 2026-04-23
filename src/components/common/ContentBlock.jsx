import styles from "./ContentBlock.module.css";

export function ContentBlock({ title, description, items = [] }) {
  return (
    <section className={styles.block}>
      <div className={styles.top}>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <div className={styles.list}>
        {items.map((item) => (
          <article key={item.title} className={styles.item}>
            <span className={styles.kicker}>{item.kicker}</span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
