import { Link } from "react-router"

function NotFound() {
  return (
    <main>
      <h1>Страница не найдена</h1>
      <p>Проверь адрес или вернись на главную.</p>
      <Link to="/">Вернуться на главную</Link>
    </main>
  )
}

export default NotFound