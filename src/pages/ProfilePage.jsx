import { LogOut, Plus, Save } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button/Button.jsx'
import Footer from '../components/Footer/Footer.jsx'
import FormField from '../components/FormField/FormField.jsx'
import MainNav from '../components/MainNav/MainNav.jsx'
import Navbar from '../components/Navbar/Navbar.jsx'
import { useUser } from '../context/UserContext.jsx'
import { studyYearOptions } from '../data/studyYears.js'
import { useForm } from '../hooks/useForm.js'
import { getEmailError } from '../utils/validation.js'
import styles from './ProfilePage.module.css'
import layout from './pageLayout.module.css'

/* In the order the fields appear on the page */
const emptyMessages = {
  fullName: 'צריך לכתוב שם מלא',
  email: 'צריך לכתוב מייל',
  studyField: 'צריך לכתוב תחום לימודים',
  studyYear: 'צריך לבחור שנת לימודים',
}

/* Returns the error message of a field, or undefined if it is valid */
function getError(name, value) {
  if (!value.trim()) return emptyMessages[name]
  if (name === 'email') return getEmailError(value)
  return undefined
}

const emptyCourseMessages = {
  courseName: 'צריך לכתוב את שם הקורס',
  lecturerName: 'צריך לכתוב את שם המרצה',
}

const normalize = (text) => text.trim().replace(/\s+/g, ' ')

export default function ProfilePage() {
  const navigate = useNavigate()
  const { user, courses, addCourse, logout } = useUser()
  const [values, setValues] = useState({
    fullName: user.fullName,
    email: user.email,
    studyField: user.studyField,
    studyYear: user.studyYear,
  })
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

  /* The course form is separate from the personal details form */
  const courseForm = useForm({ courseName: '', lecturerName: '' }, (name, value) => {
    const text = normalize(value)
    if (!text) return emptyCourseMessages[name]
    const exists = courses.some((course) => course.name.toLowerCase() === text.toLowerCase())
    if (name === 'courseName' && exists) return 'הקורס הזה כבר ברשימה'
    return undefined
  })

  function handleAddCourse({ courseName, lecturerName }) {
    addCourse({ name: normalize(courseName), lecturer: normalize(lecturerName) })
    courseForm.reset()
  }

  function handleLogout() {
    logout()
    navigate('/')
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
          <h1>הפרופיל שלי</h1>

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <FormField {...fieldProps('fullName')} label="שם מלא" autoComplete="name" />
            <FormField {...fieldProps('email')} type="email" label="מייל" autoComplete="email" />
            <FormField {...fieldProps('studyField')} label="תחום לימודים" />
            <FormField
              {...fieldProps('studyYear')}
              type="select"
              label="שנת לימודים"
              options={studyYearOptions}
            />
            <div className={styles.actions}>
              <p role="status" className={layout.message}>
                {submitted && 'השינויים עוד לא נשמרים. נוסיף את השמירה בהמשך.'}
              </p>
              <Button type="submit" icon={Save}>
                שמירת שינויים
              </Button>
            </div>
          </form>

          <section aria-labelledby="courses-title">
            <h2 id="courses-title" className={styles.coursesTitle}>
              הקורסים שלי
            </h2>
            <ul className={styles.courses}>
              {courses.map(({ name, lecturer }) => (
                <li key={name} className={styles.course}>
                  <span className={styles.courseName}>{name}</span>
                  <span className={styles.lecturer}>{lecturer}</span>
                </li>
              ))}
            </ul>

            <div className={styles.addCourse}>
              <p>מוסיפים קורס ומרצה פעם אחת, והשם יופיע לבד כשמוסיפים פנייה.</p>
              <form
                className={styles.form}
                onSubmit={courseForm.handleSubmit(handleAddCourse)}
                noValidate
              >
                <FormField {...courseForm.fieldProps('courseName')} label="שם הקורס" />
                <FormField {...courseForm.fieldProps('lecturerName')} label="שם המרצה" />
                <div className={styles.actions}>
                  <Button type="submit" variant="secondary" icon={Plus}>
                    הוספת קורס
                  </Button>
                </div>
              </form>
            </div>
          </section>

          <Button variant="secondary" icon={LogOut} onClick={handleLogout}>
            התנתקות
          </Button>
        </main>

        <Footer />
      </div>

      <MainNav />
    </div>
  )
}
