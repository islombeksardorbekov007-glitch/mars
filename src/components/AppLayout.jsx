import { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useSocial } from '../context/useSocial'
import { extractHashtags, formatCount } from '../data/mockSocialData'
import {
  BellIcon,
  BookmarkIcon,
  BrandIcon,
  HomeIcon,
  SearchIcon,
  UserIcon,
  VerifiedIcon,
  VideoIcon,
} from './Icons'
import PostComposer from './PostComposer'

export default function AppLayout() {
  const navigate = useNavigate()
  const {
    posts,
    users,
    currentUser,
    currentHandle,
    notifications,
    toggleFollow,
    toast,
  } = useSocial()

  const [searchTerm, setSearchTerm] = useState('')
  const [composeModalOpen, setComposeModalOpen] = useState(false)

  const unreadCount = notifications.filter((n) => !n.read).length
  const trendingTags = extractHashtags(posts).slice(0, 5)
  const suggestedUsers = Object.values(users).filter(
    (u) => u.handle !== currentHandle,
  )

  function handleSearchSubmit(event) {
    event.preventDefault()
    const trimmed = searchTerm.trim()
    navigate(trimmed ? `/explore?q=${encodeURIComponent(trimmed)}` : '/explore')
  }

  return (
    <div className="x-layout">
      <aside className="left-sidebar">
        <div className="left-sidebar-inner">
          <Link to="/" className="x-brand" aria-label="MarsHub Home">
            <BrandIcon size={28} />
          </Link>

          <nav className="x-nav" aria-label="Primary">
            <NavLink to="/" end className="x-nav-item">
              {({ isActive }) => (
                <>
                  <HomeIcon active={isActive} />
                  <span>Home</span>
                </>
              )}
            </NavLink>

            <NavLink to="/explore" className="x-nav-item">
              <SearchIcon />
              <span>Explore</span>
            </NavLink>

            <NavLink to="/videos" className="x-nav-item">
              {({ isActive }) => (
                <>
                  <VideoIcon active={isActive} />
                  <span>Videos</span>
                </>
              )}
            </NavLink>

            <NavLink to="/notifications" className="x-nav-item">
              {({ isActive }) => (
                <>
                  <span className="nav-icon-badge-wrap">
                    <BellIcon active={isActive} />
                    {unreadCount > 0 && (
                      <span className="nav-badge">{unreadCount}</span>
                    )}
                  </span>
                  <span>Notifications</span>
                </>
              )}
            </NavLink>

            <NavLink to="/bookmarks" className="x-nav-item">
              {({ isActive }) => (
                <>
                  <BookmarkIcon active={isActive} size={24} />
                  <span>Bookmarks</span>
                </>
              )}
            </NavLink>

            <NavLink to={`/profile/${currentHandle}`} className="x-nav-item">
              {({ isActive }) => (
                <>
                  <UserIcon active={isActive} />
                  <span>Profile</span>
                </>
              )}
            </NavLink>
          </nav>

          <button
            type="button"
            className="sidebar-post-btn"
            onClick={() => setComposeModalOpen(true)}
          >
            <span className="btn-label-full">Post</span>
            <span className="btn-label-short">+</span>
          </button>

          <Link to={`/profile/${currentHandle}`} className="sidebar-user-pill">
            <div
              className="avatar sm"
              style={{ backgroundColor: currentUser.avatarColor }}
            >
              {currentUser.initials}
            </div>
            <div className="sidebar-user-meta">
              <div className="sidebar-user-name">
                <span>{currentUser.name}</span>
                {currentUser.verified && <VerifiedIcon />}
              </div>
              <div className="sidebar-user-handle">@{currentUser.handle}</div>
            </div>
          </Link>
        </div>
      </aside>

      <main className="center-feed">
        <Outlet />
      </main>

      <aside className="right-sidebar">
        <form className="right-search" onSubmit={handleSearchSubmit}>
          <SearchIcon />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search posts, videos, #tags"
            aria-label="Search social feed"
          />
        </form>

        <section className="side-card">
          <h2>What&apos;s happening</h2>
          <div className="trend-list">
            {trendingTags.map((item) => (
              <Link
                key={item.tag}
                to={`/explore?q=${encodeURIComponent(item.tag)}`}
                className="trend-item"
              >
                <span className="trend-meta">Trending</span>
                <span className="trend-tag">{item.tag}</span>
                <span className="trend-meta">
                  {item.count} {item.count === 1 ? 'post' : 'posts'}
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="side-card">
          <h2>Who to follow</h2>
          <div className="follow-list">
            {suggestedUsers.map((user) => {
              const isFollowing = currentUser.following.includes(user.handle)
              return (
                <div key={user.handle} className="follow-row">
                  <Link
                    to={`/profile/${user.handle}`}
                    className="follow-user-link"
                  >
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
                      <div className="follow-handle">
                        @{user.handle} · {formatCount(user.followers)}
                      </div>
                    </div>
                  </Link>
                  <button
                    type="button"
                    className={
                      isFollowing ? 'follow-btn following' : 'follow-btn'
                    }
                    onClick={() => toggleFollow(user.handle)}
                  >
                    {isFollowing ? 'Following' : 'Follow'}
                  </button>
                </div>
              )
            })}
          </div>
        </section>
      </aside>

      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        <NavLink to="/" end className="mobile-nav-link">
          {({ isActive }) => <HomeIcon active={isActive} />}
        </NavLink>
        <NavLink to="/explore" className="mobile-nav-link">
          <SearchIcon />
        </NavLink>
        <NavLink to="/videos" className="mobile-nav-link">
          {({ isActive }) => <VideoIcon active={isActive} />}
        </NavLink>
        <NavLink to="/notifications" className="mobile-nav-link">
          {({ isActive }) => (
            <span className="nav-icon-badge-wrap">
              <BellIcon active={isActive} />
              {unreadCount > 0 && <span className="nav-badge">{unreadCount}</span>}
            </span>
          )}
        </NavLink>
        <NavLink to={`/profile/${currentHandle}`} className="mobile-nav-link">
          {({ isActive }) => <UserIcon active={isActive} />}
        </NavLink>
      </nav>

      {composeModalOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setComposeModalOpen(false)}
        >
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>New Post</h2>
              <button
                type="button"
                className="modal-close"
                onClick={() => setComposeModalOpen(false)}
                aria-label="Close"
              >
                ×
              </button>
            </div>
            <PostComposer onSubmitted={() => setComposeModalOpen(false)} />
          </div>
        </div>
      )}

      {toast && <div className="toast-banner">{toast}</div>}
    </div>
  )
}
