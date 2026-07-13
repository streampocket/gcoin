import { API_BASE_URL } from '@/constants/app'
import type { GcoinProduct } from '@/types/product'

// 서버 컴포넌트 전용 fetch 헬퍼 (SEO를 위해 목록·상세 모두 서버에서 렌더)

/** 판매 상품 목록 (숨김 제외, 진열순). BE 장애 시 빈 배열 — 사이트가 죽지 않게 */
export async function fetchGcoinProducts(): Promise<GcoinProduct[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/gcoin/products`, {
      next: { revalidate: 60 },
    })
    if (!res.ok) return []
    const body: { data: GcoinProduct[] } = await res.json()
    return body.data
  } catch {
    return []
  }
}

/** 상품 상세. 미존재/숨김(404) → null */
export async function fetchGcoinProduct(id: string): Promise<GcoinProduct | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/gcoin/products/${id}`, {
      next: { revalidate: 60 },
    })
    if (res.status === 404) return null
    if (!res.ok) return null
    const body: { data: GcoinProduct } = await res.json()
    return body.data
  } catch {
    return null
  }
}
