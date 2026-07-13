'use client'

// 구매자 인증 세션 — 휴대폰 인증으로 발급된 1시간 토큰을 localStorage에 보관.
// 저권한(주문 신청·본인 주문 조회)·단명 토큰이라 localStorage 채택 (docs/decisions/004 참고)
const STORAGE_KEY = 'gcoin.auth'
const AUTH_CHANGED_EVENT = 'gcoin-auth-changed'

export type GcoinAuthSession = {
  token: string
  phone: string
  expiresAt: number // epoch ms
}

function emitAuthChanged(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(AUTH_CHANGED_EVENT))
  }
}

export function getAuthSession(): GcoinAuthSession | null {
  if (typeof window === 'undefined') return null
  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (!raw) return null

  try {
    const parsed: GcoinAuthSession = JSON.parse(raw)
    if (!parsed.token || !parsed.phone || typeof parsed.expiresAt !== 'number') {
      window.localStorage.removeItem(STORAGE_KEY)
      return null
    }
    // 만료된 세션은 자동 정리
    if (parsed.expiresAt <= Date.now()) {
      window.localStorage.removeItem(STORAGE_KEY)
      return null
    }
    return parsed
  } catch {
    window.localStorage.removeItem(STORAGE_KEY)
    return null
  }
}

export function saveAuthSession(input: { token: string; phone: string; expiresIn: number }): void {
  if (typeof window === 'undefined') return
  const session: GcoinAuthSession = {
    token: input.token,
    phone: input.phone,
    expiresAt: Date.now() + input.expiresIn * 1000,
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
  emitAuthChanged()
}

export function clearAuthSession(): void {
  if (typeof window === 'undefined') return
  window.localStorage.removeItem(STORAGE_KEY)
  emitAuthChanged()
}

export function getAccessToken(): string | null {
  return getAuthSession()?.token ?? null
}

export function subscribeAuthChanged(listener: () => void): () => void {
  if (typeof window === 'undefined') return () => undefined
  window.addEventListener(AUTH_CHANGED_EVENT, listener)
  // 다른 탭에서의 로그인/로그아웃도 반영
  window.addEventListener('storage', listener)
  return () => {
    window.removeEventListener(AUTH_CHANGED_EVENT, listener)
    window.removeEventListener('storage', listener)
  }
}
