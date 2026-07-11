import type { Metadata } from 'next'
import Link from 'next/link'
import { BRAND_NAME, BRAND_NAME_KR } from '@/constants/app'
import { getTodayStringKST } from '@/lib/utils'

export const metadata: Metadata = {
  title: `${BRAND_NAME}(${BRAND_NAME_KR}) — 배틀그라운드 지코인 충전`,
  description:
    '배틀그라운드(PUBG) G-COIN을 빠르고 저렴하게 충전하세요. 안전한 결제와 신속한 지급을 제공합니다.',
}

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col">
      <header className="border-b border-border">
        <nav className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-6">
          <Link href="/" className="text-heading-lg tracking-tight">
            <span className="text-brand">G</span>COIN
          </Link>
          <span className="text-caption-md text-text-muted">준비 중</span>
        </nav>
      </header>

      <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-start justify-center gap-6 px-6 py-24">
        <p className="text-label-md text-brand-strong">PUBG: BATTLEGROUNDS</p>
        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          배틀그라운드 지코인,
          <br />
          <span className="text-brand">가장 빠르고 저렴하게</span>
        </h1>
        <div className="h-1 w-16 bg-brand" aria-hidden />
        <p className="max-w-xl text-body-lg text-text-secondary">
          {BRAND_NAME_KR}({BRAND_NAME})에서 PUBG G-COIN을 안전하게 충전하세요. 결제 후 빠른
          지급을 약속합니다.
        </p>
        <Link
          href="/"
          className="rounded-md bg-brand-strong px-6 py-3 text-heading-sm text-text-on-brand transition-colors hover:bg-brand"
        >
          곧 오픈합니다
        </Link>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto w-full max-w-5xl px-6 py-8">
          <p className="text-caption-sm text-text-muted">
            © {getTodayStringKST().slice(0, 4)} {BRAND_NAME}. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  )
}
