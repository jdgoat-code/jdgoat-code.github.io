import Section from './Section.jsx'
import { techStack } from '../data/siteData.js'

function TechItem({ name, logo }) {
  return (
    <li className="tech">
      <img src={logo} alt="" width="32" height="32" />
      <span>{name}</span>
    </li>
  )
}

export default function TechStack() {
  return (
    <Section id="stack" title="Tech stack">
      {/* The list is rendered twice so the scroll can loop seamlessly.
          The copy is hidden from screen readers (aria-hidden). */}
      <div className="marquee" role="region" aria-label="Technologies I work with">
        <div className="marquee__track">
          <ul className="marquee__group">
            {techStack.map((tech) => (
              <TechItem key={tech.name} {...tech} />
            ))}
          </ul>
          <ul className="marquee__group" aria-hidden="true">
            {techStack.map((tech) => (
              <TechItem key={tech.name} {...tech} />
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
