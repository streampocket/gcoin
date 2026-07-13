'use client'

import { useCallback, useSyncExternalStore } from 'react'
import {
  clearAuthSession,
  getAuthSession,
  subscribeAuthChanged,
  type GcoinAuthSession,
} from '@/lib/auth'

let cachedSnapshot: GcoinAuthSession | null = null
let cachedRaw: string | null = null

/** useSyncExternalStore용 — 내용이 같으면 동일 참조를 반환해 무한 렌더 방지 */
function getSnapshot(): GcoinAuthSession | null {
  const session = getAuthSession()
  const raw = session ? JSON.stringify(session) : null
  if (raw !== cachedRaw) {
    cachedRaw = raw
    cachedSnapshot = session
  }
  return cachedSnapshot
}

function getServerSnapshot(): GcoinAuthSession | null {
  return null
}

/** 구매자 로그인 상태 (휴대폰 인증 1시간 토큰) — 로그인/로그아웃/만료에 반응 */
export function useGcoinAuth() {
  const session = useSyncExternalStore(subscribeAuthChanged, getSnapshot, getServerSnapshot)

  const logout = useCallback(() => {
    clearAuthSession()
  }, [])

  return {
    isAuthenticated: session !== null,
    phone: session?.phone ?? null,
    logout,
  }
}
