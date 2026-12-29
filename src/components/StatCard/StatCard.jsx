import styles from './StatCard.module.css'

/* tone: 'neutral' (beige icon) or 'positive' (green icon) */
export default function StatCard({ label, value, icon: Icon, tone = 'neutral' }) {
  return (
    <article className={styles.card}>
      <div>
        <p>{label}</p>
        <p className={styles.value}>{value}</p>
      </div>
      <span className={`${styles.icon} ${styles[tone]}`}>
        <Icon aria-hidden="true" />
      </span>
    </article>
  )
}
