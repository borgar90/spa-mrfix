import './globals.css'
import { Inter } from 'next/font/google'
import type { Metadata } from 'next'
import Script from 'next/script'
import { Analytics } from '@vercel/analytics/react'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_URL || 'http://localhost:3000'),
  title: '2 Clean Universal',
  description: 'Det eneste rengjøringsmiddelet du trenger.',
  keywords: ['rengjøring', 'polering', 'naturlig', '2 Clean'],
  openGraph: {
    title: '2 Clean Universal',
    description: 'Naturlig, bærekraftig og utrolig drøyt.',
    type: 'website',
    url: 'https://example.com',
    images: [{ url: '/og-image.svg', width: 1200, height: 630, alt: '2 Clean Universal' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: '2 Clean Universal',
    description: 'Naturlig, bærekraftig og utrolig drøyt.',
    images: ['/og-image.svg']
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="no" className="scroll-smooth">
      <body className={`${inter.className} bg-brand-cream text-brand-dark antialiased`}>
        {/* Google Analytics (optional) */}
        {process.env.NEXT_PUBLIC_GA_ID ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);} 
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
              `}
            </Script>
          </>
        ) : null}
        {children}
        <Analytics />
      </body>
    </html>
  )
}
