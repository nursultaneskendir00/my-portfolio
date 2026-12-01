import { Link } from "react-router"

function Projects() {
  return (
    <main>
      <h1>Мои проекты</h1>
      <section className="project-card">
  <h2>Трекер задач</h2>
  <p>Приложение для управления задачами на React.</p>
  <div className="project-links">
  <Link to="/projects/tracker">Подробнее о проекте</Link>
  <a href="https://nursultaneskendir00.github.io/react-task-tracker/">
    Открыть проект
  </a>
  </div>
</section>
<section className="project-card">
  <h2>Каталог стран</h2>
  <p>Поиск, фильтрация и избранные страны.</p>
  <div className="project-links">
  <Link to="/projects/countries">Подробнее о проекте</Link>
  <a href="https://nursultaneskendir00.github.io/countries-catalog/">
    Открыть проект
  </a>
  </div>
</section>
    </main>
  )
}

export default Projects