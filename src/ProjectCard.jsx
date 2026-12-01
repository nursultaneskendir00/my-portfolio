import { Link } from "react-router"

function ProjectCard({ project, projectId }) {
  return (
    <section className="project-card">
      <h2>{project.title}</h2>
      <p>{project.shortDescription}</p>
      <div className="project-links">
        <Link to={`/projects/${projectId}`}>Подробнее о проекте</Link>
        <a href={project.url}>Открыть проект</a>
      </div>
    </section>
  )
}

export default ProjectCard