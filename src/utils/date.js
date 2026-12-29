/* Today in the user's time zone, as YYYY-MM-DD */
export function getToday() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

/* The date a number of days from today, as DD.MM */
export function getUpcomingDate(days) {
  const date = new Date()
  date.setDate(date.getDate() + days)
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${day}.${month}`
}

/* The dates in requestsData.js are written as DD.MM.YYYY */

/* 20.12.2026 -> 20.12.26 */
export const toShortDate = (date) => date.slice(0, 6) + date.slice(8)

/* Milliseconds in UTC, so that daylight saving changes do not affect day counts */
export function parseDate(date) {
  const [day, month, year] = date.split('.').map(Number)
  return Date.UTC(year, month - 1, day)
}

export const getDaysBetween = (from, to) => (parseDate(to) - parseDate(from)) / (24 * 60 * 60 * 1000)

/* 20.12.2026 -> דצמבר 2026 */
export const formatMonth = (date) =>
  new Intl.DateTimeFormat('he', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    parseDate(date),
  )
