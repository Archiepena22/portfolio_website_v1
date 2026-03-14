function SectionKicker({ children, className = '' }) {
  const kickerClassName = className ? `section-kicker ${className}` : 'section-kicker'

  return <p className={kickerClassName}>{children}</p>
}

export default SectionKicker
