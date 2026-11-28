import Section from './Section.jsx'
import { flowstate } from '../data/siteData.js'

export default function FeaturedProject() {
  return (
    <Section id="projects" title="Featured project">
      <article className="featured">
        <div className="featured__media">
          {flowstate.screenshot ? (
            <img
              src={flowstate.screenshot}
              alt="Screenshot of the Flowstate project board"
              loading="lazy"
            />
          ) : (
            <div className="placeholder" role="img" aria-label="Screenshot placeholder">
              <span>Flowstate screenshot</span>
              <small>Add public/flowstate-screenshot.png</small>
            </div>
          )}
        </div>

        <div className="featured__body">
          <div className="featured__header">
            <h3>{flowstate.name}</h3>
            <span className="status">{flowstate.status}</span>
          </div>

          <p>{flowstate.description}</p>

          <h4 className="featured__label">Main features</h4>
          <ul className="featured__features">
            {flowstate.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>

          <h4 className="featured__label">Built with</h4>
          <ul className="tags">
            {flowstate.tech.map((t) => (
              <li key={t} className="tag">
                {t}
              </li>
            ))}
          </ul>

          <div className="featured__actions">
            {flowstate.repo ? (
              <a
                href={flowstate.repo}
                className="btn btn--secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub
              </a>
            ) : (
              <span className="btn btn--disabled" aria-disabled="true">
                GitHub link coming soon
              </span>
            )}
          </div>
        </div>
      </article>
    </Section>
  )
}
