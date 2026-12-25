import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { SearchIcon, VerifiedIcon } from '../components/Icons'
import PostCard from '../components/PostCard'
import { useSocial } from '../context/useSocial'
import { extractHashtags } from '../data/mockSocialData'

const MEDIA_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'video', label: 'Videos' },
  { id: 'image', label: 'Photos' },
  { id: 'poll', label: 'Polls' },
]

export default function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { posts, users, currentUser, currentHandle, toggleFollow } =
    useSocial()
  const [mediaFilter, setMediaFilter] = useState('all')

  const query = searchParams.get('q') || ''
  const normalized = query.trim().toLowerCase()
  const hashtags = extractHashtags(posts)

  const matchingUsers = normalized
    ? Object.values(users).filter(
        (u) =>
          u.name.toLowerCase().includes(normalized) ||
          u.handle.toLowerCase().includes(normalized) ||
          u.bio.toLowerCase().includes(normalized),
      )
    : []

  const matchingPosts = posts.filter((post) => {
    if (mediaFilter === 'video' && post.media?.type !== 'video') return false
    if (mediaFilter === 'image' && post.media?.type !== 'image') return false
    if (mediaFilter === 'poll' && !post.poll) return false

    if (!normalized) return true
    const author = users[post.authorHandle]
    return (
      post.text.toLowerCase().includes(normalized) ||
      post.media?.title?.toLowerCase().includes(normalized) ||
      author?.name.toLowerCase().includes(normalized) ||
      post.authorHandle.toLowerCase().includes(normalized)
    )
  })

  function updateQuery(next) {
    if (next) {
      setSearchParams({ q: next })
    } else {
      setSearchParams({})
    }
  }

  return (
    <div>
      <header className="feed-header sticky explore-header">
        <div className="explore-search-bar">
          <SearchIcon />
          <input
            type="search"
            value={query}
            onChange={(e) => updateQuery(e.target.value)}
            placeholder="Search posts, videos, people, or #tags..."
            aria-label="Explore search"
          />
          {query && (
            <button
              type="button"
              className="text-btn"
              onClick={() => updateQuery('')}
            >
              Clear
            </button>
          )}
        </div>

        <div className="filter-chips">
          {MEDIA_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`chip-btn ${mediaFilter === f.id ? 'active' : ''}`}
              onClick={() => setMediaFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </header>

      {!normalized && hashtags.length > 0 && (
        <section className="explore-tags-bar">
          {hashtags.map((item) => (
            <button
              key={item.tag}
              type="button"
              className="tag-pill"
              onClick={() => updateQuery(item.tag)}
            >
              <span>{item.tag}</span>
              <small>{item.count}</small>
            </button>
          ))}
        </section>
      )}

      {matchingUsers.length > 0 && (
        <section className="people-results">
          <div className="section-label">People</div>
          {matchingUsers.map((user) => {
            const isFollowing = currentUser.following.includes(user.handle)
            return (
              <div key={user.handle} className="follow-row padded">
                <Link to={`/profile/${user.handle}`} className="follow-user-link">
                  <div
                    className="avatar sm"
                    style={{ backgroundColor: user.avatarColor }}
                  >
                    {user.initials}
                  </div>
                  <div className="follow-user-text">
                    <div className="follow-name">
                      <span>{user.name}</span>
                      {user.verified && <VerifiedIcon />}
                    </div>
                    <div className="follow-handle">@{user.handle}</div>
                  </div>
                </Link>
                {user.handle !== currentHandle && (
                  <button
                    type="button"
                    className={
                      isFollowing ? 'follow-btn following' : 'follow-btn'
                    }
                    onClick={() => toggleFollow(user.handle)}
                  >
                    {isFollowing ? 'Following' : 'Follow'}
                  </button>
                )}
              </div>
            )
          })}
        </section>
      )}

      {matchingPosts.length === 0 ? (
        <div className="empty-state">
          <h3>No matching posts</h3>
          <p>Try another keyword, hashtag, or media filter.</p>
        </div>
      ) : (
        <div className="feed-list">
          {matchingPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}
