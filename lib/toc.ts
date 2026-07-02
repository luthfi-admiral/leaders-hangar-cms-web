import type {PortableTextBlock} from '@portabletext/react'

export type Heading = {id: string; text: string; level: 2 | 3}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

function blockText(block: PortableTextBlock): string {
  const children = (block as {children?: {text?: string}[]}).children || []
  return children
    .map((c) => c.text || '')
    .join('')
    .trim()
}

// Pull H2/H3 headings from the body so the table of contents and the rendered
// heading anchors share the exact same ids.
export function extractHeadings(blocks?: PortableTextBlock[]): Heading[] {
  if (!blocks) return []
  const out: Heading[] = []
  for (const block of blocks) {
    if ((block as {_type?: string})._type !== 'block') continue
    const style = (block as {style?: string}).style
    if (style !== 'h2' && style !== 'h3') continue
    const text = blockText(block)
    if (!text) continue
    out.push({id: slugify(text), text, level: style === 'h2' ? 2 : 3})
  }
  return out
}

export function headingId(value: unknown): string {
  return slugify(blockText(value as PortableTextBlock))
}
