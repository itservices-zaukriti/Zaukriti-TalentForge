import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ProductPage from '../components/ProductPage'
import StandardPage from '../components/StandardPage'
import { products, routes } from '@/lib/site-data'

export const dynamicParams = false

export function generateStaticParams() { return routes.map((slug) => ({ slug })) }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const product = products.find((item) => item.slug === slug)
  if (product) return { title: product.name, description: product.summary, alternates: { canonical: `/${slug}` } }
  const names: Record<string,string> = { vision:'Our Vision & Story', 'zaukriti-os':'Zaukriti OS', 'enterprise-ai':'Enterprise AI Transformation', research:'Research & Innovation', leadership:'Founder & Leadership', partnerships:'Partnerships', demo:'Request a Demo', pilot:'Pilot Programme', careers:'Careers', contact:'Contact', privacy:'Privacy Policy', terms:'Terms' }
  return { title: names[slug] || 'Zaukriti.AI', alternates: { canonical: `/${slug}` } }
}

export default async function DynamicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = products.find((item) => item.slug === slug)
  if (product) return <ProductPage product={product}/>
  if (!routes.includes(slug)) notFound()
  return <StandardPage slug={slug}/>
}
