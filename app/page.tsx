import type { Metadata } from 'next'
import {
  BRAND_NAME,
  BRAND_NAME_KR,
  KAKAO_CHAT_URL,
  SITE_DESCRIPTION,
  SITE_TITLE,
  SITE_URL,
} from '@/constants/app'
import { ProductCard } from '@/components/product/ProductCard'
import { fetchGcoinProducts } from '@/lib/serverApi'
import { serializeJsonLd } from '@/lib/seo'

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: { canonical: SITE_URL },
}

export default async function HomePage() {
  const products = await fetchGcoinProducts()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: BRAND_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/icon.svg`,
      },
      {
        '@type': 'WebSite',
        name: `${BRAND_NAME}(${BRAND_NAME_KR})`,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        inLanguage: 'ko-KR',
      },
    ],
  }

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      {/* 히어로 (컴팩트) */}
      <section className="border-b border-border bg-surface/50">
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
          <p className="text-label-md text-brand-strong">PUBG: BATTLEGROUNDS</p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            배그 지코인<span className="text-text-secondary">(PUBG G-COIN)</span> 충전,{' '}
            <span className="text-brand">가장 빠르고 저렴하게</span>
          </h1>
          <p className="mt-2 text-body-lg text-text-secondary">
            원하는 지코인 상품을 선택하면 결제 후 신속하게 지급해 드립니다.
          </p>
        </div>
      </section>

      {/* 상품 그리드 */}
      <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        <h2 className="text-heading-lg">전체 상품</h2>
        {products.length === 0 ? (
          <div className="py-24 text-center">
            <p className="text-body-lg text-text-secondary">상품을 준비 중입니다.</p>
            <p className="mt-2 text-body-md text-text-muted">
              궁금한 점은{' '}
              <a
                href={KAKAO_CHAT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand underline underline-offset-2"
              >
                카카오톡 문의
              </a>
              로 남겨주세요.
            </p>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* SEO 소개 문단 */}
      <section className="mx-auto w-full max-w-6xl px-4 pb-12 sm:px-6">
        <div className="rounded-xl border border-border bg-surface p-5 sm:p-6">
          <h2 className="text-heading-md">배그 지코인(PUBG G-COIN)이란?</h2>
          <p className="mt-2 text-body-md leading-relaxed text-text-secondary">
            지코인(G-COIN)은 배틀그라운드(PUBG: BATTLEGROUNDS)에서 스킨, 배틀패스 등 게임 내
            아이템을 구매할 때 사용하는 재화입니다. {BRAND_NAME}({BRAND_NAME_KR})은 배그 지코인을
            최저가로 제공하며, 결제 확인 후 빠르게 지급해 드립니다. 상품 관련 문의는 카카오톡
            채널로 언제든 연락해 주세요.
          </p>
        </div>
      </section>
    </main>
  )
}
