import Section from './Section.jsx'
import { links } from '../data/siteData.js'

export default function Resume() {
  return (
    <Section id="resume" title="Resume">
      <div className="panel">
        <p>Download a copy of my resume as a PDF.</p>
        <a href={links.resume} download className="btn btn--primary">
          Download resume (PDF)
        </a>
      </div>
    </Section>
  )
}
