import Link from 'next/link'
import {client} from '@/sanity/client'
import {articlesQuery} from '@/sanity/queries'

export const revalidate = 0

type ArticleCard = {
  _id: string
  title: string
  slug: string
  excerpt?: string
  readTime?: number
  publishDate?: string
  category?: {name?: string; slug?: string}
}

export default async function Home() {
  const articles = await client.fetch<ArticleCard[]>(articlesQuery)

  return (
    <main className="container wide">
      <p className="eyebrow">Content operations proof</p>
      <h1>Leaders Hangar content, served from Sanity</h1>
      <p className="lede">
        Every article below is authored once in Sanity Studio and queried with GROQ. This is the real
        content model from <code>content-model-article.md</code>, rendered with the real Starboard
        tokens. The whole editor team can work in here at once on the free tier, which is exactly what
        Prismic&apos;s single-seat free plan would block.
      </p>

      {articles.length === 0 ? (
        <p className="empty">
          No articles yet. Open the Studio, add a Category and Author, then publish an Article and
          refresh.
        </p>
      ) : (
        <div className="card-grid">
          {articles.map((a) => (
            <article key={a._id} className="card">
              {a.category?.name && <span className="tag">{a.category.name}</span>}
              <h3>
                <Link href={`/resources/${a.slug}`}>{a.title}</Link>
              </h3>
              {a.excerpt && <p>{a.excerpt}</p>}
              <p className="muted" style={{fontSize: 'var(--text-xs-size)'}}>
                {[a.publishDate, a.readTime ? `${a.readTime} min` : null].filter(Boolean).join(' · ')}
              </p>
            </article>
          ))}
        </div>
      )}
    </main>
  )
}
