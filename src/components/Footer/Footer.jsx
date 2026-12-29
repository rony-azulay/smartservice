import styles from './Footer.module.css'

/* showOnMobile: for pages without the bottom navigation bar */
export default function Footer({ showOnMobile = false }) {
  return (
    <footer className={showOnMobile ? styles.footer : `${styles.footer} ${styles.desktopOnly}`}>
      © {new Date().getFullYear()} SmartService
    </footer>
  )
}
