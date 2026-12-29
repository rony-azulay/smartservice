# Project rules
- SmartService: an app for students to log requests sent to lecturers and the college office, track replies and get reminders
- Vite + React project using JavaScript. Hebrew interface, RTL
- Read DESIGN.md for the design system. All colors, fonts and spacing must come from there
- CSS variables live in src/styles/globals.css. Never hardcode values in components
- Components go in src/components/, each in its own folder. Pages go in src/pages/
- Use React Router for navigation
- All data is dummy data: no API calls, no backend
- The PNG files in the project root are the reference designs. Match them
- Never build a page as one big component. Follow the breakdown I give you
- Mobile first (375px), then expand to desktop (1440px)
- Work in small steps. After each one, tell me what to check in the browser
- After I confirm a step works, commit it with a clear message

# Wording rules (Hebrew interface)
These override the text in the PNG files
- Adding a request is called "הוספת פנייה" (button, page title), not "תיעוד פנייה חדשה"
- The text under that title: "כאן רושמים פנייה שכבר שלחת למרצה או למזכירות."
- Never use "גורם הפנייה". Where the value is only displayed, use "נשלחה אל"
- Prefer simple words over "תיעוד" and "לתעד"
