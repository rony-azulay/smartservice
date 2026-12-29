import { useState } from 'react'
import AuthCard from '../components/AuthCard/AuthCard.jsx'
import Button from '../components/Button/Button.jsx'
import Footer from '../components/Footer/Footer.jsx'
import FormField from '../components/FormField/FormField.jsx'
import Navbar from '../components/Navbar/Navbar.jsx'
import { useForm } from '../hooks/useForm.js'
import { getEmailError } from '../utils/validation.js'
import styles from './authPages.module.css'
import layout from './pageLayout.module.css'

function getError(name, value) {
  return value.trim() ? getEmailError(value) : 'צריך לכתוב מייל'
}

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false)
  const { fieldProps, handleSubmit } = useForm({ email: '' }, getError)

  return (
    <div className={layout.layout}>
      <div className={layout.column}>
        <Navbar />

        <main className={layout.main}>
          <AuthCard
            title="שכחת סיסמה?"
            text={sent ? undefined : 'נשלח לך קישור לבחירת סיסמה חדשה'}
          >
            {sent ? (
              <>
                <p role="status" className={styles.message}>
                  שלחנו לך מייל עם קישור לבחירת סיסמה חדשה. לא הגיע? כדאי לבדוק גם בספאם.
                </p>
                <Button to="/login" fullWidth>
                  חזרה להתחברות
                </Button>
              </>
            ) : (
              // No email is really sent
              <form
                className={styles.form}
                onSubmit={handleSubmit(() => setSent(true))}
                noValidate
              >
                <FormField
                  {...fieldProps('email')}
                  type="email"
                  label="מייל"
                  autoComplete="email"
                />
                <Button type="submit" fullWidth>
                  שליחת קישור
                </Button>
              </form>
            )}
          </AuthCard>
        </main>

        <Footer showOnMobile />
      </div>
    </div>
  )
}
