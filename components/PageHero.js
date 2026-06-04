import styles from './PageHero.module.css';

export default function PageHero({ title, subtitle, bgImage, eyebrow, children }) {
  const heroStyle = bgImage ? { backgroundImage: `url(${bgImage})` } : {};

  return (
    <section
      className={`${styles.hero} ${bgImage ? styles.withImage : styles.solid}`}
      style={heroStyle}
    >
      {bgImage && <div className={styles.overlay} />}
      <div className={`container ${styles.container}`}>
        {eyebrow && <p className={`eyebrow ${styles.eyebrow}`}>{eyebrow}</p>}
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        {children && <div className={styles.actions}>{children}</div>}
      </div>
    </section>
  );
}
