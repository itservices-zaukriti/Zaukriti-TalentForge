import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ProductPage from '../components/ProductPage'
import StandardPage from '../components/StandardPage'
import { products, routes } from '@/lib/site-data'

export const dynamicParams = false

const previewSlug = 'design-system-preview'
const includeWorkbench = process.env.ZAUKRITI_WORKBENCH_PREVIEW === '1'

export function generateStaticParams() {
  return (includeWorkbench ? [...routes, previewSlug] : routes).map(slug => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  if (includeWorkbench && slug === previewSlug) return { title: 'Design System Workbench', robots: { index: false, follow: false } }
  const product = products.find((item) => item.slug === slug)
  if (product) return { title: product.name, description: product.summary, alternates: { canonical: `/${slug}` } }
  const names: Record<string,string> = { vision:'Our Vision & Story', 'zaukriti-os':'Zaukriti OS', 'enterprise-ai':'Enterprise AI Transformation', research:'Research & Innovation', leadership:'Founder & Leadership', partnerships:'Partnerships', demo:'Request a Demo', pilot:'Pilot Programme', careers:'Careers', contact:'Contact', privacy:'Privacy Policy', terms:'Terms' }
  return { title: names[slug] || 'Zaukriti.AI', alternates: { canonical: `/${slug}` } }
}

export default async function DynamicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (includeWorkbench && slug === previewSlug) {
    const { default: Workbench } = await import('@/design-system/Workbench')
    return <Workbench />
  }
  const product = products.find((item) => item.slug === slug)
  if (product) return <ProductPage product={product}/>
  if (!routes.includes(slug)) notFound()
  return <StandardPage slug={slug}/>
}
