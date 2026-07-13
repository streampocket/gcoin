import { SITE_URL } from '@/constants/app'

/** JSON-LD를 script 태그에 안전하게 넣기 위한 직렬화 — `<` 이스케이프로 </script> 주입 차단 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

/** 상대/절대 이미지 URL을 OG용 절대 URL로 정규화 */
export function absoluteImageUrl(url: string): string {
  if (url.startsWith('http://') || url.startsWith('https://')) return url
  return `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`
}
