import type { Metadata } from 'next'
import { OrdersList } from './_components/OrdersList'

export const metadata: Metadata = {
  title: '주문내역',
  robots: { index: false, follow: false }, // 개인 주문 조회 페이지 — 색인 제외
}

export default function OrdersPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
      <h1 className="text-heading-lg text-text-primary">주문내역</h1>
      <p className="mt-1 text-caption-md text-text-secondary">
        휴대폰 인증된 번호로 신청한 주문을 확인할 수 있습니다.
      </p>
      <OrdersList />
    </main>
  )
}
