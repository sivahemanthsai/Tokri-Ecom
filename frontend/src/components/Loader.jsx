// Reusable loading indicator with page-level and inline button variants.
export default function Loader({ label = 'Loading…', inline = false }) {
  if (inline) {
    return (
      <span className="spinner-wrap" role="status" aria-live="polite">
        <span className="spinner" aria-hidden="true" />
        <span>{label}</span>
      </span>
    )
  }

  return (
    <div className="loader-box" role="status" aria-live="polite">
      <div className="loader-dots" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <p>{label}</p>
    </div>
  )
}
