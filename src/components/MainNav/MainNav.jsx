import { Bell, FileText, House, User } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import styles from './MainNav.module.css'

const items = [
  { to: '/home', label: 'דף הבית', Icon: House },
  { to: '/requests', label: 'הפניות שלי', Icon: FileText },
  { to: '/reminders', label: 'תזכורות', Icon: Bell },
  { to: '/profile', label: 'הפרופיל שלי', Icon: User },
]

function isActive(to, pathname) {
  // The new request page highlights no item, as in its mockup
  if (pathname === '/requests/new') return false
  if (to === '/requests' && pathname === '/history') return true
  return pathname === to || pathname.startsWith(`${to}/`)
}

export default function MainNav() {
  const { pathname } = useLocation()

  return (
    <nav className={styles.nav} aria-label="ניווט ראשי">
      {items.map(({ to, label, Icon }) => {
        const active = isActive(to, pathname)
        return (
          <Link
            key={to}
            to={to}
            aria-current={active ? 'page' : undefined}
            className={active ? `${styles.item} ${styles.active}` : styles.item}
          >
            <Icon aria-hidden="true" />
            {label}
          </Link>
        )
      })}
    </nav>
  )
}
