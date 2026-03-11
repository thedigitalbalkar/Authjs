import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { jwtDecode } from 'jwt-decode'
import api, { attachAuthInterceptor } from '../api/client.js'

// Global auth store used across the frontend.
const AuthContext = createContext(null)

// Returns true when JWT is invalid or already expired.
function isTokenExpired(token) {
  try {
    const decoded = jwtDecode(token)
    if (!decoded?.exp) return false
    return decoded.exp * 1000 <= Date.now()
  } catch {
    return true
  }
}

export function AuthProvider({ children }) {
  // Token is persisted so login survives refresh.
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [user, setUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const interceptorAttachedRef = useRef(false)

  // Hard logout for invalid/expired sessions.
  const forceLogout = () => {
    localStorage.removeItem('token')
    setToken(null)
    setUser(null)
  }

  // User-triggered logout shares the same cleanup.
  const logout = () => {
    forceLogout()
  }

  // Login stores token and attempts to fetch user profile.
  const login = async (newToken) => {
    if (!newToken || isTokenExpired(newToken)) {
      forceLogout()
      return
    }

    localStorage.setItem('token', newToken)
    setToken(newToken)

    try {
      const res = await api.get('/me', {
        headers: { Authorization: `Bearer ${newToken}` },
      })
      setUser(res.data?.data || jwtDecode(newToken))
    } catch {
      // Fallback to decoded payload when /me fails unexpectedly.
      try {
        setUser(jwtDecode(newToken))
      } catch {
        forceLogout()
      }
    }
  }

  // Register one response interceptor globally.
  useEffect(() => {
    if (interceptorAttachedRef.current) return
    attachAuthInterceptor(forceLogout)
    interceptorAttachedRef.current = true
  }, [])

  // Re-hydrate auth state from stored token on first load.
  useEffect(() => {
    const hydrate = async () => {
      if (!token) {
        setAuthLoading(false)
        return
      }

      if (isTokenExpired(token)) {
        forceLogout()
        setAuthLoading(false)
        return
      }

      try {
        const res = await api.get('/me')
        setUser(res.data?.data || null)
      } catch {
        forceLogout()
      } finally {
        setAuthLoading(false)
      }
    }

    hydrate()
  }, [token])

  const isAuthenticated = !!token && !!user

  // Expose only the values/actions used by consumers.
  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated,
      authLoading,
      login,
      logout,
      forceLogout,
    }),
    [token, user, isAuthenticated, authLoading]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
