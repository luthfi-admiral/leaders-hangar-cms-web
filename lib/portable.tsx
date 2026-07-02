import Image from 'next/image'
import type {PortableTextComponents} from '@portabletext/react'
import {urlFor} from '@/sanity/image'
import {headingId} from '@/lib/toc'

export const portableComponents: PortableTextComponents = {
  block: {
    h2: ({value, children}) => <h2 id={headingId(value)}>{children}</h2>,
    h3: ({value, children}) => <h3 id={headingId(value)}>{children}</h3>,
    h4: ({value, children}) => <h4 id={headingId(value)}>{children}</h4>,
  },
  types: {
    image: ({value}) => {
      if (!value?.asset) return null
      // alt must never be empty for content images; fall back to caption
      const alt = value.alt || value.caption || ''
      return (
        <figure className="figure">
          <Image
            src={urlFor(value).width(1600).fit('max').url()}
            alt={alt}
            width={1600}
            height={900}
            style={{width: '100%', height: 'auto'}}
          />
          {value.caption && <figcaption>{value.caption}</figcaption>}
        </figure>
      )
    },
    callout: ({value}) => (
      <div className={`callout ${value.tone || 'info'}`} role="note">{value.text}</div>
    ),
    pullQuote: ({value}) => (
      <blockquote className="pull-quote">
        <p>{value.quote}</p>
        {value.attribution && <cite>{value.attribution}</cite>}
      </blockquote>
    ),
    statHighlight: ({value}) => (
      <div className="stat-highlight" role="figure" aria-label={`${value.value}${value.label ? ` ${value.label}` : ''}`}>
        <span className="stat-value">{value.value}</span>
        {value.label && <span className="stat-label">{value.label}</span>}
      </div>
    ),
    divider: () => <hr className="content-divider" />,
  },
  marks: {
    link: ({value, children}) => {
      const newTab = value?.newTab
      return (
        <a
          href={value?.href}
          {...(newTab ? {target: '_blank', rel: 'noopener noreferrer'} : {})}
        >
          {children}
        </a>
      )
    },
  },
}
