'use client'

import Link from 'next/link'
import { useState } from 'react'
import { KAKAO_CHAT_URL } from '@/constants/app'
import { PhoneAuthModal } from '@/components/auth/PhoneAuthModal'
import { useGcoinAuth } from '@/hooks/useGcoinAuth'
import { useMyGcoinOrders } from '@/hooks/useGcoinOrders'
import { cn } from '@/lib/utils'
import type { GcoinOrderStatus } from '@/types/order'

const STATUS_BADGE: Record<GcoinOrderStatus, { label: string; className: string }> = {
  pending: { label: '확인 중', className: 'bg-brand/15 text-brand' },
  approved: { label: '승인 완료', className: 'bg-success/15 text-success' },
  rejected: { label: '거절', className: 'bg-danger/15 text-danger' },
}

function formatPrice(amount: number): string {
  return amount.toLocaleString('ko-KR')
}

function formatDateKST(date: string): string {
  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Seoul',
  }).format(new Date(date))
}

export function OrdersList() {
  const { isAuthenticated } = useGcoinAuth()
  const [authOpen, setAuthOpen] = useState(false)
  const { data, isLoading } = useMyGcoinOrders(isAuthenticated)

  if (!isAuthenticated) {
    return (
      <div className="mt-10 rounded-xl border border-border bg-surface p-8 text-center">
        <p className="text-body-lg text-text-secondary">
          주문내역을 보려면 휴대폰 인증이 필요합니다.
        </p>
        <button
          type="button"
          onClick={() => setAuthOpen(true)}
          className="mt-4 rounded-lg bg-brand px-6 py-3 text-body-md font-semibold text-text-on-brand transition-colors hover:bg-brand-strong"
        >
          휴대폰 인증하기
        </button>
        <PhoneAuthModal
          isOpen={authOpen}
          onClose={() => setAuthOpen(false)}
          onSuccess={() => setAuthOpen(false)}
        />
      </div>
    )
  }

  if (isLoading) {
    return (
      <p className="mt-10 text-center text-body-md text-text-muted">주문내역을 불러오는 중...</p>
    )
  }

  const orders = data?.data ?? []

  if (orders.length === 0) {
    return (
      <div className="mt-10 rounded-xl border border-border bg-surface p-8 text-center">
        <p className="text-body-lg text-text-secondary">주문 내역이 없습니다.</p>
        <Link
          href="/"
          className="mt-4 inline-block rounded-lg bg-brand px-6 py-3 text-body-md font-semibold text-text-on-brand transition-colors hover:bg-brand-strong"
        >
          상품 보러가기
        </Link>
      </div>
    )
  }

  return (
    <ul className="mt-6 space-y-3">
      {orders.map((order) => {
        const badge = STATUS_BADGE[order.status]
        return (
          <li key={order.id} className="rounded-xl border border-border bg-surface p-4 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <Link
                  href={`/products/${order.productId}`}
                  className="text-body-lg font-medium text-text-primary transition-colors hover:text-brand"
                >
                  {order.productName}
                </Link>
                <p className="mt-1 text-caption-md text-text-muted">
                  {order.orderNo} · {formatDateKST(order.createdAt)}
                </p>
              </div>
              <span
                className={cn(
                  'shrink-0 rounded-full px-2.5 py-1 text-caption-sm font-semibold',
                  badge.className,
                )}
              >
                {badge.label}
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
              <span className="text-caption-md text-text-secondary">수량 {order.quantity}</span>
              <span className="text-body-lg font-semibold text-brand">
                {formatPrice(order.salePrice)}원
              </span>
            </div>
            {order.status === 'pending' && (
              <p className="mt-2 text-caption-sm text-text-muted">
                카카오톡으로 결제를 안내해 드립니다.{' '}
                <a
                  href={KAKAO_CHAT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand underline underline-offset-2"
                >
                  카카오톡 문의
                </a>
              </p>
            )}
            {order.status === 'rejected' && order.rejectReason && (
              <p className="mt-2 text-caption-sm text-danger">사유: {order.rejectReason}</p>
            )}
          </li>
        )
      })}
    </ul>
  )
}
