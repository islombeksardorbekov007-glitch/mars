import { useEffect, useRef, useState } from 'react'
import {
  DEFAULT_NOTIFICATIONS,
  DEFAULT_POSTS,
  DEFAULT_USERS,
} from '../data/mockSocialData'
import { SocialContext } from './useSocial'

const STORAGE_KEY = 'marshub_social_v1'
const CURRENT_HANDLE = 'alex_dev'

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return {
        users: DEFAULT_USERS,
        posts: DEFAULT_POSTS,
        notifications: DEFAULT_NOTIFICATIONS,
      }
    }
    const parsed = JSON.parse(raw)
    return {
      users: parsed.users || DEFAULT_USERS,
      posts: Array.isArray(parsed.posts) ? parsed.posts : DEFAULT_POSTS,
      notifications: Array.isArray(parsed.notifications)
        ? parsed.notifications
        : DEFAULT_NOTIFICATIONS,
    }
  } catch {
    return {
      users: DEFAULT_USERS,
      posts: DEFAULT_POSTS,
      notifications: DEFAULT_NOTIFICATIONS,
    }
  }
}

function toggleItem(list, value) {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value]
}

export function SocialProvider({ children }) {
  const [state, setState] = useState(loadInitialState)
  const [toast, setToast] = useState('')
  const toastTimerRef = useRef(null)

  useEffect(() => {
    try {
      // Avoid storing huge base64 or ephemeral blob URLs if quota is tight
      const safePosts = state.posts.map((post) => {
        if (post.media?.url?.startsWith('blob:')) {
          return {
            ...post,
            media: {
              ...post.media,
              url: '',
              offlineBlobNotice: true,
            },
          }
        }
        return post
      })
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          users: state.users,
          posts: safePosts,
          notifications: state.notifications,
        }),
      )
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [state])

  function showToast(message) {
    setToast(message)
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current)
    }
    toastTimerRef.current = setTimeout(() => {
      setToast('')
    }, 2600)
  }

  function createPost({ text, media, poll }) {
    const newPost = {
      id: `p-${Date.now()}`,
      authorHandle: CURRENT_HANDLE,
      createdAt: Date.now(),
      text: text.trim(),
      ...(media ? { media } : {}),
      ...(poll ? { poll } : {}),
      likes: [],
      reposts: [],
      bookmarks: [],
      replies: [],
    }
    setState((prev) => ({
      ...prev,
      posts: [newPost, ...prev.posts],
    }))
    showToast('Post published')
    return newPost
  }

  function deletePost(postId) {
    setState((prev) => ({
      ...prev,
      posts: prev.posts.filter((p) => p.id !== postId),
    }))
    showToast('Post deleted')
  }

  function toggleLike(postId) {
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((p) =>
        p.id === postId
          ? { ...p, likes: toggleItem(p.likes, CURRENT_HANDLE) }
          : p,
      ),
    }))
  }

  function toggleRepost(postId) {
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((p) =>
        p.id === postId
          ? { ...p, reposts: toggleItem(p.reposts, CURRENT_HANDLE) }
          : p,
      ),
    }))
  }

  function toggleBookmark(postId) {
    let added = false
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((p) => {
        if (p.id !== postId) return p
        added = !p.bookmarks.includes(CURRENT_HANDLE)
        return { ...p, bookmarks: toggleItem(p.bookmarks, CURRENT_HANDLE) }
      }),
    }))
    showToast(added ? 'Saved to Bookmarks' : 'Removed from Bookmarks')
  }

  function addReply(postId, text) {
    const trimmed = text.trim()
    if (!trimmed) return
    const reply = {
      id: `r-${Date.now()}`,
      authorHandle: CURRENT_HANDLE,
      createdAt: Date.now(),
      text: trimmed,
    }
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((p) =>
        p.id === postId ? { ...p, replies: [...p.replies, reply] } : p,
      ),
    }))
    showToast('Reply posted')
  }

  function votePoll(postId, optionId) {
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((p) => {
        if (p.id !== postId || !p.poll) return p
        return {
          ...p,
          poll: {
            ...p.poll,
            options: p.poll.options.map((opt) => {
              const withoutUser = opt.votes.filter((h) => h !== CURRENT_HANDLE)
              return opt.id === optionId
                ? { ...opt, votes: [...withoutUser, CURRENT_HANDLE] }
                : { ...opt, votes: withoutUser }
            }),
          },
        }
      }),
    }))
  }

  function toggleFollow(targetHandle) {
    if (targetHandle === CURRENT_HANDLE) return
    setState((prev) => {
      const currentUser = prev.users[CURRENT_HANDLE]
      const targetUser = prev.users[targetHandle]
      if (!currentUser || !targetUser) return prev

      const isFollowing = currentUser.following.includes(targetHandle)
      const nextFollowing = isFollowing
        ? currentUser.following.filter((h) => h !== targetHandle)
        : [...currentUser.following, targetHandle]

      return {
        ...prev,
        users: {
          ...prev.users,
          [CURRENT_HANDLE]: {
            ...currentUser,
            following: nextFollowing,
          },
          [targetHandle]: {
            ...targetUser,
            followers: Math.max(0, targetUser.followers + (isFollowing ? -1 : 1)),
          },
        },
      }
    })
  }

  function updateProfile(updates) {
    setState((prev) => ({
      ...prev,
      users: {
        ...prev.users,
        [CURRENT_HANDLE]: {
          ...prev.users[CURRENT_HANDLE],
          ...updates,
        },
      },
    }))
    showToast('Profile updated')
  }

  function markAllNotificationsRead() {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }))
  }

  function resetDemoData() {
    localStorage.removeItem(STORAGE_KEY)
    setState({
      users: DEFAULT_USERS,
      posts: DEFAULT_POSTS,
      notifications: DEFAULT_NOTIFICATIONS,
    })
    showToast('Demo feed restored')
  }

  const currentUser = state.users[CURRENT_HANDLE]

  return (
    <SocialContext.Provider
      value={{
        users: state.users,
        posts: state.posts,
        notifications: state.notifications,
        currentUser,
        currentHandle: CURRENT_HANDLE,
        toast,
        showToast,
        createPost,
        deletePost,
        toggleLike,
        toggleRepost,
        toggleBookmark,
        addReply,
        votePoll,
        toggleFollow,
        updateProfile,
        markAllNotificationsRead,
        resetDemoData,
      }}
    >
      {children}
    </SocialContext.Provider>
  )
}
