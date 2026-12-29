import { ChevronLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import StatusBadge from '../StatusBadge/StatusBadge.jsx'
import styles from './RequestCard.module.css'

export default function RequestCard({ subject, course, date, status, to }) {
  return (
    <Link to={to} className={styles.card}>
      <div className={styles.content}>
        <div>
          <h2 className={styles.subject}>{subject}</h2>
          <p className={styles.meta}>
            <span>{course}</span>
            <span aria-hidden="true">|</span>
            <span>{date}</span>
          </p>
        </div>
        <StatusBadge status={status} />
      </div>
      <ChevronLeft className={styles.chevron} aria-hidden="true" />
    </Link>
  )
}
