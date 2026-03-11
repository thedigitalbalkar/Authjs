import { useAuth } from '../context/AuthContext.jsx'
import AuthHeader from '../components/AuthHeader.jsx'

export default function AccountPage() {
  const { user, authLoading } = useAuth()

  // Block account rendering until auth status is ready.
  if (authLoading) {
    return <p>Loading account...</p>
  }

  return (
    <div className='account-page'>
      <AuthHeader active='account' />

      <main className='dashboard-container'>
        <div className='infocard'>
          {/* Logged-in user profile summary */}
          <section className='user-card'>
            <h2>Welcome, <span id='userName'>{user?.fullName || user?.username || 'User'}</span>!</h2>
            <p><strong>Username:</strong> <span id='userUsername'>{user?.username || 'N/A'}</span></p>
            <p><strong>Email:</strong> <span id='userEmail'>{user?.email || 'N/A'}</span></p>
          </section>

          <section className='dashboard-info'>
            <h3>Our Mission</h3>
            <p>
              "In a gentle way, you can shake the world."
              <br />- Mahatma Gandhi
            </p>
          </section>
        </div>
      </main>

      <footer className='dashboard-footer'>
        <p>&copy; 2026 Gandhi Legacy. Promoting Peace and Non-Violence.</p>
      </footer>
    </div>
  )
}
