import { profile, links } from '../data/siteData.js'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container">
        <p className="eyebrow">Hi, I'm {profile.name}</p>
        <h1 className="hero__title">{profile.title}</h1>
        <p className="hero__intro">{profile.intro}</p>
        <div className="hero__actions">
          <a href="#projects" className="btn btn--primary">
            View projects
          </a>
          <a
            href={links.resume}
            className="btn btn--secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            View resume
          </a>
        </div>
      </div>
    </section>
  )
}
