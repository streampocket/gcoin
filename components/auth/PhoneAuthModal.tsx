'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useSendGcoinAuthCode, useVerifyGcoinAuthCode } from '@/hooks/useGcoinAuthCode'

type PhoneAuthModalProps = {
  isOpen: boolean
  onClose: () => void
  /** 인증 성공 직후 호출 (토큰은 이미 저장된 상태) */
  onSuccess: () => void
}

function formatSeconds(total: number): string {
  const minutes = Math.floor(total / 60)
  const seconds = total % 60
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}

const INPUT_CLASS =
  'w-full rounded-lg border border-border bg-surface-raised px-3 py-2.5 text-body-md text-text-primary placeholder:text-text-muted focus:border-brand focus:outline-none'

export function PhoneAuthModal({ isOpen, onClose, onSuccess }: PhoneAuthModalProps) {
  const [phone, setPhone] = useState('')
  const [privacyAgreed, setPrivacyAgreed] = useState(false)
  const [code, setCode] = useState('')
  const [codeSent, setCodeSent] = useState(false)
  const [cooldown, setCooldown] = useState(0) // 재발송 제한 (5분)
  const [expiresIn, setExpiresIn] = useState(0) // 코드 유효시간 (5분)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const sendMutation = useSendGcoinAuthCode()
  const verifyMutation = useVerifyGcoinAuthCode()

  // 모달 열릴 때 초기화
  useEffect(() => {
    if (isOpen) {
      setPhone('')
      setPrivacyAgreed(false)
      setCode('')
      setCodeSent(false)
      setCooldown(0)
      setExpiresIn(0)
      setErrorMessage(null)
    }
  }, [isOpen])

  // 1초 틱 — 쿨다운·유효시간 카운트다운
  useEffect(() => {
    if (!isOpen) return
    timerRef.current = setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0))
      setExpiresIn((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [isOpen])

  if (!isOpen || typeof document === 'undefined') return null

  const normalizedPhone = phone.replace(/-/g, '')
  const isPhoneValid = /^010\d{8}$/.test(normalizedPhone)

  const handleSend = () => {
    setErrorMessage(null)
    if (!isPhoneValid) {
      setErrorMessage('올바른 휴대폰 번호를 입력해주세요. (예: 01012345678)')
      return
    }
    if (!privacyAgreed) {
      setErrorMessage('개인정보 수집·이용에 동의해주세요.')
      return
    }
    sendMutation.mutate(
      { phone: normalizedPhone, privacyAgreed },
      {
        onSuccess: (res) => {
          setCodeSent(true)
          setCode('')
          setCooldown(res.data.cooldown)
          setExpiresIn(res.data.expiresIn)
        },
        onError: (err: Error) => setErrorMessage(err.message),
      },
    )
  }

  const handleVerify = () => {
    setErrorMessage(null)
    if (code.length !== 6) {
      setErrorMessage('인증번호 6자리를 입력해주세요.')
      return
    }
    verifyMutation.mutate(
      { phone: normalizedPhone, code },
      {
        onSuccess: () => {
          onSuccess()
        },
        onError: (err: Error) => setErrorMessage(err.message),
      },
    )
  }

  // 포털로 body에 직접 렌더 — 헤더(backdrop-blur) 등 fixed 기준을 바꾸는 조상 안에서 열려도
  // 항상 화면(뷰포트) 기준으로 중앙 정렬되도록 한다
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="닫기"
        onClick={onClose}
        className="absolute inset-0 bg-black/70"
      />
      <div className="relative w-full max-w-sm rounded-xl border border-border bg-surface p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-heading-md text-text-primary">휴대폰 인증</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="text-text-muted transition-colors hover:text-text-primary"
          >
            ✕
          </button>
        </div>
        <p className="mt-1 text-caption-md text-text-secondary">
          회원가입 없이 휴대폰 인증만으로 주문하고 주문내역을 확인할 수 있습니다.
        </p>

        <div className="mt-4 space-y-3">
          <div className="flex gap-2">
            <input
              type="tel"
              inputMode="numeric"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="휴대폰 번호 (01012345678)"
              maxLength={13}
              disabled={codeSent && cooldown > 0}
              className={INPUT_CLASS}
            />
            <button
              type="button"
              onClick={handleSend}
              disabled={sendMutation.isPending || cooldown > 0}
              className="shrink-0 rounded-lg bg-surface-raised px-3.5 py-2.5 text-caption-md font-medium text-text-primary transition-colors hover:bg-border disabled:cursor-not-allowed disabled:opacity-50"
            >
              {sendMutation.isPending
                ? '발송 중...'
                : cooldown > 0
                  ? `재발송 ${formatSeconds(cooldown)}`
                  : codeSent
                    ? '재발송'
                    : '인증번호 받기'}
            </button>
          </div>

          <label className="flex items-start gap-2 text-caption-md text-text-secondary">
            <input
              type="checkbox"
              checked={privacyAgreed}
              onChange={(e) => setPrivacyAgreed(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-brand"
            />
            <span>
              [필수] 개인정보 수집·이용 동의 — 본인 확인 및 주문 처리를 위해 휴대폰 번호를
              수집합니다.{' '}
              <Link
                href="/privacy"
                target="_blank"
                className="text-brand underline underline-offset-2"
              >
                자세히
              </Link>
            </span>
          </label>

          {codeSent && (
            <div className="space-y-1.5">
              <div className="flex gap-2">
                <input
                  type="text"
                  inputMode="numeric"
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="인증번호 6자리"
                  maxLength={6}
                  className={INPUT_CLASS}
                />
                <button
                  type="button"
                  onClick={handleVerify}
                  disabled={verifyMutation.isPending || code.length !== 6}
                  className="shrink-0 rounded-lg bg-brand px-4 py-2.5 text-caption-md font-semibold text-text-on-brand transition-colors hover:bg-brand-strong disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {verifyMutation.isPending ? '확인 중...' : '확인'}
                </button>
              </div>
              <p className="text-caption-sm text-text-muted">
                {expiresIn > 0
                  ? `카카오 알림톡으로 발송된 인증번호를 ${formatSeconds(expiresIn)} 내에 입력해주세요.`
                  : '인증번호가 만료되었습니다. 재발송 후 다시 시도해주세요.'}
              </p>
            </div>
          )}

          {errorMessage && <p className="text-caption-md text-danger">{errorMessage}</p>}
        </div>
      </div>
    </div>,
    document.body,
  )
}
