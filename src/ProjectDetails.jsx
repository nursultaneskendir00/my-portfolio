import { Link, useParams } from "react-router"

const projects= {
    tracker: {
        title: "Трекер задач",
        description: "Приложение для создания и управления задачами. В нём можно отмечать выполненные задачи, искать, фильтровать и сортировать их, а также сохранять данные в браузере.",
        technologies: ["React", "JavaScript", "CSS", "localStorage"],
        url: "https://nursultaneskendir00.github.io/react-task-tracker/"
     },
     countries: {
        title: "Каталог стран",
        description: "Каталог загружает данные о странах из API. В нём можно искать страны и столицы, фильтровать по регионам, сортировать и добавлять страны в избранное. Избранное сохраняется в браузере.",
        technologies: ["React", "JavaScript", "CSS", "API", "localStorage"],
        url: "https://nursultaneskendir00.github.io/countries-catalog/"
     }
}

function ProjectDetails() {
    const {projectId} = useParams()
    const project=projects[projectId]
    if (!project) {
        return(
            <main>
                <h1>Проект не найден</h1>
                <p>Проект с кодом «{projectId}» не найден.</p>
                <Link to="/projects">← Вернуться к проектам</Link>
                </main>
        )
    }
  return (
    <main>
      <h1>{project.title}</h1>
      <p>{project.description}</p>
      <h2>Технологии</h2>
      <ul>
        {project.technologies.map((technology)=>(
        <li key={technology}>{technology}</li>
        ))}
      </ul>
      <div className="project-links">
      <a href={project.url}>Открыть проект</a>
      <Link to="/projects">← Вернуться к проектам</Link>
      </div>
    </main>
  )
}

export default ProjectDetails