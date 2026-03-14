function MetricStrip({ value, label }) {
  return (
    <article className="metric-strip">
      <strong>{value}</strong>
      <span>{label}</span>
    </article>
  )
}

export default MetricStrip
