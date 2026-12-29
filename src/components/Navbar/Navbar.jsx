import { GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'
import styles from './Navbar.module.css'

/* Without userName (public pages) there is no avatar, and the logo leads to the landing page */
export default function Navbar({ userName }) {
  return (
    <header className={styles.navbar}>
      <Link to={userName ? '/home' : '/'} className={styles.brand}>
        <span className={styles.logo}>
          <GraduationCap aria-hidden="true" />
        </span>
        SmartService
      </Link>
      {userName && (
        <Link to="/profile" className={styles.avatar} aria-label="הפרופיל שלי">
          {userName.charAt(0)}
        </Link>
      )}
    </header>
  )
}
