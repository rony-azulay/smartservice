import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer/Footer.jsx'
import MainNav from '../components/MainNav/MainNav.jsx'
import Navbar from '../components/Navbar/Navbar.jsx'
import RequestCard from '../components/RequestCard/RequestCard.jsx'
import { useUser } from '../context/UserContext.jsx'
import { requests } from '../data/requestsData.js'
import { formatMonth, getDaysBetween, parseDate, toShortDate } from '../utils/date.js'
import styles from './HistoryPage.module.css'
import layout from './pageLayout.module.css'

/* [{ month: 'דצמבר 2026', requests: [...] }], by the date the request was sent, newest first */
function getMonths() {
  const answered = requests
    .filter(({ status }) => status === 'answered')
    .sort((a, b) => parseDate(b.date) - parseDate(a.date))

  const months = []
  answered.forEach((request) => {
    const month = formatMonth(request.date)
    if (months.at(-1)?.month !== month) months.push({ month, requests: [] })
    months.at(-1).requests.push(request)
  })
  return months
}

function getAnswerTime(days) {
  if (days === 0) return 'ענו באותו היום'
  if (days === 1) return 'ענו אחרי יום אחד'
  if (days === 2) return 'ענו אחרי יומיים'
  // Hebrew uses the plural up to 10 and the singular from 11
  return `ענו אחרי ${days} ${days <= 10 ? 'ימים' : 'יום'}`
}

export default function HistoryPage() {
  const { user } = useUser()

  return (
    <div className={layout.layout}>
      <div className={layout.column}>
        <Navbar userName={user.name} />

        <main className={layout.main}>
          <div className={layout.header}>
            <Link to="/requests" className={layout.back} aria-label="חזרה לפניות">
              <ChevronRight aria-hidden="true" />
            </Link>
            <h1>היסטוריה</h1>
          </div>

          {getMonths().map(({ month, requests: monthRequests }) => (
            <section key={month} className={styles.month}>
              <h2 className={styles.monthTitle}>{month}</h2>
              {monthRequests.map(({ id, subject, course, date, status, answer, answerDate }) => (
                <RequestCard
                  key={id}
                  heading="h3"
                  subject={subject}
                  course={course}
                  date={toShortDate(date)}
                  status={status}
                  to={`/requests/${id}`}
                >
                  <p>{answer}</p>
                  <p className={styles.answerTime}>
                    {getAnswerTime(getDaysBetween(date, answerDate))}
                  </p>
                </RequestCard>
              ))}
            </section>
          ))}
        </main>

        <Footer />
      </div>

      <MainNav />
    </div>
  )
}
