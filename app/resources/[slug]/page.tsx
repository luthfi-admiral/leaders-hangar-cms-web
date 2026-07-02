import type {Metadata} from 'next'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {PortableText, type PortableTextBlock} from '@portabletext/react'
import {client} from '@/sanity/client'
import {urlFor} from '@/sanity/image'
import {portableComponents} from '@/lib/portable'
import {articleBySlugQuery, articleSlugsQuery} from '@/sanity/queries'
import {extractHeadings} from '@/lib/toc'
import {estimateReadTime} from '@/lib/readingTime'
import {buildArticleMeta, articleStructuredData} from '@/lib/metadata'
import ReadingProgress from '@/components/ReadingProgress'
import Toc from '@/components/Toc'
import AuthorByline from '@/components/AuthorByline'
import Faq from '@/components/Faq'
import ArticleCta from '@/components/ArticleCta'
import RelatedCards from '@/components/RelatedCards'
import ShareRow from '@/components/ShareRow'
import JsonLd from '@/components/JsonLd'

export const revalidate = 0

export type Article = {
  title: string
  excerpt?: string
  answerFirst?: string
  body?: PortableTextBlock[]
  keyTakeaways?: string[]
  faq?: {question?: string; answer?: string}[]
  cta?: {label?: string; link?: string}
  publishDate?: string
  readTime?: number
  funnelStage?: string
  heroImage?: {alt?: string}
  category?: {name?: string; slug?: string}
  tags?: {name?: string; slug?: string}[]
  author?: {name?: string; role?: string; public?: boolean; photo?: unknown}
  related?: {title?: string; slug?: string; excerpt?: string}[]
  seo?: {
    seoTitle?: string
    seoDescription?: string
    ogImage?: unknown
    jsonLd?: string
    excludeFromSearch?: boolean
  }
}

export async function generateStaticParams() {
  const slugs = await client.fetch<{slug: string}[]>(articleSlugsQuery)
  return slugs.map((s) => ({slug: s.slug}))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{slug: string}>
}): Promise<Metadata> {
  const {slug} = await params
  const a = await client.fetch<Article | null>(articleBySlugQuery, {slug})
  if (!a) return {}
  return buildArticleMeta(a, slug)
}

function formatDate(d?: string) {
  if (!d) return undefined
  try {
    return new Date(d).toLocaleDateString('en-GB', {day: 'numeric', month: 'long', year: 'numeric'})
  } catch {
    return d
  }
}

export default async function ArticlePage({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params
  const a = await client.fetch<Article | null>(articleBySlugQuery, {slug})
  if (!a) notFound()

  const isPublic = !!a.author?.public
  const bylineName = isPublic ? a.author?.name || 'Leaders Hangar faculty' : 'Leaders Hangar faculty'
  const bylineRole = isPublic ? a.author?.role : undefined
  const heroUrl = a.heroImage ? urlFor(a.heroImage).width(1600).fit('max').url() : null
  const heroAlt = a.heroImage?.alt || a.title
  const headings = extractHeadings(a.body)
  const readTime = a.readTime || estimateReadTime(a.body)
  const ld = articleStructuredData(a, slug, bylineName)

  return (
    <>
      <JsonLd data={ld} />
      <ReadingProgress />
      <main className="article-shell">
        <article data-funnel={a.funnelStage || ''}>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/">Resources</Link>
            {a.category?.name && (
              <>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{a.category.name}</span>
              </>
            )}
          </nav>

          <header className="article-hero">
            {a.category?.name && <p className="eyebrow">{a.category.name}</p>}
            <h1>{a.title}</h1>
            {a.excerpt && <p className="dek">{a.excerpt}</p>}
            <AuthorByline
              name={bylineName}
              role={bylineRole}
              photo={isPublic ? a.author?.photo : undefined}
              date={a.publishDate}
              readTime={readTime}
            />
          </header>

          {heroUrl && (
            <figure className="hero-figure">
              <img src={heroUrl} alt={heroAlt} />
            </figure>
          )}

          {a.answerFirst && (
            <section className="answer-card" aria-labelledby="answer-first-heading">
              <h2 id="answer-first-heading" className="answer-heading">Quick answer</h2>
              <p className="answer-lead">{a.answerFirst}</p>
            </section>
          )}

          {a.keyTakeaways && a.keyTakeaways.length > 0 && (
            <section className="takeaways" aria-labelledby="takeaways-heading">
              <h2 id="takeaways-heading" className="takeaways-heading">Key takeaways</h2>
              <ul className="takeaways-list">
                {a.keyTakeaways.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </section>
          )}

          {a.body && (
            <section className="prose" aria-label="Article body">
              <PortableText value={a.body} components={portableComponents} />
            </section>
          )}

          <Faq items={a.faq} />
          <ArticleCta label={a.cta?.label} link={a.cta?.link} />
          <ShareRow />
          <RelatedCards items={a.related} />

          <footer className="article-footer">
            <Link href="/" className="back">
              &larr; All content
            </Link>
          </footer>
        </article>

        <aside className="article-rail" aria-label="Table of contents">
          <div className="rail-sticky">
            <Toc headings={headings} />
          </div>
        </aside>
      </main>
    </>
  )
}
