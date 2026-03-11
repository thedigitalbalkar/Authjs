import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api/client.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function LoginPage() {
  // Controlled form fields.
  const [inputValue, setInputValue] = useState('')
  const [password, setPassword] = useState('')

  // UI state for async login flow.
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const navigate = useNavigate()
  const { login } = useAuth()

  // Submit credentials, store token via context, then redirect home.
  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      const res = await api.post('/login', { inputValue, password })
      await login(res.data.token)
      navigate('/')
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className='login-page'>
      <form id='loginForm' onSubmit={onSubmit} autoComplete='off'>
        <h3>The Gandhi</h3>

        <div className='form-group'>
          <label htmlFor='email'>Username/ Email<span>*</span></label>
          <input
            type='text'
            id='email'
            name='authflow_login_field'
            autoComplete='off'
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={submitting}
          />
        </div>

        <div className='form-group'>
          <label htmlFor='password'>Password<span>*</span></label>
          <input
            type='password'
            id='password'
            name='authflow_login_secret'
            autoComplete='new-password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={submitting}
          />
        </div>

        <div className='form-group'>
          <button id='signinBtn' type='submit' disabled={submitting}>
            {submitting ? 'Log In...' : 'Log In'}
          </button>
        </div>

        {error && <p style={{ color: '#e53935', textAlign: 'center' }}>{error}</p>}

        <div>
          <Link to='/signup'><p>Create Account ?</p></Link>
        </div>
      </form>
    </div>
  )
}
