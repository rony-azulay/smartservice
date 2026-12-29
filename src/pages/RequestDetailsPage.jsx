import { ChevronRight, Save } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Button from '../components/Button/Button.jsx'
import Footer from '../components/Footer/Footer.jsx'
import FormField from '../components/FormField/FormField.jsx'
import MainNav from '../components/MainNav/MainNav.jsx'
import Navbar from '../components/Navbar/Navbar.jsx'
import RequestInfo from '../components/RequestInfo/RequestInfo.jsx'
import StatusBadge from '../components/StatusBadge/StatusBadge.jsx'
import { useUser } from '../context/UserContext.jsx'
import { requests, statusLabels } from '../data/requestsData.js'
import styles from './RequestDetailsPage.module.css'
import layout from './pageLayout.module.css'

const statusOptions = Object.entries(statusLabels).map(([value, label]) => ({ value, label }))

export default function RequestDetailsPage() {
  const { user } = useUser()
  const { id } = useParams()
  const navigate = useNavigate()
  const request = requests.find((item) => String(item.id) === id)
  const [status, setStatus] = useState(request?.status)
  const [answer, setAnswer] = useState(request?.answer)

  function handleSubmit(event) {
    event.preventDefault()
    // No backend yet: nothing is saved
    navigate('/requests')
  }

  return (
    <div className={layout.layout}>
      <div className={layout.column}>
        <Navbar userName={user.name} />

        <main className={layout.main}>
          <div className={layout.header}>
            <Link to="/requests" className={layout.back} aria-label="חזרה לפניות">
              <ChevronRight aria-hidden="true" />
            </Link>
            <h1>פרטי פנייה</h1>
            {request && (
              <span className={styles.status}>
                <StatusBadge status={status} />
              </span>
            )}
          </div>

          {request ? (
            <div className={styles.content}>
              <RequestInfo
                subject={request.subject}
                course={request.course}
                recipient={request.recipient}
                date={request.date}
                content={request.content}
              />

              <form className={styles.form} onSubmit={handleSubmit}>
                <p>קיבלת תשובה במייל או במערכת המכללה? אפשר לעדכן כאן.</p>
                <FormField
                  type="select"
                  label="האם התקבלה תשובה?"
                  name="status"
                  options={statusOptions}
                  value={status}
                  onChange={setStatus}
                />
                {status === 'answered' && (
                  <FormField
                    type="textarea"
                    label="מה ענו לך?"
                    name="answer"
                    required={false}
                    value={answer}
                    onChange={setAnswer}
                  />
                )}
                <Button type="submit" icon={Save}>
                  שמירה וחזרה לפניות
                </Button>
              </form>
            </div>
          ) : (
            <div className={styles.notFound}>
              <p>לא מצאנו את הפנייה הזאת</p>
              <Button to="/requests">חזרה לפניות</Button>
            </div>
          )}
        </main>

        <Footer />
      </div>

      <MainNav />
    </div>
  )
}
