import { Link, useParams } from "react-router"
import { projects } from "./projects"

function ProjectDetails() {
    const {projectId} = useParams()
    const project=projects[projectId]
    if (!project) {
        return(
            <main>
                <h1>Проект не найден</h1>
                <p>Проект с кодом «{projectId}» не найден.</p>
                <Link to="/projects">← Вернуться к проектам</Link>
                </main>
        )
    }
  return (
    <main>
      <h1>{project.title}</h1>
      <p>{project.description}</p>
      <h2>Технологии</h2>
      <ul>
        {project.technologies.map((technology)=>(
        <li key={technology}>{technology}</li>
        ))}
      </ul>
      <div className="project-links">
      <a href={project.url}>Открыть проект</a>
      {project.githubUrl && (
      <a href={project.githubUrl}>Исходный код</a>
      )}
      <Link to="/projects">← Вернуться к проектам</Link>
      </div>
    </main>
  )
}

export default ProjectDetails