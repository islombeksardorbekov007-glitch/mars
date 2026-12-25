import { Link } from 'react-router-dom'
import { HeartIcon, ReplyIcon, UserIcon } from '../components/Icons'
import { useSocial } from '../context/useSocial'
import { formatRelativeTime } from '../data/mockSocialData'

export default function NotificationsPage() {
  const { notifications, users, markAllNotificationsRead } = useSocial()

  return (
    <div>
      <header className="feed-header sticky header-row">
        <h1 className="header-title">Notifications</h1>
        <button
          type="button"
          className="text-btn"
          onClick={markAllNotificationsRead}
        >
          Mark all read
        </button>
      </header>

      <div className="feed-list">
        {notifications.map((item) => {
          const actor = users[item.actorHandle]
          const targetUrl = item.postId
            ? `/post/${item.postId}`
            : `/profile/${item.actorHandle}`

          return (
            <Link
              key={item.id}
              to={targetUrl}
              className={`notification-row ${item.read ? '' : 'unread'}`}
            >
              <div className={`notif-icon ${item.type}`}>
                {item.type === 'like' && <HeartIcon active />}
                {item.type === 'reply' && <ReplyIcon />}
                {item.type === 'follow' && <UserIcon active />}
              </div>

              <div className="notif-body">
                <div className="notif-headline">
                  <strong>{actor?.name || item.actorHandle}</strong>{' '}
                  <span>
                    {item.type === 'like' && 'liked your post'}
                    {item.type === 'reply' && 'replied to a thread'}
                    {item.type === 'follow' && 'started following you'}
                  </span>
                  <span className="dot">·</span>
                  <span className="post-time">
                    {formatRelativeTime(item.createdAt)}
                  </span>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
