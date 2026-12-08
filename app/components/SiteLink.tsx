import type { ComponentProps } from 'react'
import NextLink from 'next/link'

type Props = ComponentProps<'a'> & { href: string }

export default function SiteLink(props: Props) {
  // The static host serves complete HTML pages for navigation.
  return process.env.NEXT_PUBLIC_ZAUKRITI_STATIC_EXPORT === '1'
    ? <a {...props} />
    : <NextLink {...props} />
}
