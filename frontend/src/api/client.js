import axios from 'axios'

// Shared Axios client for all frontend API calls.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
})

// Inject JWT token on every request when available.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Hook to attach global auth-error handling.
export const attachAuthInterceptor = (forceLogout) => {
  api.interceptors.response.use(
    (res) => res,
    (error) => {
      const status = error?.response?.status

      // Logout and redirect on unauthorized/forbidden responses.
      if (status === 401 || status === 403) {
        forceLogout?.()
        if (window.location.pathname !== '/login') {
          window.location.href = '/login'
        }
      }

      return Promise.reject(error)
    }
  )
}

export default api
