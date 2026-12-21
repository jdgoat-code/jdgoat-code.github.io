import { profile, links } from '../data/siteData.js'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div className="hero__text">
          <p className="hero__greeting">
            Hi, I'm <span className="hero__name">{profile.name}</span>
          </p>
          <h1 className="hero__title">{profile.title}</h1>

          <div className="hero__intro">
            <p>
              Computer Science student specializing in{' '}
              <strong className="em">Software Engineering</strong>, driven by an interest
              in building practical, user-focused applications. I enjoy transforming ideas into
              functional products, solving real-world problems, and continuously refining my skills
              through hands-on development.
            </p>
            <p>
              Currently building <strong className="em">Flowstate</strong>, a gamified
              project and task management web app for teams, with an optional AI planner
              (bring your own Gemini key, or run it locally) and privacy and security built in.
            </p>
          </div>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              View projects <span className="btn__arrow" aria-hidden="true">→</span>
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

        {profile.photo && (
          <div className="hero__photo">
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.fullName}`}
              width="760"
              height="1280"
            />
          </div>
        )}
      </div>
    </section>
  )
}
