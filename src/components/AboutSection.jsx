import StoryCard from './StoryCard'

function AboutSection({ focusAreas }) {
  return (
    <section className="story-grid" id="about">
      <StoryCard kicker="About" title="Less template, more direction." tone="accent">
        <p>
          I am an Information Technology student focused on practical, real-world problem
          solving. I value clear structure, reliable systems, and user experiences that feel
          straightforward and dependable.
        </p>
      </StoryCard>

      <StoryCard kicker="What I Focus On" title="" tone="dark">
        <ul className="story-list">
          {focusAreas.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </StoryCard>
    </section>
  )
}

export default AboutSection
