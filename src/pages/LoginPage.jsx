import { Link, useNavigate } from 'react-router-dom'
import AuthCard from '../components/AuthCard/AuthCard.jsx'
import Button from '../components/Button/Button.jsx'
import Footer from '../components/Footer/Footer.jsx'
import FormField from '../components/FormField/FormField.jsx'
import Navbar from '../components/Navbar/Navbar.jsx'
import { useForm } from '../hooks/useForm.js'
import { getEmailError } from '../utils/validation.js'
import styles from './authPages.module.css'
import layout from './pageLayout.module.css'

const emptyMessages = {
  email: 'צריך לכתוב מייל',
  password: 'צריך לכתוב סיסמה',
}

function getError(name, value) {
  if (!value.trim()) return emptyMessages[name]
  if (name === 'email') return getEmailError(value)
  return undefined
}

export default function LoginPage() {
  const navigate = useNavigate()
  const { fieldProps, handleSubmit } = useForm({ email: '', password: '' }, getError)

  return (
    <div className={layout.layout}>
      <div className={layout.column}>
        <Navbar />

        <main className={layout.main}>
          <AuthCard
            title="טוב לראות אותך שוב"
            bottomLink={{ question: 'עוד אין לך חשבון?', label: 'הרשמה', to: '/register' }}
          >
            {/* No real login: any valid input continues to the home page */}
            <form
              className={styles.form}
              onSubmit={handleSubmit(() => navigate('/home'))}
              noValidate
            >
              <FormField {...fieldProps('email')} type="email" label="מייל" autoComplete="username" />
              <FormField
                {...fieldProps('password')}
                type="password"
                label="סיסמה"
                autoComplete="current-password"
              />
              <Link to="/forgot-password" className={styles.link}>
                שכחתי סיסמה
              </Link>
              <Button type="submit" fullWidth>
                התחברות
              </Button>
            </form>
          </AuthCard>
        </main>

        <Footer showOnMobile />
      </div>
    </div>
  )
}
