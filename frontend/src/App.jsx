import { Toaster } from 'react-hot-toast'
import { Route, Routes } from 'react-router-dom'
import AppLayout from './layouts/AppLayout'
import AuthLayout from './layouts/AuthLayout'
import BugDetailsPage from './pages/BugDetailsPage'
import BugsPage from './pages/BugsPage'
import CreateBugPage from './pages/CreateBugPage'
import DashboardPage from './pages/DashboardPage'
import LoginPage from './pages/LoginPage'
import ProfilePage from './pages/ProfilePage'
import RegisterPage from './pages/RegisterPage'
import { GuestRoute, NotFoundRoute, ProtectedRoute } from './components/RouteGuards'

function App() {
  return (
    <>
      <Routes>
        <Route element={<GuestRoute />}>
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="/bugs" element={<BugsPage />} />
            <Route path="/bugs/new" element={<CreateBugPage />} />
            <Route path="/bugs/:id" element={<BugDetailsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFoundRoute />} />
      </Routes>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          className: 'font-sans',
          style: { borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '13px' },
        }}
      />
    </>
  )
}

export default App
