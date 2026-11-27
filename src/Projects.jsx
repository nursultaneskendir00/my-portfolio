import { Link } from "react-router"

function Projects() {
  return (
    <main>
      <h1>Мои проекты</h1>
      <section>
  <h2>Трекер задач</h2>
  <p>Приложение для управления задачами на React.</p>
  <Link to="/projects/tracker">Подробнее о проекте</Link>
  <a href="https://nursultaneskendir00.github.io/react-task-tracker/">
    Открыть проект
  </a>
</section>
<section>
  <h2>Каталог стран</h2>
  <p>Поиск, фильтрация и избранные страны.</p>
  <Link to="/projects/countries">Подробнее о проекте</Link>
  <a href="https://nursultaneskendir00.github.io/countries-catalog/">
    Открыть проект
  </a>
</section>
    </main>
  )
}

export default Projects