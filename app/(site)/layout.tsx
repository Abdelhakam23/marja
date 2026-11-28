import './site.css'
import type { Metadata } from 'next'
import Progress from '@/components/Progress'

export const metadata: Metadata = {
  title: 'مرجع',
  description: 'مكتبة كومبوننتس حسب نوع الموقع',
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500&family=Noto+Serif+Arabic:wght@300;400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Progress />
        {children}
      </body>
    </html>
  )
}
