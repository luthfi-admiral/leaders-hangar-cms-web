import type {PortableTextBlock} from '@portabletext/react'

// Estimate read time from the body when an editor leaves the field blank.
export function estimateReadTime(blocks?: PortableTextBlock[]): number {
  if (!blocks) return 1
  let words = 0
  for (const block of blocks) {
    if ((block as {_type?: string})._type !== 'block') continue
    const children = (block as {children?: {text?: string}[]}).children || []
    const text = children.map((c) => c.text || '').join(' ')
    words += text.split(/\s+/).filter(Boolean).length
  }
  return Math.max(1, Math.round(words / 200))
}
