import { useState } from 'react'
import Button from '../components/Button/Button.jsx'
import Footer from '../components/Footer/Footer.jsx'
import MainNav from '../components/MainNav/MainNav.jsx'
import Navbar from '../components/Navbar/Navbar.jsx'
import RequestCard from '../components/RequestCard/RequestCard.jsx'
import RequestFilters from '../components/RequestFilters/RequestFilters.jsx'
import { useUser } from '../context/UserContext.jsx'
import { requests, statusLabels } from '../data/requestsData.js'
import styles from './MyRequestsPage.module.css'
import layout from './pageLayout.module.css'

const uniqueOptions = (field) =>
  [...new Set(requests.map((request) => request[field]))].map((value) => ({
    value,
    label: value,
  }))

const selects = [
  { name: 'subject', label: 'נושא', options: uniqueOptions('subject') },
  { name: 'course', label: 'קורס', options: uniqueOptions('course') },
  {
    name: 'status',
    label: 'סטטוס',
    options: Object.entries(statusLabels).map(([value, label]) => ({ value, label })),
  },
]

const noFilters = { search: '', subject: '', course: '', status: '' }

/* 20.12.2026 -> 20.12.26 */
const toShortDate = (date) => date.slice(0, 6) + date.slice(8)

/* Every typed word must appear in the subject or the course */
function matches(request, { search, subject, course, status }) {
  const text = `${request.subject} ${request.course}`
  const words = search.split(/\s+/)
  return (
    words.every((word) => text.includes(word)) &&
    (!subject || request.subject === subject) &&
    (!course || request.course === course) &&
    (!status || request.status === status)
  )
}

export default function MyRequestsPage() {
  const { user } = useUser()
  const [filters, setFilters] = useState(noFilters)
  const visible = requests.filter((request) => matches(request, filters))

  return (
    <div className={layout.layout}>
      <div className={layout.column}>
        <Navbar userName={user.name} />

        <main className={layout.main}>
          <h1>הפניות שלי</h1>

          <div className={styles.content}>
            <RequestFilters
              values={filters}
              selects={selects}
              onChange={(name, value) =>
                setFilters((current) => ({ ...current, [name]: value }))
              }
            />

            <div className={styles.results}>
              {visible.map(({ id, subject, course, date, status }) => (
                <RequestCard
                  key={id}
                  subject={subject}
                  course={course}
                  date={toShortDate(date)}
                  status={status}
                  to={`/requests/${id}`}
                />
              ))}
              <p role="status" className={styles.message}>
                {visible.length === 0 && 'לא נמצאו פניות שמתאימות לחיפוש'}
              </p>
              <Button variant="secondary">היסטוריה</Button>
            </div>
          </div>
        </main>

        <Footer />
      </div>

      <MainNav />
    </div>
  )
}
