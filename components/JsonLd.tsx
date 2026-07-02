// Server-rendered structured data. Emitting it from a Server Component means it
// lands in the initial HTML (view-source / crawler-visible), not client-injected.
export default function JsonLd({data}: {data: object[]}) {
  if (!data || data.length === 0) return null
  const payload = data.length === 1 ? data[0] : data
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{__html: JSON.stringify(payload)}}
    />
  )
}
