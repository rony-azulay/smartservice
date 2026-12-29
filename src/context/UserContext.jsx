import { createContext, useContext, useState } from 'react'
import { dummyCourses } from '../data/coursesData.js'
import { dummyUser } from '../data/homeData.js'

const UserContext = createContext(null)

/* Keeps the user and their courses in memory only: reloading brings back the dummy data */
export function UserProvider({ children }) {
  const [profile, setProfile] = useState(dummyUser)
  const [courses, setCourses] = useState(dummyCourses)

  const value = {
    // name is the first name, used in the greeting and the avatar
    user: { ...profile, name: profile.fullName.split(/\s+/)[0] },
    register: ({ fullName, email, studyField, studyYear }) =>
      setProfile({
        fullName: fullName.trim(),
        email: email.trim(),
        studyField: studyField.trim(),
        studyYear,
      }),
    // [{ name, lecturer }]
    courses,
    addCourse: (course) => setCourses((current) => [...current, course]),
    logout: () => {
      setProfile(dummyUser)
      setCourses(dummyCourses)
    },
  }

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}

export const useUser = () => useContext(UserContext)
