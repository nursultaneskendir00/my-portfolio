import { Link } from "react-router"
import { projects } from "./projects.js"

function Projects() {
  return (
    <main>
      <h1>Мои проекты</h1>
      <section className="project-card">
  <h2>{projects.tracker.title}</h2>
  <p>{projects.tracker.shortDescription}</p>
  <div className="project-links">
  <Link to="/projects/tracker">Подробнее о проекте</Link>
  <a href={projects.tracker.url}>
    Открыть проект
  </a>
  </div>
</section>
<section className="project-card">
  <h2>{projects.countries.title}</h2>
  <p>{projects.countries.shortDescription}</p>
  <div className="project-links">
  <Link to="/projects/countries">Подробнее о проекте</Link>
  <a href={projects.countries.url}>
    Открыть проект
  </a>
  </div>
</section>
    </main>
  )
}

export default Projects