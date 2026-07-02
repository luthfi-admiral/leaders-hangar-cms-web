// Structured data (schema.org). Auto-generated from the content so it always
// matches what renders; the manual seoOverrides.jsonLd can add/override.

type ArticleLdInput = {
  title: string
  description?: string
  url: string
  image?: string
  datePublished?: string
  authorName?: string
}

export function articleLd(input: ArticleLdInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: input.title,
    ...(input.description ? {description: input.description} : {}),
    ...(input.image ? {image: [input.image]} : {}),
    ...(input.datePublished ? {datePublished: input.datePublished} : {}),
    author: {'@type': 'Person', name: input.authorName || 'Leaders Hangar faculty'},
    publisher: {'@type': 'Organization', name: 'Leaders Hangar'},
    mainEntityOfPage: {'@type': 'WebPage', '@id': input.url},
  }
}

export function faqLd(items?: {question?: string; answer?: string}[]) {
  const valid = (items || []).filter((f) => f.question && f.answer)
  if (valid.length === 0) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: valid.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {'@type': 'Answer', text: f.answer},
    })),
  }
}
