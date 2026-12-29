import { CircleCheck, Clock } from 'lucide-react'
import { statusLabels } from '../../data/requestsData.js'
import styles from './StatusBadge.module.css'

const icons = { waiting: Clock, answered: CircleCheck }

/* status: 'waiting' or 'answered' */
export default function StatusBadge({ status }) {
  const Icon = icons[status]
  return (
    <span className={`${styles.badge} ${styles[status]}`}>
      <Icon aria-hidden="true" />
      {statusLabels[status]}
    </span>
  )
}
