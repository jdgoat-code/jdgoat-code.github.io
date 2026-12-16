import Section from './Section.jsx'
import { flowstate } from '../data/siteData.js'

export default function FeaturedProject() {
  return (
    <Section id="projects" title="Featured project">
      <article className="featured">
        <div className="featured__intro">
          <div className="featured__header">
            {flowstate.logo && (
              <img className="featured__logo" src={flowstate.logo} alt="" width="40" height="40" />
            )}
            <h3>{flowstate.name}</h3>
            <span className="status">{flowstate.status}</span>
          </div>

          <p>{flowstate.description}</p>

          <div className="featured__actions">
            {flowstate.live && (
              <a
                href={flowstate.live}
                className="btn btn--primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open Flowstate <span className="btn__arrow" aria-hidden="true">→</span>
              </a>
            )}
            {flowstate.repo && (
              <a
                href={flowstate.repo}
                className="btn btn--secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub
              </a>
            )}
          </div>
        </div>
        <div className="featured__media">
          <div className="collage">
            {flowstate.desktopShots.map((shot, i) => (
              <a
                key={shot.src}
                className={'collage__shot collage__shot--' + (i === 0 ? 'back' : 'front')}
                href={shot.src}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open screenshot ${i + 1} full size`}
              >
                <img src={shot.src} alt={shot.alt} width="1600" height="1000" loading="lazy" />
              </a>
            ))}
          </div>

          <ul className="phones">
            {flowstate.phoneShots.map((p, i) => (
              <li key={p.src}>
                <a href={p.src} target="_blank" rel="noopener noreferrer" aria-label={`Open phone screenshot ${i + 1} full size`}>
                  <img src={p.src} alt={p.alt} width="540" height="1168" loading="lazy" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="featured__details">
          <div className="featured__col">
            <h4 className="featured__label">Main features</h4>
          <ul className="featured__features">
            {flowstate.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          </div>
          <div className="featured__col">
            <h4 className="featured__label">Built with</h4>
            <ul className="tags">
              {flowstate.tech.map((t) => (
                <li key={t} className="tag">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </Section>
  )
}
