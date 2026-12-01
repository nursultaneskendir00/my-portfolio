import { projects } from "./projects.js"
import ProjectCard from "./ProjectCard.jsx"

function Projects() {
  return (
    <main>
      <h1>Мои проекты</h1>
      <ProjectCard project={projects.tracker} projectId="tracker"/>
      <ProjectCard project={projects.countries} projectId="countries"/>
    </main>
  )
}

export default Projects