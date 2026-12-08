import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ProductPage from '../components/ProductPage'
import StandardPage from '../components/StandardPage'
import TrustCentre from '../components/TrustCentre'
import { products, routes } from '@/lib/site-data'

export const dynamicParams = false

const previewSlug = 'design-system-preview'
const previousOSSlug = 'zaukriti-os'
const includeWorkbench = process.env.ZAUKRITI_WORKBENCH_PREVIEW === '1'

export function generateStaticParams() {
  return (includeWorkbench ? [...routes, previousOSSlug, previewSlug] : [...routes, previousOSSlug]).map(slug => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug: requestedSlug } = await params
  const slug = requestedSlug === previousOSSlug ? 'os' : requestedSlug
  if (includeWorkbench && slug === previewSlug) return { title: 'Design System Workbench', robots: { index: false, follow: false } }
  const product = products.find((item) => item.slug === slug)
  if (product) return { title: product.name, description: product.summary, alternates: { canonical: `/${slug}` } }
  if (slug === 'trust') return { title: 'Enterprise Trust Centre', description: 'Standards, regulatory applicability, interoperability and scoped assurance across the Zaukriti portfolio.', alternates: { canonical: '/trust' } }
  const names: Record<string,string> = { vision:'Our Vision & Story', os:'Zaukriti OS', 'enterprise-ai':'Enterprise AI Transformation', research:'Research & Innovation', leadership:'Founder & Leadership', partnerships:'Partnerships', demo:'Request a Demo', pilot:'Pilot Programme', careers:'Careers', contact:'Contact', privacy:'Privacy Policy', terms:'Terms', trust:'Enterprise Trust Centre' }
  return { title: names[slug] || 'Zaukriti.AI', alternates: { canonical: `/${slug}` } }
}

export default async function DynamicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug: requestedSlug } = await params
  const slug = requestedSlug === previousOSSlug ? 'os' : requestedSlug
  if (includeWorkbench && slug === previewSlug) {
    const { default: Workbench } = await import('@/design-system/Workbench')
    return <Workbench />
  }
  const product = products.find((item) => item.slug === slug)
  if (product) return <ProductPage product={product}/>
  if (!routes.includes(slug)) notFound()
  if (slug === 'trust') return <TrustCentre />
  return <StandardPage slug={slug}/>
}
