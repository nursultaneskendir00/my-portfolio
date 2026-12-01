import { Link } from "react-router"

function Home() {
  return (
    <main>
      <h1>Моё портфолио</h1>
      <p>Привет! Меня зовут Нурсултан, я изучаю разработку.</p>
      <p>Я создаю приложения на React и изучаю, как делать удобные сайты.</p>
      <div className="home-links">
      <Link to="/projects">Посмотреть мои проекты</Link>
      <Link to="/about">Узнать обо мне</Link>
      </div>
      </main>
  )
}

export default Home