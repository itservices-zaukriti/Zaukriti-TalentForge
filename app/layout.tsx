import type { Metadata, Viewport } from 'next'
import './globals.css'
import './cinematic.css'
import './trust.css'
import SiteHeader from './components/SiteHeader'
import SiteFooter from './components/SiteFooter'

export const metadata: Metadata = {
  metadataBase: new URL('https://zaukriti.ai'),
  title: { default: 'Zaukriti.AI — Intelligence Without Boundaries', template: '%s | Zaukriti.AI' },
  description: 'Human-centric enterprise AI for education, healthcare, finance and justice—powered by one governed intelligence foundation.',
  applicationName: 'Zaukriti.AI',
  icons: { icon: '/logo.png', apple: '/logo.png' },
  keywords: ['enterprise AI', 'multilingual AI', 'education AI', 'healthcare AI', 'financial intelligence', 'legal technology', 'India'],
  authors: [{ name: 'Zaukriti Events Private Limited' }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website', locale: 'en_IN', siteName: 'Zaukriti.AI', url: 'https://zaukriti.ai',
    title: 'Zaukriti.AI — Intelligence Without Boundaries',
    description: 'AI is our technology. Human empowerment is our purpose.',
    images: [{ url: '/brand/intelligence-without-boundaries.png', width: 1774, height: 887, alt: 'Four human moments connected by one intelligence foundation' }],
  },
  twitter: { card: 'summary_large_image', title: 'Zaukriti.AI — Intelligence Without Boundaries', description: 'AI is our technology. Human empowerment is our purpose.', images: ['/brand/intelligence-without-boundaries.png'] },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#06101f', colorScheme: 'dark light' }

const jsonLd = {
  '@context': 'https://schema.org', '@type': 'Organization', name: 'Zaukriti.AI', legalName: 'Zaukriti Events Private Limited',
  url: 'https://zaukriti.ai', logo: 'https://zaukriti.ai/logo.png',
  slogan: 'Intelligence Without Boundaries', email: 'hello@zaukriti.ai',
  description: 'Human-centric enterprise AI technology company for education, healthcare, finance and justice.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <SiteHeader />
    <div id="main-content" tabIndex={-1}>{children}</div>
    <SiteFooter />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
  </body></html>
}
