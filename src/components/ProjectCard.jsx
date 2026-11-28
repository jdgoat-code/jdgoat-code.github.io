// Reusable card. Props are the "inputs" a parent passes in.
export default function ProjectCard({ title, description, tech = [], repo, placeholder }) {
  return (
    <article className={`card ${placeholder ? 'card--placeholder' : ''}`}>
      <h3>{title}</h3>
      {placeholder && <span className="status status--muted">Placeholder</span>}
      <p>{description}</p>
      <ul className="tags">
        {tech.map((t) => (
          <li key={t} className="tag">
            {t}
          </li>
        ))}
      </ul>
      {repo && (
        <a href={repo} className="link" target="_blank" rel="noopener noreferrer">
          View on GitHub →
        </a>
      )}
    </article>
  )
}
