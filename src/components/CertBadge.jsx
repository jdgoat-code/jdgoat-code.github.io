// A small badge shown next to each certification.
// If the certification has a "badge" image path, that image is used.
// Otherwise we draw a simple text badge (see .badge in global.css).
export default function CertBadge({ mark, tone = 'slate', badge, label }) {
  if (badge) {
    return <img className="badge-img" src={badge} alt={label} loading="lazy" />
  }
  return (
    <span className={`badge badge--${tone}`} aria-hidden="true">
      {mark}
    </span>
  )
}
