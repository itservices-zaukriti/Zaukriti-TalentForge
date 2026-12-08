'use client'

import Link from './SiteLink'
import { usePathname } from 'next/navigation'
import { useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import BrandMark from './BrandMark'
import { navigation } from '@/lib/site-data'

export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (open && event.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }}>
      <div className="nav-shell">
        <Link className="wordmark" href="/" aria-label="Zaukriti.AI home" onClick={() => setOpen(false)}>
          <BrandMark />
          <span>Zaukriti<span>.AI</span></span>
        </Link>
        <button ref={menuButton} className="menu-toggle" onClick={() => setOpen((previous) => !previous)} aria-controls="primary-navigation" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="primary-navigation" className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className={pathname === item.href ? 'active' : ''} aria-current={pathname === item.href ? 'page' : undefined} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link className="nav-cta" href="/demo" onClick={() => setOpen(false)}>Request a demo</Link>
        </nav>
      </div>
    </header>
  )
}
