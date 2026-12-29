import { Plus } from 'lucide-react'
import { useState } from 'react'
import Button from '../components/Button/Button.jsx'
import Footer from '../components/Footer/Footer.jsx'
import FormField from '../components/FormField/FormField.jsx'
import MainNav from '../components/MainNav/MainNav.jsx'
import Navbar from '../components/Navbar/Navbar.jsx'
import ReminderCard from '../components/ReminderCard/ReminderCard.jsx'
import { useUser } from '../context/UserContext.jsx'
import { reminders } from '../data/homeData.js'
import { requests } from '../data/requestsData.js'
import { getToday } from '../utils/date.js'
import styles from './RemindersPage.module.css'
import layout from './pageLayout.module.css'

const requestOptions = [
  { value: '', label: 'בחירת פנייה' },
  ...requests
    .filter(({ status }) => status === 'waiting')
    .map(({ id, subject, course }) => ({ value: String(id), label: `${subject} – ${course}` })),
]

/* In the order the fields appear on the page */
const emptyMessages = {
  request: 'צריך לבחור פנייה',
  date: 'צריך לבחור תאריך',
  time: 'צריך לבחור שעה',
}

/* Returns the error message of a field, or undefined if it is valid */
function getError(name, value) {
  if (!value) return emptyMessages[name]
  // Dates are YYYY-MM-DD, so comparing them as text gives the right order
  if (name === 'date' && value < getToday()) return 'אי אפשר לבחור תאריך שכבר עבר'
  return undefined
}

export default function RemindersPage() {
  const { user } = useUser()
  const [values, setValues] = useState({ request: '', date: '', time: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function updateField(name, value) {
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
    setSubmitted(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const invalid = Object.keys(emptyMessages).filter((name) => getError(name, values[name]))

    setErrors(Object.fromEntries(invalid.map((name) => [name, getError(name, values[name])])))
    // No backend yet: nothing is saved, the page only says so
    setSubmitted(invalid.length === 0)
    if (invalid.length > 0) event.currentTarget.elements[invalid[0]].focus()
  }

  const fieldProps = (name) => ({
    name,
    value: values[name],
    onChange: (value) => updateField(name, value),
    error: errors[name],
  })

  return (
    <div className={layout.layout}>
      <div className={layout.column}>
        <Navbar userName={user.name} />

        <main className={layout.main}>
          <h1>תזכורות</h1>

          <div className={styles.content}>
            <section className={styles.list} aria-label="רשימת התזכורות">
              {reminders.map(({ id, requestId, title, source, time }) => (
                <ReminderCard
                  key={id}
                  title={title}
                  source={source}
                  time={time}
                  to={`/requests/${requestId}`}
                />
              ))}
            </section>

            <form
              className={styles.form}
              onSubmit={handleSubmit}
              noValidate
              aria-labelledby="reminder-form-title"
            >
              <h2 id="reminder-form-title" className={styles.formTitle}>
                הוספת תזכורת
              </h2>
              <FormField
                {...fieldProps('request')}
                type="select"
                label="לאיזו פנייה?"
                options={requestOptions}
              />
              <FormField
                {...fieldProps('date')}
                type="date"
                label="באיזה תאריך?"
                min={getToday()}
              />
              <FormField {...fieldProps('time')} type="time" label="באיזו שעה?" />
              <p role="status" className={layout.message}>
                {submitted && 'התזכורת עוד לא נשמרת. נוסיף את השמירה בהמשך.'}
              </p>
              <Button type="submit" icon={Plus}>
                הוספת תזכורת
              </Button>
            </form>
          </div>
        </main>

        <Footer />
      </div>

      <MainNav />
    </div>
  )
}
