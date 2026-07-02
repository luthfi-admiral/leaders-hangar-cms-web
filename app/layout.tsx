import type {Metadata} from 'next'
import Link from 'next/link'
import './globals.css'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Leaders Hangar - content, served from Sanity',
    template: '%s · Leaders Hangar',
  },
  description: 'Real content model authored in Sanity, rendered with the Starboard design system.',
  openGraph: {
    type: 'website',
    siteName: 'Leaders Hangar',
    url: '/',
  },
  twitter: {card: 'summary_large_image'},
}

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <head>
        {/* Plus Jakarta Sans + IBM Plex from Google as a visual fallback to the
            local Starboard @font-face. IBM Plex is also pulled by the token file. */}
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <header className="site-header">
          <div className="bar">
            <Link href="/" className="brand">
              Leaders Hangar
            </Link>
            <span className="sub">· CMS proof (Sanity)</span>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          Local proof · content authored in Sanity Studio, queried with GROQ, rendered with Starboard
          tokens · evidence for Linear DLVRY-1514
        </footer>
      </body>
    </html>
  )
}
