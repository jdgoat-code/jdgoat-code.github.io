import Section from './Section.jsx'
import { techStack } from '../data/siteData.js'

export default function TechStack() {
  return (
    <Section id="stack" title="Tech stack">
      <ul className="techgrid" aria-label="Technologies I work with">
        {techStack.map((tech) => (
          <li key={tech.name} className="tech">
            <img src={tech.logo} alt="" width="32" height="32" />
            <span>{tech.name}</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
