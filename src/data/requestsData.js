export const statusLabels = {
  waiting: 'ממתין לתשובה',
  answered: 'התקבלה תשובה',
}

/* 3 waiting + 5 answered, matching the numbers in homeData.js */
export const requests = [
  { id: 1, subject: 'בקשה להארכת מועד', course: 'חשבונאות', date: '20.12.26', status: 'waiting' },
  { id: 2, subject: 'שינוי מועד בחינה', course: 'מערכות מידע', date: '18.12.26', status: 'answered' },
  { id: 3, subject: 'שאלת הבהרה על חומר', course: 'יסודות הניהול', date: '15.12.26', status: 'waiting' },
  { id: 4, subject: 'אישור לימודים', course: 'מנהל עסקים', date: '10.12.26', status: 'answered' },
  { id: 5, subject: 'אישור מועד ב׳', course: 'סטטיסטיקה', date: '08.12.26', status: 'waiting' },
  { id: 6, subject: 'בקשה להארכת מועד', course: 'יסודות הניהול', date: '03.12.26', status: 'answered' },
  { id: 7, subject: 'שאלת הבהרה על חומר', course: 'סטטיסטיקה', date: '29.11.26', status: 'answered' },
  { id: 8, subject: 'שינוי מועד בחינה', course: 'חשבונאות', date: '24.11.26', status: 'answered' },
]
