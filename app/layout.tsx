import type { Metadata } from 'next'
import './globals.css'
import { Toaster } from 'sonner'
import { BRAND_NAME, BRAND_NAME_KR, SITE_URL } from '@/constants/app'
import { QueryProvider } from '@/providers/QueryProvider'

export const metadata: Metadata = {
  title: { template: `%s | ${BRAND_NAME}`, default: `${BRAND_NAME}(${BRAND_NAME_KR}) — 배틀그라운드 지코인 충전` },
  description:
    '지코인(GCOIN)에서 배틀그라운드(PUBG) G-COIN을 빠르고 저렴하게 충전하세요. 안전한 결제와 신속한 지급을 제공합니다.',
  metadataBase: new URL(SITE_URL),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <QueryProvider>
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: '#1e1c13',
                color: '#f5f0e1',
                border: '1px solid #2a2716',
                fontFamily: 'var(--font-sans)',
              },
            }}
          />
        </QueryProvider>
      </body>
    </html>
  )
}
