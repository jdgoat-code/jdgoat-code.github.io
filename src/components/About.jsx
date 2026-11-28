import Section from './Section.jsx'

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="prose">
        <p>
          I'm a Computer Science student (Software Engineering) at Far Eastern
          University – Alabang, expected to graduate in 2027. I learn best by
          building, and I enjoy turning ideas into practical applications and
          working through the problems that come up along the way.
        </p>
        <p>
          My main project is Flowstate, a gamified web app for task management and team
          collaboration. Building it has given me hands-on experience with React,
          Node.js, and Supabase, and with designing features around how people
          actually work together.
        </p>
        <p>
          I'm continuing to grow my skills in frontend and full-stack
          development, and I'm looking for opportunities to learn from a team
          while contributing to real products.
        </p>
      </div>
    </Section>
  )
}
