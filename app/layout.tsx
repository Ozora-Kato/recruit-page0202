import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'PROJECT GROUP RECRUIT | 採用情報',
  description: '私たちは、テクノロジーの力で社会課題を解決し、より良い未来を創造するチームを探しています。',
  keywords: ['採用', 'エンジニア', 'デザイナー', 'PROJECT GROUP'],
  openGraph: {
    title: 'PROJECT GROUP RECRUIT | 採用情報',
    description: '私たちは、テクノロジーの力で社会課題を解決し、より良い未来を創造するチームを探しています。',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja" className={inter.variable}>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
