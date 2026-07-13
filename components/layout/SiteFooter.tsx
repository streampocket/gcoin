import { BRAND_NAME, KAKAO_CHAT_URL } from '@/constants/app'
import { getTodayStringKST } from '@/lib/utils'

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-caption-sm text-text-muted">
          © {getTodayStringKST().slice(0, 4)} {BRAND_NAME}. All rights reserved.
        </p>
        <a
          href={KAKAO_CHAT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-caption-md text-text-secondary transition-colors hover:text-brand"
        >
          카카오톡 문의하기 →
        </a>
      </div>
    </footer>
  )
}
