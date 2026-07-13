import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="flex flex-col items-center justify-center px-6 py-32 text-center">
      <p className="text-label-md text-brand-strong">404</p>
      <h1 className="mt-2 text-2xl font-bold">페이지를 찾을 수 없습니다</h1>
      <p className="mt-2 text-body-md text-text-secondary">
        상품이 판매 종료되었거나 주소가 잘못되었을 수 있습니다.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-brand-strong px-6 py-3 text-heading-sm text-text-on-brand transition-colors hover:bg-brand"
      >
        전체 상품 보러 가기
      </Link>
    </main>
  )
}
