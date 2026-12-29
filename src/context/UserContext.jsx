import { createContext, useContext, useState } from 'react'
import { dummyUser } from '../data/homeData.js'

const UserContext = createContext(null)

/* Keeps the current user in memory only: reloading the page brings back the dummy user */
export function UserProvider({ children }) {
  const [profile, setProfile] = useState(dummyUser)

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
    logout: () => setProfile(dummyUser),
  }

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}

export const useUser = () => useContext(UserContext)
