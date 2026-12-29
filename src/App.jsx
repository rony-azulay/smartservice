import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import MyRequestsPage from './pages/MyRequestsPage.jsx'
import NewRequestPage from './pages/NewRequestPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import RemindersPage from './pages/RemindersPage.jsx'
import RequestDetailsPage from './pages/RequestDetailsPage.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/home" element={<HomePage />} />
        <Route path="/requests" element={<MyRequestsPage />} />
        <Route path="/requests/new" element={<NewRequestPage />} />
        <Route path="/requests/:id" element={<RequestDetailsPage />} />
        <Route path="/reminders" element={<RemindersPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        {/* "/" and pages that are not built yet lead to the home page */}
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
