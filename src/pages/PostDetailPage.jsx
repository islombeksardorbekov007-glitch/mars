import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeftIcon, VerifiedIcon } from '../components/Icons'
import PostCard from '../components/PostCard'
import RichText from '../components/RichText'
import { useSocial } from '../context/useSocial'
import { formatRelativeTime } from '../data/mockSocialData'

export default function PostDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { posts, users, currentUser, addReply } = useSocial()
  const [replyText, setReplyText] = useState('')

  const post = posts.find((p) => p.id === id)

  if (!post) {
    return (
      <div>
        <header className="feed-header sticky header-back">
          <button
            type="button"
            className="back-btn"
            onClick={() => navigate(-1)}
            aria-label="Go back"
          >
            <ArrowLeftIcon />
          </button>
          <h1 className="header-title">Post</h1>
        </header>
        <div className="empty-state">
          <h3>Post not found</h3>
          <p>
            No post matched dynamic route parameter <code>id=&quot;{id}&quot;</code>.
          </p>
          <Link to="/" className="btn-post inline-link">
            Back to Home
          </Link>
        </div>
      </div>
    )
  }

  function handleReplySubmit(event) {
    event.preventDefault()
    if (!replyText.trim()) return
    addReply(post.id, replyText)
    setReplyText('')
  }

  return (
    <div>
      <header className="feed-header sticky header-back">
        <button
          type="button"
          className="back-btn"
          onClick={() => navigate(-1)}
          aria-label="Go back"
        >
          <ArrowLeftIcon />
        </button>
        <div>
          <h1 className="header-title">Post</h1>
        </div>
      </header>

      <PostCard post={post} hideThreadLink />

      <div className="post-full-timestamp">
        {new Date(post.createdAt).toLocaleString()} · Dynamic route{' '}
        <code>/post/{post.id}</code>
      </div>

      <form className="reply-composer" onSubmit={handleReplySubmit}>
        <div
          className="avatar sm"
          style={{ backgroundColor: currentUser.avatarColor }}
        >
          {currentUser.initials}
        </div>
        <input
          type="text"
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          placeholder="Post your reply"
          aria-label="Reply text"
        />
        <button
          type="submit"
          className="btn-post small"
          disabled={!replyText.trim()}
        >
          Reply
        </button>
      </form>

      <div className="replies-list">
        {post.replies.length === 0 ? (
          <div className="empty-state compact">
            <p>No replies yet. Start the conversation above.</p>
          </div>
        ) : (
          post.replies.map((reply) => {
            const author = users[reply.authorHandle] || {
              handle: reply.authorHandle,
              name: reply.authorHandle,
              avatarColor: '#64748b',
              initials: reply.authorHandle.slice(0, 2).toUpperCase(),
              verified: false,
            }
            return (
              <div key={reply.id} className="reply-card">
                <Link
                  to={`/profile/${author.handle}`}
                  className="avatar sm"
                  style={{ backgroundColor: author.avatarColor }}
                >
                  {author.initials}
                </Link>
                <div className="reply-body">
                  <div className="post-author-line">
                    <Link
                      to={`/profile/${author.handle}`}
                      className="author-name"
                    >
                      {author.name}
                    </Link>
                    {author.verified && <VerifiedIcon />}
                    <span className="author-handle">@{author.handle}</span>
                    <span className="dot">·</span>
                    <span className="post-time">
                      {formatRelativeTime(reply.createdAt)}
                    </span>
                  </div>
                  <div className="post-text">
                    <RichText text={reply.text} />
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
