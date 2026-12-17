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
    <section className="section leadership-story" aria-labelledby="naresh-malladi">
      <div className="leadership-main">
        <h2 id="naresh-malladi">Naresh Kumar Malladi</h2>
        <p className="leadership-lead">From event management and field engineering to a company built around everyday needs.</p>
        <p>Naresh began managing events at a young age, working in the industry from 2004 to 2007. He later moved into service engineering for heavy earthmoving equipment, tower cranes and Bobcat loaders. That work taught him how much depends on practical judgment, the people on site and the ability to solve problems as they happen.</p>
        <p>He brought that experience to small businesses and independent operators, helping them win work and develop new business. Studying how organisations in other markets operated made him think about the tools and support that smaller operators could use. Events were his first business, and he returned to that industry with an idea for connecting organisers and independent service providers.</p>
        <p>As the events platform took shape, Naresh and his family asked how often people would use it and whose lives it would improve. Reading spiritual works and accounts of leaders such as Ratan Tata helped them think about the wider responsibilities of a business. They chose to work on four recurring needs across learning, health, financial well-being and access to justice.</p>
      </div>
      <div className="leadership-profiles">
        <article aria-labelledby="nagaphani-buddepu">
          <h2 id="nagaphani-buddepu">Nagaphani Buddepu</h2>
          <p>Naresh’s wife, Nagaphani, took a complementary path through study and technology. With his support, she pursued three master’s degrees and professional certifications. Her work spans AI research, enterprise platforms and digital product delivery in fields such as healthcare, finance and telecommunications.</p>
          <p>Her experience helped the family connect the problems they saw in everyday life with what software could do. One of her early explorations was Vital Halo AI, the healthcare concept that helped shape VuHalo.</p>
        </article>
        <article aria-labelledby="sai-kumar-malladi">
          <h2 id="sai-kumar-malladi">Venkata Satya Narayana Sai Kumar Malladi</h2>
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
