import type { Metadata } from 'next'
import './globals.css'
import { Toaster } from 'sonner'
import {
  BRAND_NAME,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_TITLE,
  SITE_URL,
} from '@/constants/app'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { QueryProvider } from '@/providers/QueryProvider'
import { VisitTracker } from '@/components/analytics/VisitTracker'

export const metadata: Metadata = {
  title: { template: `%s | ${BRAND_NAME}`, default: SITE_TITLE },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  metadataBase: new URL(SITE_URL),
  openGraph: {
    siteName: BRAND_NAME,
    type: 'website',
    locale: 'ko_KR',
    url: SITE_URL,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? '',
    other: {
      'naver-site-verification': [process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION ?? ''],
    },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <QueryProvider>
          <VisitTracker />
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <div className="flex-1">{children}</div>
            <SiteFooter />
          </div>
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
