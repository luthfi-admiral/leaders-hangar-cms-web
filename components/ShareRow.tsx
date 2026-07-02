'use client'

import {useState} from 'react'

export default function ShareRow() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // clipboard unavailable; no-op
    }
  }

  const shareLinkedIn = () => {
    const url = encodeURIComponent(window.location.href)
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank', 'noopener')
  }

  return (
    <div className="share-row" role="group" aria-label="Share this article">
      <span className="share-label">Share</span>
      <button type="button" className="share-btn" onClick={shareLinkedIn} aria-label="Share on LinkedIn">
        LinkedIn
      </button>
      <button type="button" className="share-btn" onClick={copy} aria-label={copied ? 'Link copied' : 'Copy link to clipboard'}>
        {copied ? 'Copied!' : 'Copy link'}
      </button>
    </div>
  )
}
