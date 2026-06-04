import styles from './TrustCard.module.css';

export default function TrustCard({ title, icon }) {
  return (
    <div className={styles.card}>
      <div className={styles.icon}>{icon || <div className={styles.defaultIcon} />}</div>
      <h4 className={styles.title}>{title}</h4>
    </div>
  );
}
