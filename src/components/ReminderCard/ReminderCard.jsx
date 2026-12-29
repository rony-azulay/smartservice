import { Calendar, ChevronLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import styles from './ReminderCard.module.css'

export default function ReminderCard({ title, source, time, to }) {
  return (
    <Link to={to} className={styles.card}>
      <div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.source}>{source}</p>
      </div>
      <div className={styles.side}>
        <span className={styles.time}>
          <Calendar aria-hidden="true" />
          {time}
        </span>
        <ChevronLeft aria-hidden="true" />
      </div>
    </Link>
  )
}
