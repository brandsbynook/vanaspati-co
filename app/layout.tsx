import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'The Vanaspati Co. | Wholesale Fruit Plants',
  description: 'The Vanaspati Co. is India\'s premium wholesale nursery for grafted fruit plants, rare cultivars, and commercial orchard supply.',
  generator: 'v0.app',
  metadataBase: new URL('https://www.vanaspatiplants.store'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'The Vanaspati Co. | Wholesale Fruit Plants',
    description: 'The Vanaspati Co. is India\'s premium wholesale nursery for grafted fruit plants, rare cultivars, and commercial orchard supply.',
    url: 'https://www.vanaspatiplants.store/',
    siteName: 'The Vanaspati Co.',
    locale: 'en_IN',
    type: 'website',
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#F2EFE9',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
