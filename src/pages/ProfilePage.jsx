import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeftIcon, VerifiedIcon } from '../components/Icons'
import PostCard from '../components/PostCard'
import { useSocial } from '../context/useSocial'
import { formatCount } from '../data/mockSocialData'

const PROFILE_TABS = [
  { id: 'posts', label: 'Posts' },
  { id: 'media', label: 'Videos & Media' },
  { id: 'likes', label: 'Likes' },
]

export default function ProfilePage() {
  const { handle } = useParams()
  const navigate = useNavigate()
  const {
    users,
    posts,
    currentUser,
    currentHandle,
    toggleFollow,
    updateProfile,
    resetDemoData,
  } = useSocial()

  const [activeTab, setActiveTab] = useState('posts')
  const [editing, setEditing] = useState(false)
  const [draftName, setDraftName] = useState('')
  const [draftBio, setDraftBio] = useState('')
  const [draftLocation, setDraftLocation] = useState('')

  const user = handle ? users[handle] : undefined

  if (!user) {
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
          <h1 className="header-title">Profile</h1>
        </header>
        <div className="empty-state">
          <h3>@{handle} does not exist</h3>
          <p>
            No account matched dynamic route <code>/profile/{handle}</code>.
          </p>
          <Link to="/" className="btn-post inline-link">
            Return Home
          </Link>
        </div>
      </div>
    )
  }

  const isOwn = user.handle === currentHandle
  const isFollowing = currentUser.following.includes(user.handle)

  const userPosts = posts.filter((p) => p.authorHandle === user.handle)
  const tabPosts =
    activeTab === 'posts'
      ? userPosts
      : activeTab === 'media'
        ? userPosts.filter((p) => Boolean(p.media))
        : posts.filter((p) => p.likes.includes(user.handle))

  function openEdit() {
    setDraftName(user.name)
    setDraftBio(user.bio)
    setDraftLocation(user.location || '')
    setEditing(true)
  }

  function saveEdit(event) {
    event.preventDefault()
    updateProfile({
      name: draftName.trim() || user.name,
      bio: draftBio.trim(),
      location: draftLocation.trim(),
    })
    setEditing(false)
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
          <h1 className="header-title">{user.name}</h1>
          <p className="header-subtitle">{userPosts.length} posts</p>
        </div>
      </header>

      <div
        className="profile-banner"
        style={{
          background: `linear-gradient(135deg, ${user.avatarColor}66, #0f172a)`,
        }}
      />

      <section className="profile-info">
        <div className="profile-avatar-row">
          <div
            className="avatar xl"
            style={{ backgroundColor: user.avatarColor }}
          >
            {user.initials}
          </div>

          <div className="profile-actions">
            {isOwn ? (
              <>
                <button
                  type="button"
                  className="follow-btn following"
                  onClick={openEdit}
                >
                  Edit profile
                </button>
                <button
                  type="button"
                  className="text-btn"
                  onClick={resetDemoData}
                >
                  Reset demo
                </button>
              </>
            ) : (
              <button
                type="button"
                className={isFollowing ? 'follow-btn following' : 'follow-btn'}
                onClick={() => toggleFollow(user.handle)}
              >
                {isFollowing ? 'Following' : 'Follow'}
              </button>
            )}
          </div>
        </div>

        <div className="profile-name-row">
          <h2>{user.name}</h2>
          {user.verified && <VerifiedIcon />}
        </div>
        <div className="author-handle">@{user.handle}</div>
        {user.bio && <p className="profile-bio">{user.bio}</p>}

        <div className="profile-meta">
          {user.location && <span>{user.location}</span>}
          <span>Joined {user.joined}</span>
        </div>

        <div className="profile-stats">
          <span>
            <strong>{user.following.length}</strong> Following
          </span>
          <span>
            <strong>{formatCount(user.followers)}</strong> Followers
          </span>
        </div>
      </section>

      {editing && (
        <form className="edit-profile-box" onSubmit={saveEdit}>
          <label>
            Name
            <input
              type="text"
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
            />
          </label>
          <label>
            Bio
            <textarea
              rows={2}
              value={draftBio}
              onChange={(e) => setDraftBio(e.target.value)}
            />
          </label>
          <label>
            Location
            <input
              type="text"
              value={draftLocation}
              onChange={(e) => setDraftLocation(e.target.value)}
            />
          </label>
          <div className="actions">
            <button type="submit" className="btn-post small">
              Save
            </button>
            <button
              type="button"
              className="text-btn"
              onClick={() => setEditing(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="tabs-bar border-top" role="tablist">
        {PROFILE_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {tabPosts.length === 0 ? (
        <div className="empty-state">
          <h3>No posts in this tab yet</h3>
        </div>
      ) : (
        <div className="feed-list">
          {tabPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}
