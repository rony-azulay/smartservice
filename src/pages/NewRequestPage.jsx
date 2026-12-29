import { Save } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button/Button.jsx'
import Footer from '../components/Footer/Footer.jsx'
import FormField from '../components/FormField/FormField.jsx'
import MainNav from '../components/MainNav/MainNav.jsx'
import Navbar from '../components/Navbar/Navbar.jsx'
import { courses, officeName } from '../data/coursesData.js'
import { user } from '../data/homeData.js'
import styles from './NewRequestPage.module.css'
import layout from './pageLayout.module.css'

const GENERAL = 'general'

const courseOptions = [
  { value: '', label: 'בחירת קורס' },
  ...courses.map(({ name }) => ({ value: name, label: name })),
  { value: GENERAL, label: 'כללי, מזכירות' },
]

/* In the order the fields appear on the page */
const emptyMessages = {
  sentDate: 'צריך לבחור תאריך',
  course: 'צריך לבחור קורס',
  recipient: 'צריך לבחור למי שלחת את הפנייה',
  subject: 'צריך לכתוב את נושא הפנייה',
  content: 'צריך לכתוב את תוכן הפנייה',
}

/* Who a request can be sent to. The first one is selected automatically. */
function getRecipients(course) {
  if (!course) return []
  if (course === GENERAL) return [officeName]
  return [courses.find(({ name }) => name === course).lecturer, officeName]
}

function getRecipientOptions(course) {
  if (!course) return [{ value: '', label: 'קודם בוחרים קורס' }]
  return getRecipients(course).map((name) => ({ value: name, label: name }))
}

/* Today in the user's time zone, as YYYY-MM-DD */
function getToday() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

/* Returns the error message of a field, or undefined if it is valid */
function getError(name, value) {
  if (!value.trim()) return emptyMessages[name]
  // Dates are YYYY-MM-DD, so comparing them as text gives the right order
  if (name === 'sentDate' && value > getToday()) return 'אי אפשר לבחור תאריך עתידי'
  return undefined
}

export default function NewRequestPage() {
  const navigate = useNavigate()
  const [errors, setErrors] = useState({})
  const [values, setValues] = useState(() => ({
    sentDate: getToday(),
    course: '',
    recipient: '',
    subject: '',
    content: '',
  }))

  function updateField(name, value) {
    const changes = { [name]: value }
    if (name === 'course') changes.recipient = getRecipients(value)[0] ?? ''

    setValues((current) => ({ ...current, ...changes }))
    setErrors((current) => {
      const next = { ...current }
      Object.keys(changes).forEach((key) => delete next[key])
      // A future date is reported right away; empty fields only on save
      if (name === 'sentDate' && value) next.sentDate = getError(name, value)
      return next
    })
  }

  function handleSubmit(event) {
    event.preventDefault()
    const invalid = Object.keys(emptyMessages).filter((name) => getError(name, values[name]))

    if (invalid.length > 0) {
      setErrors(Object.fromEntries(invalid.map((name) => [name, getError(name, values[name])])))
      event.currentTarget.elements[invalid[0]].focus()
      return
    }
    // No backend yet: nothing is saved
    navigate('/requests')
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
          <div className={styles.header}>
            <h1>הוספת פנייה</h1>
            <p className={styles.subtitle}>
              כאן רושמים פנייה שכבר שלחת למרצה או למזכירות.
            </p>
          </div>

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <FormField
              {...fieldProps('sentDate')}
              type="date"
              label="מתי שלחת את הפנייה?"
              max={getToday()}
            />
            <FormField
              {...fieldProps('course')}
              type="select"
              label="באיזה קורס?"
              options={courseOptions}
            />
            <FormField
              {...fieldProps('recipient')}
              type="select"
              label="למי שלחת את הפנייה?"
              options={getRecipientOptions(values.course)}
              disabled={!values.course}
            />
            <FormField
              {...fieldProps('subject')}
              label="נושא הפנייה"
            />
            <div className={styles.fullWidth}>
              <FormField
                {...fieldProps('content')}
                type="textarea"
                label="תוכן הפנייה"
              />
            </div>
            <div className={styles.fullWidth}>
              <Button type="submit" icon={Save}>
                שמירת פנייה
              </Button>
            </div>
          </form>
        </main>

        <Footer />
      </div>

      <MainNav />
    </div>
  )
}
