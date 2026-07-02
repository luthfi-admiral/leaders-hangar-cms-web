type Item = {question?: string; answer?: string}

// Native <details> accordion: accessible, no client JS required.
export default function Faq({items}: {items?: Item[]}) {
  if (!items || items.length === 0) return null
  return (
    <section className="faq">
      <h2 className="section-title">Frequently asked questions</h2>
      {items.map((f, i) => (
        <details key={i} className="faq-item">
          <summary>{f.question}</summary>
          <div className="faq-answer">
            <p>{f.answer}</p>
          </div>
        </details>
      ))}
    </section>
  )
}
