import './globals.css'
import { Inter, Playfair_Display } from 'next/font/google'
import SmoothScroll from '@/components/SmoothScroll'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import SchemaMarkup from '@/components/SchemaMarkup'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '700', '900'],
  display: 'swap',
})

export const metadata = {
  title: {
    default: 'Cornel Bouwer Inc. — Attorneys & Conveyancers',
    template: '%s | Cornel Bouwer Inc.'
  },
  description: 'Expert conveyancing and legal services in Paarl and Silver Lakes, South Africa. Professional property transfers, FICA compliance, and legal consulting.',
  keywords: ['conveyancing attorney', 'property transfer', 'legal services', 'Paarl', 'Silver Lakes', 'South Africa', 'FICA compliance', 'conveyancer'],
  authors: [{ name: 'Cornel Bouwer Inc.' }],
  creator: 'Verdance Systems AI',
  openGraph: {
    title: 'Cornel Bouwer Inc. — Attorneys & Conveyancers',
    description: 'Expert conveyancing and legal services in Paarl and Silver Lakes, South Africa.',
    url: 'https://cornelboowerinc.com',
    siteName: 'Cornel Bouwer Inc.',
    locale: 'en_ZA',
    type: 'website',
    images: [
      {
        url: '/og-default.png',
        width: 1200,
        height: 630,
        alt: 'Cornel Bouwer Inc. — Attorneys & Conveyancers',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cornel Bouwer Inc. — Attorneys & Conveyancers',
    description: 'Expert conveyancing and legal services in South Africa',
    images: ['/og-default.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <SchemaMarkup />
      </head>
      <body className="font-sans">
        <SmoothScroll>
          <a href="#main-content" className="skip-to-main">
            Skip to main content
          </a>
          <Navigation />
          <main id="main-content">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
        </SmoothScroll>
      </body>
    </html>
  )
}
