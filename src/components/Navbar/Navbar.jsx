import { GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'
import styles from './Navbar.module.css'

export default function Navbar({ userName }) {
  return (
    <header className={styles.navbar}>
      <Link to="/home" className={styles.brand}>
        <span className={styles.logo}>
          <GraduationCap aria-hidden="true" />
        </span>
        SmartService
      </Link>
      <Link to="/profile" className={styles.avatar} aria-label="הפרופיל שלי">
        {userName.charAt(0)}
      </Link>
    </header>
  )
}
