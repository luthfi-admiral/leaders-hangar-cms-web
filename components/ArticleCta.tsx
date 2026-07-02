import {Button} from './ui/Button'

export default function ArticleCta({label, link}: {label?: string; link?: string}) {
  if (!label) return null
  return (
    <aside className="cta-band">
      <p className="cta-text">{label}</p>
      {link && <Button href={link}>Get started</Button>}
    </aside>
  )
}
