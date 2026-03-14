import ProjectCard from './ProjectCard'
import SectionKicker from './SectionKicker'

function ProjectsSection({ projects }) {
  return (
    <section className="projects" id="work">
      <div className="projects__intro">
        <SectionKicker>Selected Work</SectionKicker>
        <h2>Projects arranged like features instead of generic cards.</h2>
      </div>

      <div className="projects__layout">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={index}
            featured={index === 0}
          />
        ))}
      </div>
    </section>
  )
}

export default ProjectsSection
