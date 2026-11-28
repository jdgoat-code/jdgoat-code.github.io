import Section from './Section.jsx'
import { links } from '../data/siteData.js'

export default function Resume() {
  return (
    <Section id="resume" title="Resume">
      <div className="panel">
        <p>View my resume as a PDF. It opens in a new tab.</p>
        <a
          href={links.resume}
          className="btn btn--primary"
          target="_blank"
          rel="noopener noreferrer"
        >
          View resume
        </a>
      </div>
    </Section>
  )
}
