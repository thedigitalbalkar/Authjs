import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import ConfirmModal from './ConfirmModal.jsx'

export default function AuthHeader({ active = '' }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const isAdmin = user?.role === 'admin'

  // Local state controls logout confirmation modal visibility.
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

  return (
    <>
      {/* Reusable authenticated header shown in account/admin pages. */}
      <header className='dashboard-header'>
        <div className='logo'>
          <Link to='/'>
            <h1 className='logo'>
              <img src='/gandhi_icon.png' alt='gandhi_icon' className='logoimg' />
              Gandhi Legacy
            </h1>
          </Link>
        </div>

        <nav className='dashboard-nav'>
          <ul>
            <li><Link to='/'>Home</Link></li>
            <li><a href='#about'>About</a></li>

            {isAdmin && (
              <li id='UsersBtn'>
                <Link to='/admin' className={active === 'admin' ? 'active' : ''}>Admin</Link>
              </li>
            )}

            <li>
              <Link to='/account' className={active === 'account' ? 'active' : ''} title='Account'>
                <i className='fa-solid fa-user'></i>
              </Link>
            </li>

            <li>
              <a href='/login' id='logoutBtn' className='logout' onClick={openLogoutConfirm}>
                <i className='fa-solid fa-right-from-bracket'></i>
              </a>
            </li>
          </ul>
        </nav>
      </header>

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
