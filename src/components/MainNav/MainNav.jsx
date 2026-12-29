import { Bell, FileText, House, User } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import styles from './MainNav.module.css'

const items = [
  { to: '/home', label: 'דף הבית', Icon: House },
  { to: '/requests', label: 'הפניות שלי', Icon: FileText },
  { to: '/reminders', label: 'תזכורות', Icon: Bell },
  { to: '/profile', label: 'הפרופיל שלי', Icon: User },
]

export default function MainNav() {
  const { pathname } = useLocation()

  return (
    <nav className={styles.nav} aria-label="ניווט ראשי">
      {items.map(({ to, label, Icon }) => (
        <NavLink
          key={to}
          to={to}
          /* The new request page highlights no item, as in its mockup */
          end={pathname === '/requests/new'}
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
