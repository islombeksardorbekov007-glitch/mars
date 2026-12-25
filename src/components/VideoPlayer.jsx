import { useEffect, useRef, useState } from 'react'
import { extractYoutubeId } from '../data/mockSocialData'
import { PauseIcon, PlayIcon } from './Icons'

function FallbackCanvasPlayer({ title, duration, palette }) {
  const canvasRef = useRef(null)
  const progressBarRef = useRef(null)
  const [playing, setPlaying] = useState(true)
  const frameRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0
    const [c1, c2, c3] = palette || ['#1d9bf0', '#090d16', '#38bdf8']

    function renderFrame() {
      const t = frameRef.current
      const w = canvas.width
      const h = canvas.height

      const grad = ctx.createLinearGradient(0, 0, w, h)
      grad.addColorStop(0, c2)
      grad.addColorStop(1, c1)
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, w, h)

      for (let i = 0; i < 4; i++) {
        ctx.beginPath()
        ctx.strokeStyle = i % 2 === 0 ? c3 : 'rgba(255,255,255,0.22)'
        ctx.lineWidth = 2.5
        const radius = 36 + i * 28 + Math.sin(t + i) * 10
        ctx.arc(
          w * 0.5 + Math.cos(t * 0.7 + i) * 40,
          h * 0.48 + Math.sin(t * 0.9 + i) * 20,
          radius,
          0,
          Math.PI * 2,
        )
        ctx.stroke()
      }

      ctx.fillStyle = 'rgba(255,255,255,0.75)'
      for (let b = 0; b < 24; b++) {
        const barH = 10 + Math.abs(Math.sin(t * 2 + b * 0.45)) * 42
        ctx.fillRect(36 + b * 24, h - 42 - barH, 10, barH)
      }

      if (progressBarRef.current) {
        const pct = Math.round(((frameRef.current % 15) / 15) * 100)
        progressBarRef.current.style.width = `${pct}%`
      }
    }

    function tick() {
      frameRef.current += 0.03
      renderFrame()
      rafId = requestAnimationFrame(tick)
    }

    renderFrame()
    if (playing) {
      rafId = requestAnimationFrame(tick)
    }

    return () => cancelAnimationFrame(rafId)
  }, [playing, palette])

  return (
    <div
      className="video-fallback"
      onClick={(e) => {
        e.stopPropagation()
        setPlaying((prev) => !prev)
      }}
    >
      <canvas ref={canvasRef} width={640} height={360} className="video-canvas" />
      <div className="video-overlay-top">
        <span className="video-badge">VIDEO · {duration || '0:15'}</span>
        {title && <span className="video-title-chip">{title}</span>}
      </div>
      <div className="video-controls-bar">
        <button
          type="button"
          className="video-play-btn"
          aria-label={playing ? 'Pause video' : 'Play video'}
        >
          {playing ? <PauseIcon /> : <PlayIcon />}
        </button>
        <div className="video-progress-track">
          <div ref={progressBarRef} className="video-progress-fill" />
        </div>
      </div>
    </div>
  )
}

export default function VideoPlayer({ media, compact = false }) {
  const [failed, setFailed] = useState(false)
  const youtubeId = extractYoutubeId(media?.url)

  if (media?.offlineBlobNotice) {
    return (
      <div
        className={`video-shell ${compact ? 'compact' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <FallbackCanvasPlayer
          title={media.title || 'Local clip'}
          duration={media.duration || '0:15'}
          palette={media.palette}
        />
      </div>
    )
  }

  if (youtubeId) {
    return (
      <div
        className={`video-shell ${compact ? 'compact' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <iframe
          className="video-iframe"
          src={`https://www.youtube.com/embed/${youtubeId}`}
          title={media.title || 'Embedded video'}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    )
  }

  if (failed || !media?.url) {
    return (
      <div
        className={`video-shell ${compact ? 'compact' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <FallbackCanvasPlayer
          title={media?.title || 'Clip Preview'}
          duration={media?.duration}
          palette={media?.palette}
        />
      </div>
    )
  }

  return (
    <div
      className={`video-shell ${compact ? 'compact' : ''}`}
      onClick={(e) => e.stopPropagation()}
    >
      <video
        className="video-element"
        src={media.url}
        controls
        playsInline
        loop
        preload="metadata"
        onError={() => setFailed(true)}
      />
      {media.title && <div className="video-caption">{media.title}</div>}
    </div>
  )
}
