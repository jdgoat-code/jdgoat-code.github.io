import Section from './Section.jsx'
import ProjectCard from './ProjectCard.jsx'
import { otherProjects, links } from '../data/siteData.js'

export default function OtherProjects() {
  return (
    <Section id="other-projects" title="Future projects">
      {otherProjects.length > 0 ? (
        <div className="grid">
          {otherProjects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      ) : (
        <div className="coming-soon">
          <h3>More projects coming soon</h3>
          <p>
            Flowstate is my main focus right now, and I have more ideas on the way.
            New projects will show up here as I build them.
          </p>
          <a href={links.github} className="link" target="_blank" rel="noopener noreferrer">
            Follow along on GitHub →
          </a>
        </div>
      )}
    </Section>
  )
}
