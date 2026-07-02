'use client'

import {useEffect, useState} from 'react'
import type {Heading} from '@/lib/toc'

export default function Toc({headings}: {headings: Heading[]}) {
  const [active, setActive] = useState('')

  useEffect(() => {
    if (headings.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      {rootMargin: '0px 0px -70% 0px', threshold: 0},
    )
    for (const h of headings) {
      const el = document.getElementById(h.id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [headings])

  if (headings.length < 2) return null

  return (
    <nav className="toc" aria-label="On this page">
      <p className="toc-label">On this page</p>
      <ul>
        {headings.map((h) => (
          <li key={h.id} className={`toc-l${h.level}${active === h.id ? ' is-active' : ''}`}>
            <a href={`#${h.id}`}>{h.text}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
