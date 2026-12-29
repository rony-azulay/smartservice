import { Bell, FileText, House, User } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import styles from './MainNav.module.css'

const items = [
  { to: '/home', label: 'דף הבית', Icon: House },
  { to: '/requests', label: 'הפניות שלי', Icon: FileText },
  { to: '/reminders', label: 'תזכורות', Icon: Bell },
  { to: '/profile', label: 'הפרופיל שלי', Icon: User },
]

export default function MainNav() {
  return (
    <nav className={styles.nav} aria-label="ניווט ראשי">
      {items.map(({ to, label, Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            isActive ? `${styles.item} ${styles.active}` : styles.item
          }
        >
          <Icon aria-hidden="true" />
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
