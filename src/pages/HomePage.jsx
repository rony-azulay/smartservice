import {
  Bell,
  Calendar,
  ChevronLeft,
  CircleCheck,
  Clock,
  FolderOpen,
  Plus,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../components/Button/Button.jsx'
import Footer from '../components/Footer/Footer.jsx'
import MainNav from '../components/MainNav/MainNav.jsx'
import Navbar from '../components/Navbar/Navbar.jsx'
import ReminderCard from '../components/ReminderCard/ReminderCard.jsx'
import StatCard from '../components/StatCard/StatCard.jsx'
import { useUser } from '../context/UserContext.jsx'
import { reminders, stats } from '../data/homeData.js'
import styles from './HomePage.module.css'
import layout from './pageLayout.module.css'

const statIcons = {
  total: FolderOpen,
  waiting: Clock,
  answered: CircleCheck,
  reminders: Bell,
}

export default function HomePage() {
  const { user } = useUser()
  return (
    <div className={layout.layout}>
      <div className={layout.column}>
        <Navbar userName={user.name} />

        <main className={layout.main}>
          <div>
            <h1>דף הבית</h1>
            <p className={styles.greeting}>שלום, {user.name}</p>
          </div>

          <section className={styles.stats} aria-label="סיכום פניות">
            {stats.map(({ id, label, value }) => (
              <StatCard
                key={id}
                label={label}
                value={value}
                icon={statIcons[id]}
                tone={id === 'answered' ? 'positive' : 'neutral'}
              />
            ))}
          </section>

          <Button to="/requests/new" icon={Plus}>
            הוספת פנייה
          </Button>

          <section aria-labelledby="reminders-title">
            <div className={styles.sectionHeader}>
              <h2 id="reminders-title" className={styles.sectionTitle}>
                <Calendar aria-hidden="true" />
                תזכורות קרובות
              </h2>
              <Link to="/reminders" className={styles.allLink}>
                לכל התזכורות
                <ChevronLeft aria-hidden="true" />
              </Link>
            </div>
            <div className={styles.reminders}>
              {reminders.map(({ id, requestId, title, source, time }) => (
                <ReminderCard
                  key={id}
                  title={title}
                  source={source}
                  time={time}
                  to={`/requests/${requestId}`}
                />
              ))}
            </div>
          </section>
        </main>

        <Footer />
      </div>

      <MainNav />
    </div>
  )
}
