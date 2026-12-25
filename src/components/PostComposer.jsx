import { useRef, useState } from 'react'
import { useSocial } from '../context/useSocial'
import { FilmIcon, ImageIcon, PollIcon } from './Icons'
import VideoPlayer from './VideoPlayer'

const MAX_CHARS = 280

export default function PostComposer({
  placeholder = "What's happening? Share a video, poll, or thought...",
  defaultAttachmentMode = null,
  onSubmitted,
}) {
  const { currentUser, createPost } = useSocial()
  const [text, setText] = useState('')
  const [attachMode, setAttachMode] = useState(defaultAttachmentMode) // 'video' | 'image' | 'poll' | null
  const [mediaUrl, setMediaUrl] = useState('')
  const [mediaTitle, setMediaTitle] = useState('')
  const [uploadedPreview, setUploadedPreview] = useState(null) // { type, url, title }
  const [pollOptions, setPollOptions] = useState(['', ''])
  const fileInputRef = useRef(null)

  const trimmedText = text.trim()
  const validPollOptions = pollOptions.map((o) => o.trim()).filter(Boolean)
  const hasValidMedia = Boolean(uploadedPreview || mediaUrl.trim())
  const hasValidPoll = attachMode === 'poll' && validPollOptions.length >= 2

  const canSubmit =
    text.length <= MAX_CHARS &&
    (Boolean(trimmedText) || hasValidMedia || hasValidPoll)

  function handleFilePick(type) {
    setAttachMode(type)
    if (fileInputRef.current) {
      fileInputRef.current.accept = type === 'video' ? 'video/*' : 'image/*'
      fileInputRef.current.click()
    }
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0]
    if (!file) return
    const type = file.type.startsWith('video/') ? 'video' : 'image'
    const objectUrl = URL.createObjectURL(file)
    setUploadedPreview({
      type,
      url: objectUrl,
      title: file.name.replace(/\.[^.]+$/, ''),
    })
    setMediaUrl('')
    setAttachMode(type)
    event.target.value = ''
  }

  function clearAttachment() {
    setUploadedPreview(null)
    setMediaUrl('')
    setMediaTitle('')
    setAttachMode(null)
  }

  function handleOptionChange(index, value) {
    setPollOptions((prev) => prev.map((item, i) => (i === index ? value : item)))
  }

  function addPollOption() {
    if (pollOptions.length < 4) {
      setPollOptions((prev) => [...prev, ''])
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!canSubmit) return

    let media = null
    if (uploadedPreview) {
      media = uploadedPreview
    } else if ((attachMode === 'video' || attachMode === 'image') && mediaUrl.trim()) {
      media = {
        type: attachMode,
        url: mediaUrl.trim(),
        title: mediaTitle.trim() || undefined,
        alt: mediaTitle.trim() || 'Shared media',
      }
    }

    let poll = null
    if (hasValidPoll) {
      poll = {
        question: trimmedText || 'Community Poll',
        options: validPollOptions.map((label, idx) => ({
          id: `opt-${Date.now()}-${idx}`,
          label,
          votes: [],
        })),
      }
    }

    createPost({ text, media, poll })
    setText('')
    setPollOptions(['', ''])
    clearAttachment()
    if (onSubmitted) onSubmitted()
  }

  const remaining = MAX_CHARS - text.length

  return (
    <form className="composer" onSubmit={handleSubmit}>
      <div
        className="avatar"
        style={{ backgroundColor: currentUser.avatarColor }}
        aria-hidden="true"
      >
        {currentUser.initials}
      </div>

      <div className="composer-body">
        <textarea
          className="composer-input"
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={placeholder}
          aria-label="Post text"
        />

        {(attachMode === 'video' || attachMode === 'image') && !uploadedPreview && (
          <div className="composer-panel">
            <div className="composer-panel-head">
              <span>
                {attachMode === 'video'
                  ? 'Attach Video (MP4, WebM, YouTube link, or upload file)'
                  : 'Attach Image (URL or upload file)'}
              </span>
              <button
                type="button"
                className="text-btn"
                onClick={clearAttachment}
              >
                Remove
              </button>
            </div>
            <input
              type="url"
              className="composer-field"
              value={mediaUrl}
              onChange={(e) => setMediaUrl(e.target.value)}
              placeholder={
                attachMode === 'video'
                  ? 'Paste video URL (https://...mp4 or youtube.com/...)'
                  : 'Paste image URL (https://...)'
              }
            />
            {attachMode === 'video' && (
              <input
                type="text"
                className="composer-field"
                value={mediaTitle}
                onChange={(e) => setMediaTitle(e.target.value)}
                placeholder="Optional video title"
              />
            )}
          </div>
        )}

        {uploadedPreview && (
          <div className="composer-preview">
            <button
              type="button"
              className="preview-remove"
              onClick={clearAttachment}
            >
              × Remove
            </button>
            {uploadedPreview.type === 'video' ? (
              <VideoPlayer media={uploadedPreview} compact />
            ) : (
              <img
                src={uploadedPreview.url}
                alt={uploadedPreview.title || 'Preview'}
                className="post-image"
              />
            )}
          </div>
        )}

        {attachMode === 'poll' && (
          <div className="composer-panel">
            <div className="composer-panel-head">
              <span>Create Poll</span>
              <button
                type="button"
                className="text-btn"
                onClick={clearAttachment}
              >
                Remove
              </button>
            </div>
            {pollOptions.map((opt, idx) => (
              <input
                key={idx}
                type="text"
                className="composer-field"
                value={opt}
                onChange={(e) => handleOptionChange(idx, e.target.value)}
                placeholder={`Choice ${idx + 1}${idx >= 2 ? ' (optional)' : ''}`}
              />
            ))}
            {pollOptions.length < 4 && (
              <button
                type="button"
                className="text-btn align-start"
                onClick={addPollOption}
              >
                + Add choice
              </button>
            )}
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          hidden
          onChange={handleFileChange}
        />

        <div className="composer-footer">
          <div className="composer-tools">
            <button
              type="button"
              className="icon-tool-btn"
              title="Upload Video File"
              onClick={() => handleFilePick('video')}
            >
              <FilmIcon />
              <span>Video</span>
            </button>
            <button
              type="button"
              className="icon-tool-btn"
              title="Video URL"
              onClick={() =>
                setAttachMode((m) => (m === 'video' && !uploadedPreview ? null : 'video'))
              }
            >
              <span>Video URL</span>
            </button>
            <button
              type="button"
              className="icon-tool-btn"
              title="Upload Image File"
              onClick={() => handleFilePick('image')}
            >
              <ImageIcon />
              <span>Photo</span>
            </button>
            <button
              type="button"
              className="icon-tool-btn"
              title="Add Poll"
              onClick={() =>
                setAttachMode((m) => (m === 'poll' ? null : 'poll'))
              }
            >
              <PollIcon />
              <span>Poll</span>
            </button>
          </div>

          <div className="composer-submit-group">
            <span
              className={
                remaining < 0
                  ? 'char-counter danger'
                  : remaining < 30
                    ? 'char-counter warn'
                    : 'char-counter'
              }
            >
              {remaining}
            </span>
            <button type="submit" className="btn-post" disabled={!canSubmit}>
              Post
            </button>
          </div>
        </div>
      </div>
    </form>
  )
}
