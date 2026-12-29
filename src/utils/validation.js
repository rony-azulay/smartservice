/* Returns an error message for an email that is not written correctly, or undefined */
export function getEmailError(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? undefined : 'המייל לא נכתב נכון'
}
