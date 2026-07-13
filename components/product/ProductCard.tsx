import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import type { GcoinProduct } from '@/types/product'

type ProductCardProps = {
  product: GcoinProduct
}

function formatPrice(amount: number): string {
  return amount.toLocaleString('ko-KR')
}

function discountRate(listPrice: number, salePrice: number): number {
  return Math.round((1 - salePrice / listPrice) * 100)
}

export function ProductCard({ product }: ProductCardProps) {
  const soldOut = product.status === 'sold_out'
  const hasDiscount = product.listPrice !== null && product.listPrice > product.salePrice

  return (
    <Link
      href={`/products/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-brand-muted"
    >
      {/* 이미지 영역 (정사각) */}
      <div className="relative aspect-square w-full overflow-hidden bg-surface-raised">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={cn(
              'object-cover transition-transform duration-300 group-hover:scale-105',
              soldOut && 'opacity-40',
            )}
          />
        ) : (
          <div
            className={cn(
              'flex h-full w-full items-center justify-center',
              soldOut && 'opacity-40',
            )}
            aria-hidden
          >
            <span className="text-5xl font-bold text-brand">G</span>
          </div>
        )}
        {soldOut && (
          <span className="absolute left-2 top-2 rounded-md bg-bg/90 px-2 py-1 text-caption-md font-semibold text-danger">
            품절
          </span>
        )}
      </div>

      {/* 정보 영역 */}
      <div className="flex flex-1 flex-col gap-1 p-3 sm:p-4">
        <h3 className="text-body-md font-medium text-text-primary">{product.name}</h3>
        {product.gcoinAmount !== null && (
          <p className="text-caption-md text-text-secondary">
            {formatPrice(product.gcoinAmount)} G-COIN
          </p>
        )}

        <div className="mt-1">
          {hasDiscount && product.listPrice !== null && (
            <p className="text-caption-md">
              <span className="font-semibold text-brand">
                {discountRate(product.listPrice, product.salePrice)}%
              </span>{' '}
              <span className="text-text-muted line-through">
                {formatPrice(product.listPrice)}원
              </span>
            </p>
          )}
          <p className="text-heading-md text-brand">
            {formatPrice(product.salePrice)}
            <span className="text-body-md text-text-primary">원</span>
          </p>
        </div>

        {product.purchaseCount >= 1 && (
          <p className="text-caption-sm text-text-muted">구매 {formatPrice(product.purchaseCount)}</p>
        )}
      </div>
    </Link>
  )
}
