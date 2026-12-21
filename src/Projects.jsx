import { projects } from "./projects.js"
import ProjectCard from "./ProjectCard.jsx"

function Projects() {
  const projectEntries = Object.entries(projects)
  return (
    <main>
      <h1>Мои проекты</h1>
      <div className="project-count">
      <p>Всего проектов: {projectEntries.length}.</p> </div>
      {projectEntries.length === 0 && (
        <p>Пока проектов нет.</p>
      )}
      {projectEntries.map(([projectId, project]) => (
  <ProjectCard key={projectId} project={project} projectId={projectId} />
))}
    </main>
  )
}

export default Projects