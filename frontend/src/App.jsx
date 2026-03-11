import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import SignupPage from './pages/SignupPage.jsx'
import AccountPage from './pages/AccountPage.jsx'
import AdminPage from './pages/AdminPage.jsx'
import PageLoader from './components/pageloader.jsx'
import { useAuth } from './context/AuthContext.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

// Map each route to its legacy CSS file.
const pageStyleMap = {
  '/': '/css/style.css',
  '/login': '/css/login.css',
  '/signup': '/css/signup.css',
  '/account': '/css/account.css',
  '/admin': '/css/admin.css',
}

function LegacyStyleLoader() {
  const { pathname } = useLocation()

  // Keep old design files working by swapping stylesheet per route.
  useEffect(() => {
    const href = pageStyleMap[pathname] || '/css/style.css'
    const linkId = 'legacy-page-style'
    let styleLink = document.getElementById(linkId)

    if (!styleLink) {
      styleLink = document.createElement('link')
      styleLink.id = linkId
      styleLink.rel = 'stylesheet'
      document.head.appendChild(styleLink)
    }

    if (styleLink.getAttribute('href') !== href) {
      styleLink.setAttribute('href', href)
    }
  }, [pathname])

  return null
}

// Route guard for any authenticated user.
function PrivateRoute({ children }) {
  const { isAuthenticated, authLoading } = useAuth()

  if (authLoading) return <PageLoader text='Loading account...' />
  return isAuthenticated ? children : <Navigate to='/login' replace />
}

// Route guard for admin-only screens.
function AdminRoute({ children }) {
  const { isAuthenticated, user, authLoading } = useAuth()

  if (authLoading) return <p>Loading...</p>
  if (!isAuthenticated) return <Navigate to='/login' replace />
  return user?.role === 'admin' ? children : <Navigate to='/' replace />
}

// Prevent logged-in users from opening login/signup again.
function PublicOnlyRoute({ children }) {
  const { isAuthenticated, authLoading } = useAuth()

  if (authLoading) return <p>Loading...</p>
  return isAuthenticated ? <Navigate to='/' replace /> : children
}

function App() {
  return (
    <>
      <LegacyStyleLoader />

      {/* Centralized app routes */}
      <Routes>
        <Route path='/' element={<PrivateRoute><HomePage /></PrivateRoute>} />
        <Route path='/login' element={<PublicOnlyRoute><LoginPage /></PublicOnlyRoute>} />
        <Route path='/signup' element={<PublicOnlyRoute><SignupPage /></PublicOnlyRoute>} />
        <Route path='/account' element={<PrivateRoute><AccountPage /></PrivateRoute>} />
        <Route path='/admin' element={<AdminRoute><AdminPage /></AdminRoute>} />
        <Route path='*' element={<NotFoundPage />} />
      </Routes>
    </>
  )
}

export default App
