import { ChevronLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import StatusBadge from '../StatusBadge/StatusBadge.jsx'
import styles from './RequestCard.module.css'

/* children: optional extra content below the request, such as its answer */
export default function RequestCard({
  subject,
  course,
  date,
  status,
  to,
  heading: Heading = 'h2',
  children,
}) {
  return (
    <Link to={to} className={styles.card}>
      <div className={styles.body}>
        <div className={styles.content}>
          <div>
            <Heading className={styles.subject}>{subject}</Heading>
            <p className={styles.meta}>
              <span>{course}</span>
              <span aria-hidden="true">|</span>
              <span>{date}</span>
            </p>
          </div>
          <StatusBadge status={status} />
        </div>
        {children && <div className={styles.extra}>{children}</div>}
      </div>
      <ChevronLeft className={styles.chevron} aria-hidden="true" />
    </Link>
  )
}
