import { getUpcomingDate } from '../utils/date.js'

/* Shown until someone registers */
export const dummyUser = {
  fullName: 'נועה לוי',
  email: 'noa@example.com',
  studyField: 'מנהל עסקים ומערכות מידע',
  studyYear: 'שנה א׳',
}

export const stats = [
  { id: 'total', label: 'סך הפניות', value: 8 },
  { id: 'waiting', label: 'ממתינות לתשובה', value: 3 },
  { id: 'answered', label: 'התקבלה תשובה', value: 5 },
  { id: 'reminders', label: 'תזכורות קרובות', value: 2 },
]

/* requestId: the request in requestsData.js that the reminder is about.
   The dates are relative to today, so the reminders are always upcoming. */
export const reminders = [
  {
    id: 1,
    requestId: 5,
    title: 'מעקב אישור מועד ב׳ – סטטיסטיקה',
    source: 'מזכירות החוג לכלכלה',
    time: 'מחר, 10:00',
  },
  {
    id: 2,
    requestId: 1,
    title: 'בדיקת מענה להארכת הגשה',
    source: 'ד״ר יעל אברהם',
    time: `${getUpcomingDate(3)}, 14:00`,
  },
]
