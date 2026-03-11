import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import ConfirmModal from '../components/ConfirmModal.jsx'

export default function HomePage() {
  const { user, logout, authLoading } = useAuth()
  const navigate = useNavigate()
  const isAdmin = user?.role === 'admin'

  // Local state for logout confirmation dialog.
  const [showLogoutModal, setShowLogoutModal] = useState(false)

  const openLogoutConfirm = (e) => {
    e.preventDefault()
    setShowLogoutModal(true)
  }

  const cancelLogout = () => {
    setShowLogoutModal(false)
  }

  const confirmLogout = () => {
    setShowLogoutModal(false)
    logout()
    navigate('/login')
  }

  // Wait until auth state is restored from localStorage/API.
  if (authLoading) return <p>Loading account...</p>

  return (
    <>
      <header className='navbar'>
        <div className='navbar-content'>
          <div className='logo'>
            <Link to='/'>
              <h1 className='logo'>
                <img src='/gandhi_icon.png' alt='gandhi_icon' className='logoimg' />
                Gandhi Legacy
              </h1>
            </Link>
          </div>

          <nav>
            <ul>
              <li><Link to='/'>Home</Link></li>
              <li><a href='#about'>About</a></li>

              {/* Admin-only menu item */}
              <li id='UsersBtn' style={{ display: isAdmin ? 'list-item' : 'none' }}>
                <Link to='/admin' title='Users'>Admin</Link>
              </li>

              {/* Guest-only actions */}
              <li id='joinLink' style={{ display: user ? 'none' : 'list-item' }}>
                <Link to='/signup'>Join Us</Link>
              </li>

              <button
                id='signup'
                type='button'
                style={{ display: user ? 'none' : 'inline-block' }}
                onClick={() => navigate('/signup')}
              >
                Sign-up
              </button>

              <button
                id='login'
                type='button'
                style={{ display: user ? 'none' : 'inline-block' }}
                onClick={() => navigate('/login')}
              >
                Log-in
              </button>

              {/* Authenticated user actions */}
              <li id='accountBtn' style={{ display: user ? 'list-item' : 'none' }}>
                <Link to='/account' title='Account'>
                  <i className='fa-solid fa-user'></i>
                </Link>
              </li>

              <li style={{ display: user ? 'list-item' : 'none' }}>
                <a href='/login' id='logoutBtn' className='logout' onClick={openLogoutConfirm}>
                  <i className='fa-solid fa-right-from-bracket'></i>
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <section id='hero' className='hero'>
        <div className='img'>
          <img src='/gandhi_logo.png' alt='gandhi' />
        </div>

        <div className='hero-content'>
          <h2 id='welcome'>{user ? `Welcome, ${user.fullName || user.username}!` : ''}</h2>
          <h1>Walk the Path of Truth and Non-Violence</h1>
          <p>"In a gentle way, you can shake the world." - Mahatma Gandhi</p>
        </div>
      </section>

      <section id='about' className='about'>
        <div>
          <img src='/vecteezy_the-indian-flag-and-the-flag-must-be-made-of-khadi-a_46993638.jpg' alt='flag' />
          <h2>About Our Mission</h2>
          <p>
            Inspired by the teachings of Mahatma Gandhi, we believe in peace,
            equality, and non-violent change.
          </p>
        </div>
      </section>

      <footer className='footer'>
        <p>&copy; 2026 Gandhi Legacy. Promoting Peace and Non-Violence.</p>
      </footer>

      <ConfirmModal
        open={showLogoutModal}
        title='Confirm Logout'
        message='Are you sure you want to logout?'
        onConfirm={confirmLogout}
        onCancel={cancelLogout}
      />
    </>
  )
}
