import type { Metadata } from 'next'
import { BRAND_NAME, SITE_URL } from '@/constants/app'

export const metadata: Metadata = {
  title: '개인정보처리방침',
  description: `${BRAND_NAME}(pubgcode.kr) 개인정보처리방침 — 수집 항목, 이용 목적, 보유 기간 안내`,
  alternates: { canonical: `${SITE_URL}/privacy` },
}

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold tracking-tight text-text-primary">개인정보처리방침</h1>
      <p className="mt-2 text-caption-md text-text-muted">시행일: 2026년 7월 14일</p>

      <div className="mt-8 space-y-8 text-body-md leading-relaxed text-text-secondary">
        <section>
          <h2 className="text-heading-md text-text-primary">1. 수집하는 개인정보 항목</h2>
          <p className="mt-2">
            {BRAND_NAME}(pubgcode.kr, 이하 &quot;사이트&quot;)는 회원가입 없이 서비스를 제공하며,
            다음 정보만을 수집합니다.
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>
              <span className="text-text-primary">휴대폰 번호</span> — 휴대폰 인증(본인 확인) 및
              주문 신청 시
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-heading-md text-text-primary">2. 수집·이용 목적</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>본인 확인 (카카오 알림톡 인증번호 발송)</li>
            <li>주문 접수·처리 및 주문내역 조회 제공</li>
            <li>결제 안내 및 상품 지급 관련 상담 (카카오톡 채널)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-heading-md text-text-primary">3. 보유 및 이용 기간</h2>
          <p className="mt-2">
            수집된 휴대폰 번호는 주문 처리 및 소비자 분쟁 대응을 위해{' '}
            <span className="text-text-primary">
              전자상거래 등에서의 소비자보호에 관한 법률에 따라 5년간
            </span>{' '}
            보관 후 파기합니다. 인증 기록은 인증 목적 달성 후 내부 방침에 따라 파기합니다.
          </p>
        </section>

        <section>
          <h2 className="text-heading-md text-text-primary">4. 개인정보 처리 위탁</h2>
          <p className="mt-2">사이트는 서비스 제공을 위해 아래와 같이 처리를 위탁합니다.</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>
              <span className="text-text-primary">(주)알리고 (스마트문자)</span> — 카카오 알림톡
              인증번호 발송
            </li>
            <li>
              <span className="text-text-primary">Amazon Web Services</span> — 데이터 보관
              인프라
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-heading-md text-text-primary">5. 이용자의 권리</h2>
          <p className="mt-2">
            이용자는 언제든지 본인의 개인정보 열람·정정·삭제를 요청할 수 있습니다. 요청은 사이트
            하단의 카카오톡 채널로 문의해 주세요.
          </p>
        </section>

        <section>
          <h2 className="text-heading-md text-text-primary">6. 동의 거부 권리 및 불이익</h2>
          <p className="mt-2">
            이용자는 개인정보 수집·이용에 동의하지 않을 권리가 있습니다. 다만 동의하지 않을 경우
            휴대폰 인증이 불가하여 주문 신청 및 주문내역 조회 서비스를 이용할 수 없습니다.
          </p>
        </section>
      </div>
    </main>
  )
}
