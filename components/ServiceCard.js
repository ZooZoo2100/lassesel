import Link from 'next/link';
import styles from './ServiceCard.module.css';

export default function ServiceCard({ title, description, icon, link }) {
  const content = (
    <>
      <div className={styles.icon}>{icon || <div className={styles.defaultIcon} />}</div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      {link && (
        <div className={styles.linkArrow}>
          Læs mere
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </div>
      )}
    </>
  );

  if (link) {
    return (
      <Link href={link} className={styles.card}>
        {content}
      </Link>
    );
  }

  return <div className={styles.card}>{content}</div>;
}
