import { Link } from "react-router"

function NotFound() {
  return (
    <main>
      <h1>Страница не найдена</h1>
      <p>Проверь адрес, вернись на главную или посмотри проекты.</p>
      <div className="project-links">
      <Link to="/">Вернуться на главную</Link>
      <Link to="/projects">Посмотреть проекты</Link>
      </div>
    </main>
  )
}

export default NotFound