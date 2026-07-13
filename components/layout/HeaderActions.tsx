'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { KAKAO_CHAT_URL } from '@/constants/app'
import { PhoneAuthModal } from '@/components/auth/PhoneAuthModal'
import { useGcoinAuth } from '@/hooks/useGcoinAuth'

/** 전화번호 뒷 4자리 표시 (로그인 상태 표시용) */
function phoneTail(phone: string): string {
  return phone.slice(-4)
}

export function HeaderActions() {
  const router = useRouter()
  const { isAuthenticated, phone, logout } = useGcoinAuth()
  const [authOpen, setAuthOpen] = useState(false)

  const handleOrdersClick = () => {
    if (isAuthenticated) {
      router.push('/orders')
      return
    }
    setAuthOpen(true)
  }

  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      <button
        type="button"
        onClick={handleOrdersClick}
        className="rounded-md bg-surface-raised px-3 py-1.5 text-caption-md font-medium text-text-primary transition-colors hover:bg-border sm:px-4 sm:py-2"
      >
        주문내역
      </button>
      <a
        href={KAKAO_CHAT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-md bg-surface-raised px-3 py-1.5 text-caption-md font-medium text-text-primary transition-colors hover:bg-border sm:px-4 sm:py-2"
      >
        💬 카톡 문의
      </a>
      {isAuthenticated && phone && (
        <button
          type="button"
          onClick={logout}
          title="로그아웃"
          className="hidden rounded-md px-2 py-1.5 text-caption-sm text-text-muted transition-colors hover:text-text-primary sm:block"
        >
          {phoneTail(phone)}님 · 로그아웃
        </button>
      )}

      <PhoneAuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        onSuccess={() => {
          setAuthOpen(false)
          router.push('/orders')
        }}
      />
    </div>
  )
}
