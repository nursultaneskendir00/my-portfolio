import { Link } from "react-router"

function Home() {
  return (
    <main>
      <p className="intro-label">Привет, я Нурсултан</p>
      <h1>Начинающий frontend-разработчик</h1>
      <p>Превращаю идеи в работающие веб-приложения.</p>
      <p>Я создаю приложения на React и изучаю, как делать удобные сайты.</p>
      <div className="home-links">
      <Link className="primary-link" to="/projects">Посмотреть мои проекты</Link>
      <Link to="/about">Узнать обо мне</Link>
      </div>
      </main>
  )
}

export default Home