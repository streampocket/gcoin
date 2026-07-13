import Link from 'next/link'
import { BRAND_NAME, KAKAO_CHAT_URL } from '@/constants/app'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur">
      <nav className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6">
        <Link href="/" className="text-heading-lg tracking-tight" aria-label={`${BRAND_NAME} 홈`}>
          <span className="text-brand">G</span>COIN
        </Link>
        <a
          href={KAKAO_CHAT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md bg-surface-raised px-3 py-1.5 text-caption-md font-medium text-text-primary transition-colors hover:bg-border sm:px-4 sm:py-2"
        >
          💬 카톡 문의
        </a>
      </nav>
    </header>
  )
}
