import Link from './SiteLink'
import '../company-initiatives.css'

export default function CompanyInitiatives() {
  return (
    <section className="section company-initiatives" aria-labelledby="company-next-chapter">
      <aside className="company-valuation" aria-labelledby="company-equity-value">
        <div>
          <p className="section-label">First anniversary milestone</p>
          <h2 id="company-equity-value">₹80.907 crore</h2>
        </div>
        <p>A registered valuer estimated the fair equity value of Zaukriti Events Private Limited at this amount as of <time dateTime="2026-11-30">30 November 2026</time>.</p>
      </aside>

      <h2 id="company-next-chapter">Help build AI for everyday life in India</h2>
      <p className="company-initiatives-intro">We invite students, colleges and universities to help us develop and test our four products for learning, health, finance and access to justice. Our goal is to reach speakers of every Indian language.</p>

      <div className="company-initiative-grid">
        <article aria-labelledby="student-internships">
          <h3 id="student-internships">Student internships</h3>
          <p>We welcome students from B.A., B.Com., B.Sc., BBM and BBA programmes, and from fields including psychology, nursing, pharmacy, education, law, languages and technology.</p>
          <p>Interns will learn how applied AI products are built and tested by working on real product requirements and supervised test scenarios. They can help test language, terminology, accessibility and whether each workflow makes sense for the people using it. We plan to offer available full-time roles to top performers after the internship.</p>
          <Link className="button button-primary" href="/careers#internships">Register internship interest</Link>
        </article>
        <article aria-labelledby="education-collaboration">
          <h3 id="education-collaboration">College and university partnerships</h3>
          <p>We invite colleges in India to connect us with students and faculty for internships, domain research and multilingual product testing. We welcome participants who can help us test regional varieties of speech and mixed-language use.</p>
          <p>We also want to work with universities and education providers around the world to develop online courses and learning projects for people in India, with instruction and support in languages learners use.</p>
          <Link className="button button-ghost" href="/partnerships#education-partnerships">Discuss an education partnership</Link>
        </article>
      </div>
    </section>
  )
}
