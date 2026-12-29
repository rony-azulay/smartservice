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
      <span className={styles.avatar} role="img" aria-label={userName}>
        {userName.charAt(0)}
      </span>
    </header>
  )
}
