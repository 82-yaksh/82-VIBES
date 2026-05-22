import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Navbar } from '@/components/navbar'
import { ErrorBoundary } from '@/components/error-boundary'
import './globals.css'

const geistSans = Geist({ 
  subsets: ["latin"],
  variable: '--font-geist-sans'
})
const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  variable: '--font-geist-mono'
})

export const metadata: Metadata = {
  title: '82 Vibes | AI Music Generator',
  description: 'Transform your ideas into fully produced songs with AI-powered lyrics, music, and vocals. Choose your artist, genre, and style.',
  keywords: ['AI music', 'music generator', 'song creator', 'AI lyrics', 'music production'],
}

export const viewport: Viewport = {
  themeColor: '#ff0080',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark bg-background">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased min-h-screen`}>
        <div className="fixed inset-0 grid-bg pointer-events-none" />
        <div className="relative z-10">
          <ErrorBoundary>
            <Navbar />
            {children}
          </ErrorBoundary>
        </div>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
