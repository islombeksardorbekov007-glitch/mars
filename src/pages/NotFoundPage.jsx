import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="empty-state">
      <h3>Page not found</h3>
      <p>Hmm... this page doesn&apos;t exist. Try searching or going home.</p>
      <Link to="/" className="btn-post inline-link">
        Go Home
      </Link>
    </div>
  )
}
