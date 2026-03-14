import SectionKicker from './SectionKicker'

function StoryCard({ title, children, kicker, tone = 'accent' }) {
  return (
    <article className={`story-card story-card--${tone}`}>
      <SectionKicker>{kicker}</SectionKicker>
      {title ? <h2>{title}</h2> : null}
      {children}
    </article>
  )
}

export default StoryCard
