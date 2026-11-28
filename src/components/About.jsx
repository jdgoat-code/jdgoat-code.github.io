import Section from './Section.jsx'

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="about-copy">
        <p className="about-copy__lead">
          I'm a <strong className="em">Software Engineering</strong> student at{' '}
          <strong className="em">Far Eastern University – Alabang</strong>, expected to graduate in{' '}
          <strong className="em">2027</strong>, with a strong interest in building practical,
          user-focused software. I enjoy turning ideas into functional applications, exploring new
          technologies, and solving the challenges that come with bringing a product to life.
        </p>
        <p>
          My main project, <strong className="em">Flowstate</strong>, is a gamified task management
          and team collaboration web application designed to make productivity more engaging
          through interactive workflows and gamification. Developing it has given me hands-on
          experience with <strong className="em">React</strong>,{' '}
          <strong className="em">Node.js</strong>, and <strong className="em">Supabase</strong>,
          while allowing me to explore the entire development process—from designing features and
          structuring systems to improving the overall user experience.
        </p>
        <p>
          I'm continuously developing my skills in frontend and full-stack engineering, with a
          particular interest in creating software that is both technically sound and genuinely
          useful. I'm always open to opportunities where I can collaborate with others, learn from
          experienced developers, and contribute to building meaningful products.
        </p>
      </div>
    </Section>
  )
}
