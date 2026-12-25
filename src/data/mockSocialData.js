export const DEFAULT_USERS = {
  alex_dev: {
    handle: 'alex_dev',
    name: 'Alex Rivera',
    avatarColor: '#1d9bf0',
    initials: 'AR',
    verified: true,
    bio: 'Building fast web apps, interactive feeds & space telemetry UIs. Sharing demos and short clips.',
    location: 'San Francisco, CA',
    joined: 'March 2023',
    followers: 1240,
    following: ['mars_ops', 'ui_craft'],
  },
  mars_ops: {
    handle: 'mars_ops',
    name: 'Mars Operations',
    avatarColor: '#f97316',
    initials: 'MO',
    verified: true,
    bio: 'Daily clips from orbital relays, rover cameras, and propulsion tests.',
    location: 'Jezero Crater',
    joined: 'January 2021',
    followers: 48200,
    following: ['alex_dev'],
  },
  ui_craft: {
    handle: 'ui_craft',
    name: 'Maya Lin',
    avatarColor: '#a855f7',
    initials: 'ML',
    verified: true,
    bio: 'Motion systems, CSS architecture & micro-interactions. Posting video breakdowns.',
    location: 'Tokyo, JP',
    joined: 'July 2022',
    followers: 19450,
    following: ['alex_dev', 'dev_daily'],
  },
  dev_daily: {
    handle: 'dev_daily',
    name: 'Samir Patel',
    avatarColor: '#10b981',
    initials: 'SP',
    verified: false,
    bio: 'React, Vite, polls, hot takes, and late-night shipping logs.',
    location: 'London, UK',
    joined: 'October 2020',
    followers: 8310,
    following: ['ui_craft'],
  },
}

const SVG_POSTER_1 =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
  <defs>
    <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="55%" stop-color="#1e293b"/>
      <stop offset="100%" stop-color="#431407"/>
    </linearGradient>
    <radialGradient id="sun" cx="72%" cy="34%" r="35%">
      <stop offset="0%" stop-color="#fb923c" stop-opacity="0.95"/>
      <stop offset="60%" stop-color="#ea580c" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#ea580c" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="800" height="450" fill="url(#g1)"/>
  <rect width="800" height="450" fill="url(#sun)"/>
  <circle cx="576" cy="153" r="54" fill="#fdba74"/>
  <path d="M0 320 Q 180 265 360 310 T 800 290 L 800 450 L 0 450 Z" fill="#7c2d12"/>
  <path d="M0 365 Q 240 330 490 375 T 800 355 L 800 450 L 0 450 Z" fill="#431407"/>
  <text x="40" y="64" fill="#f8fafc" font-family="system-ui,sans-serif" font-size="24" font-weight="700">SOL 1420 · JEZERO RIDGE</text>
  <text x="40" y="96" fill="#cbd5e1" font-family="monospace" font-size="16">CAM_04 · 60FPS TELEMETRY</text>
