import PostCard from '../components/PostCard'
import { useSocial } from '../context/useSocial'

export default function BookmarksPage() {
  const { posts, currentHandle } = useSocial()
  const bookmarkedPosts = posts.filter((p) =>
    p.bookmarks.includes(currentHandle),
  )

  return (
    <div>
      <header className="feed-header sticky header-row">
        <div>
          <h1 className="header-title">Bookmarks</h1>
          <p className="header-subtitle">@{currentHandle}</p>
        </div>
      </header>

      {bookmarkedPosts.length === 0 ? (
        <div className="empty-state">
          <h3>Save posts for later</h3>
          <p>
            Tap the bookmark icon on any post or video to keep it handy here.
          </p>
        </div>
      ) : (
        <div className="feed-list">
          {bookmarkedPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}
