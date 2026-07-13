import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BRAND_NAME, KAKAO_CHAT_URL, SITE_URL } from '@/constants/app'
import { MarkdownRenderer } from '@/components/MarkdownRenderer'
import { fetchGcoinProduct } from '@/lib/serverApi'
import { absoluteImageUrl, serializeJsonLd } from '@/lib/seo'
import { cn } from '@/lib/utils'

type PageProps = {
  params: { id: string }
}

function formatPrice(amount: number): string {
  return amount.toLocaleString('ko-KR')
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const product = await fetchGcoinProduct(params.id)
  if (!product) return { title: '상품을 찾을 수 없습니다' }

  const gcoinAmount = product.category === 'gcoin' ? product.gcoinAmount : null
  const title =
    gcoinAmount !== null
      ? `${product.name} — 배그 지코인 ${formatPrice(gcoinAmount)} G-COIN`
      : `${product.name} — 배틀그라운드(PUBG) 아이템`
  const description =
    gcoinAmount !== null
      ? `배그 지코인(PUBG G-COIN) ${formatPrice(gcoinAmount)} G를 ${formatPrice(product.salePrice)}원에 충전하세요. ${BRAND_NAME}에서 빠르고 안전하게 지급해 드립니다.`
      : `배틀그라운드(PUBG) ${product.name}을(를) ${formatPrice(product.salePrice)}원에 만나보세요. ${BRAND_NAME}에서 빠르고 안전하게 지급해 드립니다.`
  const images = product.imageUrl ? [absoluteImageUrl(product.imageUrl)] : undefined

  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/products/${product.id}` },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/products/${product.id}`,
      type: 'website',
      ...(images ? { images } : {}),
    },
    twitter: {
      card: images ? 'summary_large_image' : 'summary',
      title,
      description,
      ...(images ? { images } : {}),
    },
  }
}

export default async function ProductDetailPage({ params }: PageProps) {
  const product = await fetchGcoinProduct(params.id)
  if (!product) notFound()

  const soldOut = product.status === 'sold_out'
  const hasDiscount = product.listPrice !== null && product.listPrice > product.salePrice
  const discountRate =
    hasDiscount && product.listPrice !== null
      ? Math.round((1 - product.salePrice / product.listPrice) * 100)
      : null

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    ...(product.imageUrl ? { image: [absoluteImageUrl(product.imageUrl)] } : {}),
    description:
      product.gcoinAmount !== null
        ? `배그 지코인(PUBG G-COIN) ${formatPrice(product.gcoinAmount)} G 충전 상품`
        : `배틀그라운드(PUBG) ${product.name} 아이템 상품`,
    brand: { '@type': 'Brand', name: 'PUBG' },
    offers: {
      '@type': 'Offer',
      url: `${SITE_URL}/products/${product.id}`,
      price: product.salePrice,
      priceCurrency: 'KRW',
      availability: soldOut ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
    },
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <Link
        href="/"
        className="inline-flex items-center gap-1 text-body-md text-text-secondary transition-colors hover:text-brand"
      >
        ← 전체 상품
      </Link>

      <section className="mt-4 grid gap-6 md:grid-cols-2 md:gap-10">
        {/* 이미지 */}
        <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-border bg-surface-raised">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className={cn('object-cover', soldOut && 'opacity-40')}
            />
          ) : (
            <div
              className={cn(
                'flex h-full w-full items-center justify-center',
                soldOut && 'opacity-40',
              )}
              aria-hidden
            >
              <span className="text-8xl font-bold text-brand">G</span>
            </div>
          )}
          {soldOut && (
            <span className="absolute left-3 top-3 rounded-md bg-bg/90 px-3 py-1.5 text-body-md font-semibold text-danger">
              품절
            </span>
          )}
        </div>

        {/* 정보 */}
        <div className="flex flex-col">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{product.name}</h1>
          {product.gcoinAmount !== null && (
            <p className="mt-1 text-body-lg text-text-secondary">
              {formatPrice(product.gcoinAmount)} G-COIN
            </p>
          )}

          <div className="mt-4 border-t border-border pt-4">
            {hasDiscount && product.listPrice !== null && (
              <p className="text-body-md">
                <span className="font-semibold text-brand">{discountRate}%</span>{' '}
                <span className="text-text-muted line-through">
                  {formatPrice(product.listPrice)}원
                </span>
              </p>
            )}
            <p className="mt-1 text-3xl font-bold text-brand sm:text-4xl">
              {formatPrice(product.salePrice)}
              <span className="text-heading-lg text-text-primary">원</span>
            </p>
            {product.purchaseCount >= 1 && (
              <p className="mt-2 text-caption-md text-text-muted">
                구매 {formatPrice(product.purchaseCount)}회
              </p>
            )}
          </div>

          <div className="mt-6 flex flex-col gap-2">
            <button
              type="button"
              disabled
              className="w-full cursor-not-allowed rounded-lg bg-brand-strong/40 px-6 py-3.5 text-heading-md text-text-on-brand/70"
            >
              {soldOut ? '품절된 상품입니다' : '구매하기 (준비 중)'}
            </button>
            <a
              href={KAKAO_CHAT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-lg border border-border bg-surface px-6 py-3.5 text-center text-heading-md text-text-primary transition-colors hover:border-brand-muted"
            >
              💬 카카오톡 문의
            </a>
            <p className="text-center text-caption-sm text-text-muted">
              온라인 결제 오픈 전까지 카카오톡으로 구매 문의를 받고 있습니다.
            </p>
          </div>
        </div>
      </section>

      {/* 상세 설명 */}
      {product.description && (
        <section className="mt-10 border-t border-border pt-8">
          <h2 className="text-heading-lg">상품 설명</h2>
          <div className="mt-4">
            <MarkdownRenderer content={product.description} />
          </div>
        </section>
      )}
    </main>
  )
}
