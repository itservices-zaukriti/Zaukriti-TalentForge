import Link from './SiteLink'
import BrandMark from './BrandMark'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="wordmark"><BrandMark /><span>Zaukriti<span>.AI</span></span></div>
          <p>Intelligence Without Boundaries</p>
          <small>Zaukriti Events Private Limited<br />Visakhapatnam, Andhra Pradesh, India</small>
        </div>
        <div>
          <strong>Explore</strong>
          <Link href="/vision">Vision & story</Link>
          <Link href="/os">Zaukriti OS</Link>
          <Link href="/enterprise-ai">Enterprise AI</Link>
          <Link href="/research">Research</Link>
        </div>
        <div>
          <strong>Engage</strong>
          <Link href="/partnerships">Partnerships</Link>
          <Link href="/pilot">Pilot programme</Link>
          <Link href="/careers">Careers</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <strong>Legal</strong>
          <Link href="/trust">Trust Centre</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <a href="mailto:hello@zaukriti.ai">hello@zaukriti.ai</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Zaukriti Events Private Limited.</span>
        <span>AI is our technology. Human empowerment is our purpose.</span>
      </div>
    </footer>
  )
}
