import Section from './Section.jsx'
import { techStack } from '../data/siteData.js'

export default function TechStack() {
  return (
    <Section id="stack" title="Tech stack">
      <ul className="tags" aria-label="Technologies">
        {techStack.map((tech) => (
          <li key={tech} className="tag tag--lg">
            {tech}
          </li>
        ))}
      </ul>
    </Section>
  )
}
