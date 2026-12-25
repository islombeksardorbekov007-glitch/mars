import { Link } from 'react-router-dom'

const TOKEN_REGEX = /(#[a-zA-Z0-9_]+|@[a-zA-Z0-9_]+)/g

export default function RichText({ text }) {
  const parts = text.split(TOKEN_REGEX)

  return (
    <span>
      {parts.map((part, index) => {
        if (part.startsWith('#')) {
          return (
            <Link
              key={index}
              to={`/explore?q=${encodeURIComponent(part)}`}
              className="rich-link"
              onClick={(e) => e.stopPropagation()}
            >
              {part}
            </Link>
          )
        }
        if (part.startsWith('@')) {
          const handle = part.slice(1)
          return (
            <Link
              key={index}
              to={`/profile/${encodeURIComponent(handle)}`}
              className="rich-link"
              onClick={(e) => e.stopPropagation()}
            >
              {part}
            </Link>
          )
        }
        return <span key={index}>{part}</span>
      })}
    </span>
  )
}
