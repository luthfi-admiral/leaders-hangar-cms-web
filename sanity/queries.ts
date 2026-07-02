import {groq} from 'next-sanity'

export const articlesQuery = groq`*[_type == "article"] | order(publishDate desc){
  _id,
  title,
  "slug": slug.current,
  excerpt,
  funnelStage,
  readTime,
  publishDate,
  heroImage,
  "category": category->{name, "slug": slug.current}
}`

export const articleBySlugQuery = groq`*[_type == "article" && slug.current == $slug][0]{
  _id,
  title,
  excerpt,
  answerFirst,
  body,
  keyTakeaways,
  faq,
  cta,
  funnelStage,
  publishDate,
  readTime,
  shareTldr,
  mdPrompt,
  heroImage,
  "category": category->{name, "slug": slug.current},
  "tags": tags[]->{name, "slug": slug.current},
  "author": author->{name, role, public, photo},
  "related": relatedArticles[]->{title, "slug": slug.current, excerpt},
  seo
}`

export const articleSlugsQuery = groq`*[_type == "article" && defined(slug.current)]{"slug": slug.current}`
