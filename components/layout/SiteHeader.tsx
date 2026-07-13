import Link from 'next/link'
import { HeaderActions } from '@/components/layout/HeaderActions'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur">
      <nav className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6">
        <Link href="/" className="text-heading-lg tracking-tight" aria-label="PUBG CODE 홈">
          <span className="text-brand">PUBG</span> CODE
        </Link>
        <HeaderActions />
      </nav>
    </header>
  )
}
