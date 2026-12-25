import { useState } from 'react'
import PostCard from '../components/PostCard'
import PostComposer from '../components/PostComposer'
import { useSocial } from '../context/useSocial'

const TABS = [
  { id: 'for-you', label: 'For you' },
  { id: 'following', label: 'Following' },
  { id: 'videos', label: 'Videos' },
  { id: 'polls', label: 'Polls' },
]

export default function HomePage() {
  const { posts, currentUser, currentHandle } = useSocial()
  const [activeTab, setActiveTab] = useState('for-you')

  const filteredPosts = posts.filter((post) => {
    if (activeTab === 'following') {
      return (
        post.authorHandle === currentHandle ||
        currentUser.following.includes(post.authorHandle)
      )
    }
    if (activeTab === 'videos') {
      return post.media?.type === 'video'
    }
    if (activeTab === 'polls') {
      return Boolean(post.poll)
    }
    return true
  })

  return (
    <div>
      <header className="feed-header sticky">
        <div className="tabs-bar" role="tablist" aria-label="Home timeline tabs">
          {TABS.map((tab) => (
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
      </header>

      <PostComposer
        defaultAttachmentMode={activeTab === 'videos' ? 'video' : null}
      />

      {filteredPosts.length === 0 ? (
        <div className="empty-state">
          <h3>Nothing here yet</h3>
          <p>
            Follow more accounts or publish a new post with videos, photos, or
            polls.
          </p>
        </div>
      ) : (
        <div className="feed-list">
          {filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}
