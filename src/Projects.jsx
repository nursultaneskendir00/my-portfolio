import { projects } from "./projects.js"
import ProjectCard from "./ProjectCard.jsx"
import { useState } from "react"

function Projects() {
  const projectEntries = Object.entries(projects)
  const [search, setSearch] = useState("")
  const filteredProjects = projectEntries.filter(([, project]) =>
  project.title.toLowerCase().includes(search.trim().toLowerCase()
))
  return (
    <main>
      <h1>Мои проекты</h1>
      <input 
      type="search"
      className="project-search"
      aria-label="Поиск проектов"
      placeholder="Найти проект"
      value={search}
      onChange={(event) => setSearch(event.target.value)} 
      />
      <button 
      className="clear-for-button"
      type="button"
      disabled={search === ""}
      onClick={() => setSearch("")}>
        Очистить поле
      </button>
      <div className="project-count">
      <p>Всего проектов: {projectEntries.length}.</p>
      <p>Найдено проектов: {filteredProjects.length}.</p>
      </div>
      {projectEntries.length === 0 && (
        <p>Пока проектов нет.</p>
      )}
      {projectEntries.length > 0 && filteredProjects.length === 0 && (
        <p>По запросу ничего не найдено.</p>
      )}
      {filteredProjects.map(([projectId, project]) => (
  <ProjectCard key={projectId} project={project} projectId={projectId}/>
))}
    </main>
  )
}

export default Projects