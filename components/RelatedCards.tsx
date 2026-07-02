import Link from 'next/link'
import {Card} from './ui/Card'

type Related = {title?: string; slug?: string; excerpt?: string}

export default function RelatedCards({items}: {items?: Related[]}) {
  if (!items || items.length === 0) return null
  return (
    <section className="related">
      <h2 className="section-title">Keep reading</h2>
      <div className="related-grid">
        {items.map((r, i) => (
          <Card key={i}>
            <h3>
              <Link href={`/resources/${r.slug}`}>{r.title}</Link>
            </h3>
            {r.excerpt && <p>{r.excerpt}</p>}
          </Card>
        ))}
      </div>
    </section>
  )
}
