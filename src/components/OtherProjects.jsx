import Section from './Section.jsx'
import ProjectCard from './ProjectCard.jsx'
import { otherProjects } from '../data/siteData.js'

export default function OtherProjects() {
  return (
    <Section id="other-projects" title="Other projects">
      <div className="grid">
        {otherProjects.map((project, i) => (
          <ProjectCard key={i} {...project} />
        ))}
      </div>
    </Section>
  )
}
