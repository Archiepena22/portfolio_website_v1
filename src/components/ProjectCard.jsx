import SectionKicker from './SectionKicker'

function ProjectCard({ project, index, featured = false }) {
  const cardClassName = featured ? 'project-block project-block--feature' : 'project-block'

  return (
    <article className={cardClassName}>
      <div className="project-block__meta">
        <SectionKicker>{project.tag}</SectionKicker>
        <span className="project-block__number">0{index + 1}</span>
      </div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
    </article>
  )
}

export default ProjectCard
