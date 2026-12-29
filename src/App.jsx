import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { UserProvider } from './context/UserContext.jsx'
import ForgotPasswordPage from './pages/ForgotPasswordPage.jsx'
import HistoryPage from './pages/HistoryPage.jsx'
import HomePage from './pages/HomePage.jsx'
import LandingPage from './pages/LandingPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import MyRequestsPage from './pages/MyRequestsPage.jsx'
import NewRequestPage from './pages/NewRequestPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import RemindersPage from './pages/RemindersPage.jsx'
import RequestDetailsPage from './pages/RequestDetailsPage.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <UserProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/requests" element={<MyRequestsPage />} />
          <Route path="/requests/new" element={<NewRequestPage />} />
          <Route path="/requests/:id" element={<RequestDetailsPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/reminders" element={<RemindersPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          {/* Unknown addresses lead to the home page */}
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </UserProvider>
    </BrowserRouter>
  )
}
