import type {Metadata} from 'next'
import {urlFor} from '@/sanity/image'
import {articleLd, faqLd} from '@/lib/jsonld'
import type {Article} from '@/app/resources/[slug]/page'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

// ---------------------------------------------------------------------------
// Title strategy:
//   H1  = a.title           (optimised for readers, page hierarchy)
//   <title> = seoTitle || a.title   (optimised for search, tabs, social)
//
// Editors can set seoTitle to something more keyword-rich than the H1, e.g.:
//   H1:      "What Is a Customer Data Platform?"
//   <title>: "Customer Data Platform (CDP) Explained | Leaders Hangar"
//
// When no seoTitle is set, <title> falls back to the H1 (template adds the
// site name via layout.tsx title.template).
// ---------------------------------------------------------------------------

function ogImageSrc(a: Article): string | undefined {
  const src = a.seo?.ogImage || a.heroImage
  return src ? urlFor(src as never).width(1200).height(630).fit('crop').url() : undefined
}

/** Build Next.js Metadata from a Sanity Article. Single source of truth. */
export function buildArticleMeta(a: Article, slug: string): Metadata {
  const title = a.seo?.seoTitle || a.title
  const description = a.seo?.seoDescription || a.excerpt
  const canonical = `/resources/${slug}`
  const image = ogImageSrc(a)

  return {
    title,
    description,
    alternates: {canonical},
    robots: a.seo?.excludeFromSearch ? {index: false, follow: true} : undefined,
    openGraph: {
      type: 'article',
      title,
      description,
      url: canonical,
      ...(a.publishDate ? {publishedTime: a.publishDate} : {}),
      ...(a.category?.name ? {section: a.category.name} : {}),
      ...(a.tags?.length ? {tags: a.tags.map((t) => t.name).filter(Boolean)} : {}),
      ...(image ? {images: [{url: image, width: 1200, height: 630}]} : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(image ? {images: [image]} : {}),
    },
  }
}

/** Build all JSON-LD objects from the same Article data. */
export function articleStructuredData(a: Article, slug: string, authorName: string): object[] {
  const canonicalUrl = `${SITE_URL}/resources/${slug}`
  const image = ogImageSrc(a)
  const title = a.seo?.seoTitle || a.title
  const description = a.seo?.seoDescription || a.excerpt

  const ld: object[] = [
    articleLd({title, description, url: canonicalUrl, image, datePublished: a.publishDate, authorName}),
  ]

  const faq = faqLd(a.faq)
  if (faq) ld.push(faq)

  if (a.seo?.jsonLd) {
    try {
      ld.push(JSON.parse(a.seo.jsonLd))
    } catch {
      // invalid manual JSON-LD; ignore
    }
  }

  return ld
}
