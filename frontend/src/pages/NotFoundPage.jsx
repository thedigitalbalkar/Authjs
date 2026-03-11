import { Link } from 'react-router-dom'
import '../styles/notfound.css'

// Fallback page for any route that does not exist.
export default function NotFoundPage() {
  return (
    <main className='notfound-page'>
      <div className='notfound-card'>
        <h1 className='notfound-code'>404</h1>
        <p className='notfound-text'>Page not found.</p>
        <Link className='notfound-link' to='/'>Go to Home</Link>
      </div>
    </main>
  )
}
