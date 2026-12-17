import Link from './SiteLink'
import '../leadership.css'

const anniversaryArticle = 'https://www.linkedin.com/pulse/zaukritiai-turns-one-four-products-shared-foundation-zaukriti-ai--21nbc'

const productLinks = [
  { href: '/yufern', name: 'YuFern', focus: 'Learning' },
  { href: '/vuhalo', name: 'VuHalo', focus: 'Health' },
  { href: '/phalavista', name: 'PhalaVista', focus: 'Financial well-being' },
  { href: '/gaalume', name: 'GaaLume', focus: 'Access to justice' },
]

export default function LeadershipStory() {
  return <>
    <section className="section leadership-story" aria-label="Leadership and core team">
      <div className="leadership-profiles">
        <article aria-labelledby="naresh-malladi">
          <h2 id="naresh-malladi">Naresh Kumar Malladi</h2>
          <p className="leadership-role">Full-time Director</p>
          <p>Naresh dedicates his working time to leading Zaukriti.AI and carrying its founding vision into the company’s day-to-day work. He began managing events at a young age, working in the industry from 2004 to 2007, and went on to service heavy earthmoving equipment, tower cranes and Bobcat loaders.</p>
          <p>He helped small businesses and independent operators win work, studied how organisations in other markets operated, and returned to his first industry with an idea for connecting event organisers and independent service providers. As the platform took shape, he asked how often people would use it and whose lives it would improve.</p>
          <p>Reading spiritual works and accounts of leaders such as Ratan Tata helped him rethink what he wanted the company to do. He and his family focused on four recurring needs across learning, health, financial well-being and access to justice, with Zaukriti OS as the shared foundation.</p>
        </article>
        <article aria-labelledby="nagaphani-buddepu">
          <h2 id="nagaphani-buddepu">Nagaphani Buddepu</h2>
          <p className="leadership-role">Director and Strategic Advisor</p>
          <p>Nagaphani advises Zaukriti.AI on technology, product direction, business decisions and long-term strategy. She began tutoring students in Classes XI and XII at around 15 or 16, joined Satyam at 19, and has spent nearly two decades in IT.</p>
          <p>With Naresh’s support, she pursued three master’s degrees and professional certifications. Her experience spans AI research, enterprise platforms and digital product delivery in fields such as healthcare, finance and telecommunications. Her early healthcare concept, Vital Halo AI, helped shape VuHalo.</p>
        </article>
        <article aria-labelledby="lakshmi-malavika">
          <h2 id="lakshmi-malavika">Lakshmi Malavika</h2>
          <p className="leadership-role">First Full-Time Hire · Field Research and Testing</p>
          <p>Lakshmi Malavika was Zaukriti.AI’s first full-time hire from outside the founding team. She researches how people and small organisations earn, spend and make decisions in practice, and brings those findings into product discussions.</p>
          <p>She tests product workflows and helps the team research relevant laws and standards across markets. Her work brings real operating conditions and local requirements into design and testing early, when the team can still act on them.</p>
        </article>
        <article aria-labelledby="sai-kumar-malladi">
          <h2 id="sai-kumar-malladi">Venkata Satya Narayana Sai Kumar Malladi</h2>
          <p className="leadership-role">Core Technology and End-to-End Development</p>
          <p>Sai Kumar leads core technology and end-to-end development across the products and Zaukriti OS. Like his father, he began pursuing entrepreneurial ideas young, at around 14 or 15.</p>
          <p>Sai Kumar explored technology through projects such as a sensor that could water a plant and a robot that responded to colour. At an IIT Madras entrepreneurship programme, he presented an idea for shopping across multiple carts. He continued exploring 3D printing and software ideas through a youth entrepreneurship programme at IIT Bombay.</p>
          <p>Moving between languages and curricula helped the family see how much a learning environment can affect a student’s ability to show what they understand. That experience informed YuFern. Sai Kumar’s curiosity about Nagaphani’s Vital Halo AI concept also became part of the story behind VuHalo.</p>
          <p><a className="text-link" href={anniversaryArticle}>Read Zaukriti.AI’s anniversary story</a></p>
        </article>
      </div>
    </section>
    <section className="section leadership-products" aria-labelledby="leadership-shared-foundation">
      <h2 id="leadership-shared-foundation">Four everyday needs, one shared foundation</h2>
      <p>Zaukriti OS is the shared software foundation for four specialist products. They are designed to help people find, understand and act on information in a language they know.</p>
      <ul className="leadership-product-links">
        {productLinks.map(product => <li key={product.href}><Link href={product.href}><strong>{product.name}</strong><span>{product.focus}</span></Link></li>)}
      </ul>
      <Link className="text-link" href="/os">Explore Zaukriti OS</Link>
    </section>
  </>
}
