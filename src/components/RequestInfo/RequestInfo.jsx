import { BookOpen, Calendar, StickyNote, Tag, Users } from 'lucide-react'
import styles from './RequestInfo.module.css'

export default function RequestInfo({ subject, course, recipient, date, content }) {
  const rows = [
    { label: 'נושא', value: subject, Icon: Tag },
    { label: 'קורס', value: course, Icon: BookOpen },
    { label: 'נשלחה אל', value: recipient, Icon: Users },
    { label: 'תאריך שליחה', value: date, Icon: Calendar },
    { label: 'תוכן הפנייה', value: content, Icon: StickyNote },
  ]

  return (
    <dl className={styles.card}>
      {rows.map(({ label, value, Icon }) => (
        <div key={label} className={styles.row}>
          <dt className={styles.label}>
            <Icon aria-hidden="true" />
            {label}
          </dt>
          <dd className={styles.value}>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
