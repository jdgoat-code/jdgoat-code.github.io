import Section from './Section.jsx'
import CertBadge from './CertBadge.jsx'
import { certifications } from '../data/siteData.js'

export default function Certifications() {
  return (
    <Section id="certifications" title="Certifications">
      <ul className="certs">
        {certifications.map((c) => (
          <li key={c.title} className="cert">
            <CertBadge mark={c.mark} tone={c.tone} badge={c.badge} label={c.title} />
            <div className="cert__body">
              <h3>{c.title}</h3>
              <p>
                {c.issuer} · {c.year}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
