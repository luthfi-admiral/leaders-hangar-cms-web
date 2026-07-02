import {urlFor} from '@/sanity/image'

type Props = {
  name: string
  role?: string
  photo?: unknown
  date?: string
  readTime?: number
}

function formatDate(d?: string) {
  if (!d) return undefined
  try {
    return new Date(d).toLocaleDateString('en-GB', {day: 'numeric', month: 'long', year: 'numeric'})
  } catch {
    return d
  }
}

export default function AuthorByline({name, role, photo, date, readTime}: Props) {
  const avatar = photo ? urlFor(photo as never).width(96).height(96).fit('crop').url() : null
  const formatted = formatDate(date)

  return (
    <div className="byline">
      {avatar ? (
        <img className="byline-avatar" src={avatar} alt={`${name}'s avatar`} />
      ) : (
        <span className="byline-avatar byline-avatar--placeholder" aria-hidden="true">
          {name.slice(0, 1)}
        </span>
      )}
      <div className="byline-meta">
        <span className="byline-name">Written by {name}</span>
        <span className="byline-sub">
          {role && <span className="byline-role">{role}</span>}
          {readTime && (
            <span className="byline-read">{readTime} min read</span>
          )}
          {formatted && date && (
            <time className="byline-date" dateTime={date}>
              Published {formatted}
            </time>
          )}
        </span>
      </div>
    </div>
  )
}
