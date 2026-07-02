import Link from 'next/link'
import type {ReactNode} from 'react'

type Variant = 'primary' | 'ghost'

// Single source of truth for buttons. Designers change the look once here (and
// in the .btn tokens in globals.css), not per page.
export function Button({
  href,
  children,
  variant = 'primary',
}: {
  href: string
  children: ReactNode
  variant?: Variant
}) {
  return (
    <Link href={href} className={`btn btn-${variant}`}>
      {children}
    </Link>
  )
}
