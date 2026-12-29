import Button from '../components/Button/Button.jsx'
import Footer from '../components/Footer/Footer.jsx'
import Navbar from '../components/Navbar/Navbar.jsx'
import styles from './LandingPage.module.css'
import layout from './pageLayout.module.css'

export default function LandingPage() {
  return (
    <div className={layout.layout}>
      <div className={layout.column}>
        <Navbar />

        <main className={`${layout.main} ${styles.hero}`}>
          <h1>כל הפניות שלך למרצים ולמזכירות, במקום אחד</h1>
          <div className={styles.buttons}>
            <Button to="/register">הרשמה</Button>
            <Button to="/login" variant="secondary">
              התחברות
            </Button>
          </div>
        </main>

        <Footer showOnMobile />
      </div>
    </div>
  )
}
