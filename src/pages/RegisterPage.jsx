import { useNavigate } from 'react-router-dom'
import AuthCard from '../components/AuthCard/AuthCard.jsx'
import Button from '../components/Button/Button.jsx'
import Footer from '../components/Footer/Footer.jsx'
import FormField from '../components/FormField/FormField.jsx'
import Navbar from '../components/Navbar/Navbar.jsx'
import { useUser } from '../context/UserContext.jsx'
import { studyYearOptions } from '../data/studyYears.js'
import { useForm } from '../hooks/useForm.js'
import { getEmailError } from '../utils/validation.js'
import styles from './authPages.module.css'
import layout from './pageLayout.module.css'

const emptyForm = {
  fullName: '',
  email: '',
  studyField: '',
  studyYear: '',
  password: '',
  passwordAgain: '',
}

const emptyMessages = {
  fullName: 'צריך לכתוב שם מלא',
  email: 'צריך לכתוב מייל',
  studyField: 'צריך לכתוב תחום לימודים',
  studyYear: 'צריך לבחור שנת לימודים',
  password: 'צריך לכתוב סיסמה',
  passwordAgain: 'צריך לכתוב שוב את הסיסמה',
}

function getError(name, value, values) {
  if (!value.trim()) return emptyMessages[name]
  if (name === 'email') return getEmailError(value)
  if (name === 'passwordAgain' && value !== values.password) return 'הסיסמאות לא זהות'
  return undefined
}

export default function RegisterPage() {
  const navigate = useNavigate()
  const { register } = useUser()
  const { fieldProps, handleSubmit } = useForm(emptyForm, getError)

  // Only the profile fields are passed on; the password never leaves this form
  function createAccount({ fullName, email, studyField, studyYear }) {
    register({ fullName, email, studyField, studyYear })
    navigate('/home')
  }

  return (
    <div className={layout.layout}>
      <div className={layout.column}>
        <Navbar />

        <main className={layout.main}>
          <AuthCard
            title="יצירת חשבון"
            bottomLink={{ question: 'כבר יש לך חשבון?', label: 'התחברות', to: '/login' }}
          >
            <form className={styles.form} onSubmit={handleSubmit(createAccount)} noValidate>
              <FormField {...fieldProps('fullName')} label="שם מלא" autoComplete="name" />
              <FormField {...fieldProps('email')} type="email" label="מייל" autoComplete="username" />
              <FormField {...fieldProps('studyField')} label="תחום לימודים" />
              <FormField
                {...fieldProps('studyYear')}
                type="select"
                label="שנת לימודים"
                options={[{ value: '', label: 'בחירת שנה' }, ...studyYearOptions]}
              />
              <FormField
                {...fieldProps('password')}
                type="password"
                label="סיסמה"
                autoComplete="new-password"
              />
              <FormField
                {...fieldProps('passwordAgain')}
                type="password"
                label="אימות סיסמה"
                autoComplete="new-password"
              />
              <Button type="submit" fullWidth>
                הרשמה
              </Button>
            </form>
          </AuthCard>
        </main>

        <Footer showOnMobile />
      </div>
    </div>
  )
}
