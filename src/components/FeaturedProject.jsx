import { useState } from 'react'
import Section from './Section.jsx'
import { flowstate } from '../data/siteData.js'

export default function FeaturedProject() {
  const [active, setActive] = useState(flowstate.desktopShots[0].id)
  const shot = flowstate.desktopShots.find((s) => s.id === active) || flowstate.desktopShots[0]

  return (
    <Section id="projects" title="Featured project">
      <article className="featured">
        <div className="featured__media">
          <div className="shots__tabs" role="tablist" aria-label="Flowstate desktop screenshots">
            {flowstate.desktopShots.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={s.id === active}
                className={'shots__tab' + (s.id === active ? ' is-active' : '')}
                onClick={() => setActive(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>
          <a
            href={shot.src}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open the ${shot.label} screenshot full size`}
          >
            <img src={shot.src} alt={shot.alt} width="1600" height="1000" loading="lazy" />
          </a>

          <p className="featured__label shots__caption">On a phone</p>
          <ul className="phones">
            {flowstate.phoneShots.map((p) => (
              <li key={p.src}>
                <a href={p.src} target="_blank" rel="noopener noreferrer" aria-label={`Open the phone ${p.label} screenshot full size`}>
                  <img src={p.src} alt={p.alt} width="540" height="1168" loading="lazy" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="featured__body">
          <div className="featured__header">
            {flowstate.logo && (
              <img className="featured__logo" src={flowstate.logo} alt="" width="40" height="40" />
            )}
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
      </article>
    </Section>
  )
}
