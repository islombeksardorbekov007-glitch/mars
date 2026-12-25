import { useState } from 'react'
import { Link } from 'react-router-dom'
import PostCard from '../components/PostCard'
import PostComposer from '../components/PostComposer'
import VideoPlayer from '../components/VideoPlayer'
import { useSocial } from '../context/useSocial'
import { formatRelativeTime } from '../data/mockSocialData'

export default function VideosPage() {
  const { posts, users } = useSocial()
  const [viewMode, setViewMode] = useState('stream') // 'stream' | 'grid'
  const [showUpload, setShowUpload] = useState(false)

  const videoPosts = posts.filter((post) => post.media?.type === 'video')

  return (
    <div>
      <header className="feed-header sticky header-row">
        <div>
          <h1 className="header-title">Videos</h1>
          <p className="header-subtitle">
            {videoPosts.length} {videoPosts.length === 1 ? 'clip' : 'clips'} in
            feed
          </p>
        </div>

        <div className="header-actions">
          <div className="segmented">
            <button
              type="button"
              className={viewMode === 'stream' ? 'active' : ''}
              onClick={() => setViewMode('stream')}
            >
              Stream
            </button>
            <button
              type="button"
              className={viewMode === 'grid' ? 'active' : ''}
              onClick={() => setViewMode('grid')}
            >
              Grid
            </button>
          </div>
          <button
            type="button"
            className="btn-post small"
            onClick={() => setShowUpload((s) => !s)}
          >
            {showUpload ? 'Close' : '+ Upload Video'}
          </button>
        </div>
      </header>

      {showUpload && (
        <PostComposer
          placeholder="Describe your video clip..."
          defaultAttachmentMode="video"
          onSubmitted={() => setShowUpload(false)}
        />
      )}

      {videoPosts.length === 0 ? (
        <div className="empty-state">
          <h3>No videos yet</h3>
          <p>Upload a video file or paste a video URL to start the feed.</p>
        </div>
      ) : viewMode === 'stream' ? (
        <div className="feed-list">
          {videoPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="video-grid">
          {videoPosts.map((post) => {
            const author = users[post.authorHandle]
            return (
              <div key={post.id} className="video-grid-card">
                <VideoPlayer media={post.media} compact />
                <div className="video-grid-meta">
                  <Link
                    to={`/post/${post.id}`}
                    className="video-grid-title"
                  >
                    {post.media.title || post.text || 'Untitled clip'}
                  </Link>
                  <div className="video-grid-author">
                    <Link to={`/profile/${post.authorHandle}`}>
                      @{author?.handle || post.authorHandle}
                    </Link>
                    <span>·</span>
                    <span>{formatRelativeTime(post.createdAt)}</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
