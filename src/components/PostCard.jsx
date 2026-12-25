import { Link, useNavigate } from 'react-router-dom'
import { useSocial } from '../context/useSocial'
import { formatCount, formatRelativeTime } from '../data/mockSocialData'
import {
  BookmarkIcon,
  HeartIcon,
  ReplyIcon,
  RepostIcon,
  ShareIcon,
  TrashIcon,
  VerifiedIcon,
} from './Icons'
import RichText from './RichText'
import VideoPlayer from './VideoPlayer'

export default function PostCard({ post, hideThreadLink = false }) {
  const navigate = useNavigate()
  const {
    users,
    currentHandle,
    toggleLike,
    toggleRepost,
    toggleBookmark,
    deletePost,
    votePoll,
    showToast,
  } = useSocial()

  const author = users[post.authorHandle] || {
    handle: post.authorHandle,
    name: post.authorHandle,
    avatarColor: '#64748b',
    initials: post.authorHandle.slice(0, 2).toUpperCase(),
    verified: false,
  }

  const isLiked = post.likes.includes(currentHandle)
  const isReposted = post.reposts.includes(currentHandle)
  const isBookmarked = post.bookmarks.includes(currentHandle)
  const isOwn = post.authorHandle === currentHandle

  const totalVotes = post.poll
    ? post.poll.options.reduce((sum, opt) => sum + opt.votes.length, 0)
    : 0
  const userVotedOption = post.poll
    ? post.poll.options.find((opt) => opt.votes.includes(currentHandle))?.id
    : null

  function handleOpenPost() {
    if (!hideThreadLink) {
      navigate(`/post/${post.id}`)
    }
  }

  function handleShare(event) {
    event.stopPropagation()
    const url = `${window.location.origin}/post/${post.id}`
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).catch(() => {})
    }
    showToast('Post link copied')
  }

  return (
    <article
      className={`post-card ${hideThreadLink ? 'detail-mode' : 'clickable'}`}
      onClick={handleOpenPost}
    >
      {isReposted && (
        <div className="repost-banner">
          <RepostIcon />
          <span>You reposted</span>
        </div>
      )}

      <div className="post-row">
        <Link
          to={`/profile/${author.handle}`}
          className="avatar"
          style={{ backgroundColor: author.avatarColor }}
          onClick={(e) => e.stopPropagation()}
        >
          {author.initials}
        </Link>

        <div className="post-main">
          <div className="post-header">
            <div className="post-author-line">
              <Link
                to={`/profile/${author.handle}`}
                className="author-name"
                onClick={(e) => e.stopPropagation()}
              >
                {author.name}
              </Link>
              {author.verified && <VerifiedIcon />}
              <Link
                to={`/profile/${author.handle}`}
                className="author-handle"
                onClick={(e) => e.stopPropagation()}
              >
                @{author.handle}
              </Link>
              <span className="dot">·</span>
              <Link
                to={`/post/${post.id}`}
                className="post-time"
                onClick={(e) => e.stopPropagation()}
              >
                {formatRelativeTime(post.createdAt)}
              </Link>
            </div>

            {isOwn && (
              <button
                type="button"
                className="delete-post-btn"
                title="Delete post"
                aria-label="Delete post"
                onClick={(e) => {
                  e.stopPropagation()
                  deletePost(post.id)
                }}
              >
                <TrashIcon />
              </button>
            )}
          </div>

          {post.text && (
            <div className="post-text">
              <RichText text={post.text} />
            </div>
          )}

          {post.media?.type === 'video' && (
            <div className="post-media-wrap">
              <VideoPlayer media={post.media} />
            </div>
          )}

          {post.media?.type === 'image' && (
            <div
              className="post-media-wrap"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={post.media.url}
                alt={post.media.alt || 'Post media'}
                className="post-image"
              />
            </div>
          )}

          {post.poll && (
            <div
              className="poll-box"
              onClick={(e) => e.stopPropagation()}
            >
              {post.poll.options.map((opt) => {
                const pct =
                  totalVotes > 0
                    ? Math.round((opt.votes.length / totalVotes) * 100)
                    : 0
                const picked = userVotedOption === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`poll-option ${picked ? 'picked' : ''}`}
                    onClick={() => votePoll(post.id, opt.id)}
                  >
                    <span
                      className="poll-bar"
                      style={{ width: userVotedOption ? `${pct}%` : '0%' }}
                    />
                    <span className="poll-label">
                      {opt.label}
                      {picked && ' ✓'}
                    </span>
                    {userVotedOption && (
                      <span className="poll-pct">{pct}%</span>
                    )}
                  </button>
                )
              })}
              <div className="poll-meta">
                {totalVotes} {totalVotes === 1 ? 'vote' : 'votes'}
              </div>
            </div>
          )}

          <div className="post-actions" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="action-btn reply"
              onClick={() => navigate(`/post/${post.id}`)}
              aria-label="Reply"
            >
              <ReplyIcon />
              <span>{formatCount(post.replies.length)}</span>
            </button>

            <button
              type="button"
              className={`action-btn repost ${isReposted ? 'active' : ''}`}
              onClick={() => toggleRepost(post.id)}
              aria-label="Repost"
            >
              <RepostIcon />
              <span>{formatCount(post.reposts.length)}</span>
            </button>

            <button
              type="button"
              className={`action-btn like ${isLiked ? 'active' : ''}`}
              onClick={() => toggleLike(post.id)}
              aria-label="Like"
            >
              <HeartIcon active={isLiked} />
              <span>{formatCount(post.likes.length)}</span>
            </button>

            <button
              type="button"
              className={`action-btn bookmark ${isBookmarked ? 'active' : ''}`}
              onClick={() => toggleBookmark(post.id)}
              aria-label="Bookmark"
            >
              <BookmarkIcon active={isBookmarked} size={18} />
            </button>

            <button
              type="button"
              className="action-btn share"
              onClick={handleShare}
              aria-label="Share"
            >
              <ShareIcon />
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
