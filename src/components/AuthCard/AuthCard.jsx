import { Link } from 'react-router-dom'
import styles from './AuthCard.module.css'

/* bottomLink: { question, label, to }, an optional line below the content */
export default function AuthCard({ title, text, bottomLink, children }) {
  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h1>{title}</h1>
        {text && <p className={styles.text}>{text}</p>}
      </div>

      {children}

      {bottomLink && (
        <p className={styles.bottom}>
          {bottomLink.question}{' '}
          <Link to={bottomLink.to} className={styles.link}>
            {bottomLink.label}
          </Link>
        </p>
      )}
    </section>
  )
}
