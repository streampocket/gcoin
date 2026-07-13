'use client'

import Link from 'next/link'
import { useState } from 'react'
import { KAKAO_CHAT_URL } from '@/constants/app'
import { PhoneAuthModal } from '@/components/auth/PhoneAuthModal'
import { useGcoinAuth } from '@/hooks/useGcoinAuth'
import { useCreateGcoinOrder } from '@/hooks/useGcoinOrders'
import type { GcoinOrder } from '@/types/order'

type PurchaseSectionProps = {
  productId: string
  productName: string
  salePrice: number
  soldOut: boolean
}

function formatPrice(amount: number): string {
  return amount.toLocaleString('ko-KR')
}

export function PurchaseSection({
  productId,
  productName,
  salePrice,
  soldOut,
}: PurchaseSectionProps) {
  const { isAuthenticated, phone } = useGcoinAuth()
  const createOrder = useCreateGcoinOrder()
  const [authOpen, setAuthOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [completedOrder, setCompletedOrder] = useState<GcoinOrder | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handlePurchaseClick = () => {
    setErrorMessage(null)
    if (!isAuthenticated) {
      setAuthOpen(true)
      return
    }
    setConfirmOpen(true)
  }

  const handleSubmit = () => {
    setErrorMessage(null)
    createOrder.mutate(
      { productId },
      {
        onSuccess: (res) => {
          setConfirmOpen(false)
          setCompletedOrder(res.data)
        },
        onError: (err: Error) => setErrorMessage(err.message),
      },
    )
  }

  // 신청 완료 화면 — 카카오톡 결제 안내
  if (completedOrder) {
    return (
      <div className="mt-6 rounded-xl border border-brand-muted bg-surface-raised p-5">
        <p className="text-heading-md text-brand">주문 신청이 완료되었습니다 🎉</p>
        <p className="mt-2 text-body-md text-text-secondary">
          주문번호 <span className="font-semibold text-text-primary">{completedOrder.orderNo}</span>
        </p>
        <p className="mt-1 text-body-md text-text-secondary">
          카카오톡 알림톡으로 결제 안내를 보내드렸습니다. 채팅에{' '}
          <span className="font-semibold text-text-primary">&apos;배그 결제요청&apos;</span>을
          남겨주시면 카카오페이 결제 링크를 바로 받으실 수 있습니다.
        </p>
        <p className="mt-2 text-caption-md text-text-muted">
          카카오톡으로 안내를 받지 못하셨다면 아래 버튼을 통해 연락해 주세요.
        </p>
        <div className="mt-4 flex flex-col gap-2">
          <a
            href={KAKAO_CHAT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-lg bg-[#FEE500] px-6 py-3.5 text-center text-heading-md font-semibold text-[#191919] transition-opacity hover:opacity-90"
          >
            💬 카카오톡으로 결제 진행하기
          </a>
          <Link
            href="/orders"
            className="w-full rounded-lg border border-border bg-surface px-6 py-3 text-center text-body-md text-text-primary transition-colors hover:border-brand-muted"
          >
            주문내역 보기
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="mt-6 flex flex-col gap-2">
      <button
        type="button"
        onClick={handlePurchaseClick}
        disabled={soldOut}
        className="w-full rounded-lg bg-brand px-6 py-3.5 text-heading-md font-semibold text-text-on-brand transition-colors hover:bg-brand-strong disabled:cursor-not-allowed disabled:bg-brand-strong/40 disabled:text-text-on-brand/70"
      >
        {soldOut ? '품절된 상품입니다' : '구매하기'}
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
        휴대폰 인증 후 주문을 신청하면 카카오톡으로 결제를 안내해 드립니다.
      </p>

      {errorMessage && (
        <p className="text-center text-caption-md text-danger">{errorMessage}</p>
      )}

      <PhoneAuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        onSuccess={() => {
          setAuthOpen(false)
          setConfirmOpen(true)
        }}
      />

      {/* 주문 확인 모달 */}
      {confirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="닫기"
            onClick={() => setConfirmOpen(false)}
            className="absolute inset-0 bg-black/70"
          />
          <div className="relative w-full max-w-sm rounded-xl border border-border bg-surface p-5 sm:p-6">
            <h2 className="text-heading-md text-text-primary">주문 확인</h2>
            <dl className="mt-4 space-y-2 text-body-md">
              <div className="flex justify-between gap-4">
                <dt className="shrink-0 text-text-secondary">상품</dt>
                <dd className="text-right text-text-primary">{productName}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-text-secondary">수량</dt>
                <dd className="text-text-primary">1</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-text-secondary">결제 금액</dt>
                <dd className="font-semibold text-brand">{formatPrice(salePrice)}원</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-text-secondary">전화번호</dt>
                <dd className="text-text-primary">{phone}</dd>
              </div>
            </dl>
            <p className="mt-3 text-caption-sm text-text-muted">
              신청 후 카카오톡으로 결제를 안내해 드립니다. 결제 확인 후 지급됩니다.
            </p>
            {errorMessage && <p className="mt-2 text-caption-md text-danger">{errorMessage}</p>}
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                disabled={createOrder.isPending}
                className="flex-1 rounded-lg border border-border bg-surface-raised px-4 py-2.5 text-body-md text-text-primary transition-colors hover:bg-border"
              >
                취소
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={createOrder.isPending}
                className="flex-1 rounded-lg bg-brand px-4 py-2.5 text-body-md font-semibold text-text-on-brand transition-colors hover:bg-brand-strong disabled:opacity-50"
              >
                {createOrder.isPending ? '신청 중...' : '신청하기'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
