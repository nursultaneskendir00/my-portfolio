import Home from "./Home"
import About from "./About"
import { Routes, Route, NavLink } from "react-router"
import Projects from "./Projects.jsx"
import NotFound from "./NotFound"
import ProjectDetails from "./ProjectDetails"

function App() {
    return (
      <>
      <nav>
        <NavLink to="/">Главная</NavLink>
        <NavLink to="/about">Обо мне</NavLink>
        <NavLink to="/projects">Мои проекты</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/projects" element={<Projects />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/projects/:projectId" element={<ProjectDetails />} />
      </Routes>
      </>
     )
}

export default App