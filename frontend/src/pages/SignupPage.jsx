import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api/client.js'

const states = [
  'Punjab',
  'Haryana',
  'Delhi',
  'Rajasthan',
  'Gujarat',
  'Maharashtra',
  'Uttar Pradesh',
  'Bihar',
  'Himachal Pradesh',
]

// Signup currently allows only gmail.com format.
function isValidEmail(email) {
  return /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email)
}

export default function SignupPage() {
  // Controlled form fields.
  const [fullName, setFullName] = useState('')
  const [username, setUsername] = useState('')
  const [location, setLocation] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  // UI state for validation and API result.
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const navigate = useNavigate()

  // Validate input and create a new user account.
  const onSubmit = async (e) => {
    setSubmitting(true)
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!fullName || !username || !location || !email || !password || !confirmPassword) {
      setError('Please fill all the details')
      setSubmitting(false)
      return
    }

    if (!isValidEmail(email)) {
      setError('Email is incorrect!')
      setSubmitting(false)
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match!')
      setSubmitting(false)
      return
    }

    try {
      const res = await api.post('/users', {
        fullName,
        username,
        location,
        email,
        password,
        role: 'user',
        status: 'active',
      })

      setSuccess(res?.data?.message || 'Signup successful.')
      setTimeout(() => navigate('/login'), 700)
    } catch (err) {
      setError(err?.response?.data?.message || 'Signup failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className='signup-page'>
      <form id='signupForm' onSubmit={onSubmit} autoComplete='off'>
        <h3>The Gandhi</h3>

        <div className='form-group'>
          <label htmlFor='fullName'>Full Name</label>
          <input type='text' minLength='5' maxLength='15' id='fullName' value={fullName} onChange={(e) => setFullName(e.target.value)} disabled={submitting} />
        </div>

        <div className='form-group'>
          <label htmlFor='email'>Email<span>*</span></label>
          <input type='text' id='email' value={email} onChange={(e) => setEmail(e.target.value)} className={email && !isValidEmail(email) ? 'input-error' : ''} disabled={submitting} />
          <small id='emailError' className='error-text' style={{ display: email && !isValidEmail(email) ? 'block' : 'none' }}>
            Email is incorrect!
          </small>
        </div>

        <div className='form-group'>
          <label htmlFor='username'>Username<span>*</span></label>
          <input type='text' minLength='5' id='username' value={username} onChange={(e) => setUsername(e.target.value)} disabled={submitting} />
        </div>

        <div className='form-group'>
          <label htmlFor='location'>State</label>
          <select id='location' required value={location} onChange={(e) => setLocation(e.target.value)} disabled={submitting}>
            <option value=''>Select your state</option>
            {states.map((state) => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>
        </div>

        <div className='form-group'>
          <label htmlFor='password'>Password<span>*</span></label>
          <input type='password' id='password' value={password} onChange={(e) => setPassword(e.target.value)} disabled={submitting} />
        </div>

        <div className='form-group'>
          <label htmlFor='confirmPassword'>Confirm Password<span>*</span></label>
          <input type='password' id='confirmPassword' value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} disabled={submitting} />
        </div>

        <div className='form-group'>
          <button id='signupBtn' type='submit' disabled={submitting}>
            {submitting ? 'Signing Up...' : 'Sign Up'}
          </button>
          <button id='signinBtn' type='button' disabled={submitting}><Link to='/login'>Log in</Link></button>
        </div>

        {error && <p style={{ color: '#e53935', textAlign: 'center' }}>{error}</p>}
        {success && <p style={{ color: 'green', textAlign: 'center' }}>{success}</p>}
      </form>
    </div>
  )
}