</svg>`)

const now = Date.now()

export const DEFAULT_POSTS = [
  {
    id: 'p-101',
    authorHandle: 'mars_ops',
    createdAt: now - 1000 * 60 * 35,
    text: 'Fresh thermal & horizon test clip from the ridge! Notice how smooth the stabilization holds during crosswinds. #Mars #SpaceVideo #Telemetry',
    media: {
      type: 'video',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      title: 'Orbital & Surface Burn Test',
      duration: '0:15',
      palette: ['#f97316', '#0f172a', '#fb923c'],
    },
    likes: ['alex_dev', 'ui_craft'],
    reposts: ['alex_dev'],
    bookmarks: ['alex_dev'],
    replies: [
      {
        id: 'r-1',
        authorHandle: 'ui_craft',
        createdAt: now - 1000 * 60 * 20,
        text: 'That lighting transition is unreal. Are you streaming this at 60fps?',
      },
      {
        id: 'r-2',
        authorHandle: 'mars_ops',
        createdAt: now - 1000 * 60 * 12,
        text: 'Yep! Captured at 60fps and compressed on-board before relay.',
      },
    ],
  },
  {
    id: 'p-102',
    authorHandle: 'ui_craft',
    createdAt: now - 1000 * 60 * 60 * 2,
    text: 'Prototype clip for our new video-first social card layout. Instant play/pause, clean typography, and zero layout shift. Thoughts? #Design #React #WebDev',
    media: {
      type: 'video',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
      title: 'Motion System Reel',
      duration: '0:15',
      palette: ['#a855f7', '#09090b', '#38bdf8'],
    },
    likes: ['alex_dev', 'dev_daily', 'mars_ops'],
    reposts: ['dev_daily'],
    bookmarks: [],
    replies: [
      {
        id: 'r-3',
        authorHandle: 'alex_dev',
        createdAt: now - 1000 * 60 * 60,
        text: 'Love the spacing and contrast on the action bar!',
      },
    ],
  },
  {
    id: 'p-103',
    authorHandle: 'dev_daily',
    createdAt: now - 1000 * 60 * 60 * 5,
    text: 'Quick community poll: what kind of content keeps you scrolling the longest? #Poll #Community',
    poll: {
      question: 'Favorite feed format?',
      options: [
        { id: 'opt-1', label: 'Short Videos & Clips', votes: ['mars_ops', 'ui_craft'] },
        { id: 'opt-2', label: 'Dev Threads & Tips', votes: ['alex_dev'] },
        { id: 'opt-3', label: 'Polls & Discussions', votes: [] },
        { id: 'opt-4', label: 'Design Showcases', votes: [] },
      ],
    },
    likes: ['ui_craft'],
    reposts: [],
    bookmarks: [],
    replies: [],
  },
  {
    id: 'p-104',
    authorHandle: 'mars_ops',
    createdAt: now - 1000 * 60 * 60 * 9,
    text: 'Sunset panorama snapshot captured right before switching the relay to low-power mode. #Panorama #Mars',
    media: {
      type: 'image',
      url: SVG_POSTER_1,
      alt: 'Jezero Ridge Sunset Panorama',
    },
    likes: ['alex_dev', 'ui_craft', 'dev_daily'],
    reposts: ['ui_craft'],
    bookmarks: ['alex_dev'],
    replies: [],
  },
  {
    id: 'p-105',
    authorHandle: 'alex_dev',
    createdAt: now - 1000 * 60 * 60 * 14,
    text: 'Just wired up dynamic routes (/post/:id and /profile/:handle) plus a dedicated /videos feed! You can upload local videos, paste links, or post interactive polls. #ReactRouter #Vite',
    media: {
      type: 'video',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
      title: 'Live Feed Demo Clip',
      duration: '1:00',
      palette: ['#1d9bf0', '#020617', '#22d3ee'],
    },
    likes: ['mars_ops', 'dev_daily'],
    reposts: [],
    bookmarks: [],
    replies: [],
  },
]

export const DEFAULT_NOTIFICATIONS = [
  {
    id: 'n-1',
    type: 'like',
    actorHandle: 'mars_ops',
    postId: 'p-105',
    createdAt: now - 1000 * 60 * 25,
    read: false,
  },
  {
    id: 'n-2',
    type: 'reply',
    actorHandle: 'ui_craft',
    postId: 'p-102',
    createdAt: now - 1000 * 60 * 80,
    read: false,
  },
  {
    id: 'n-3',
    type: 'follow',
    actorHandle: 'mars_ops',
    createdAt: now - 1000 * 60 * 60 * 4,
    read: true,
  },
]

export function formatRelativeTime(timestamp) {
  const diffSec = Math.max(1, Math.floor((Date.now() - timestamp) / 1000))
  if (diffSec < 60) return `${diffSec}s`
  const diffMin = Math.floor(diffSec / 60)
  if (diffMin < 60) return `${diffMin}m`
  const diffHr = Math.floor(diffMin / 60)
  if (diffHr < 24) return `${diffHr}h`
  const diffDay = Math.floor(diffHr / 24)
  if (diffDay < 7) return `${diffDay}d`
  return new Date(timestamp).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
  })
}

export function formatCount(num) {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`
  return String(num)
}

export function extractYoutubeId(url) {
  if (!url) return null
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
  )
  return match ? match[1] : null
}

export function extractHashtags(posts) {
  const counts = new Map()
  for (const post of posts) {
    const tags = post.text.match(/#[a-zA-Z0-9_]+/g) || []
    for (const raw of tags) {
      const key = raw.toLowerCase()
      const existing = counts.get(key)
      if (existing) {
        existing.count += 1
      } else {
        counts.set(key, { tag: raw, count: 1 })
      }
    }
  }
  return Array.from(counts.values()).sort((a, b) => b.count - a.count)
}
