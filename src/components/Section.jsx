// A reusable wrapper so every section has the same spacing and heading style.
// "children" is whatever you put between <Section>...</Section>.
export default function Section({ id, title, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        {title && <h2 className="section__title">{title}</h2>}
        {children}
      </div>
    </section>
  )
}
