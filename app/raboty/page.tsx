import type { Metadata } from "next";
import Nav from "../Nav";
import { projects } from "../data";

export const metadata: Metadata = {
  title: "Наши работы",
  description: "Портфолио выполненных работ: полировка, химчистка, оклейка пленкой, тонировка и защита кузова.",
};

export default function WorksPage() {
  return (
    <>
      <Nav />
      <main className="simple-page">
        <p className="eyebrow">Портфолио</p>
        <h1>Наши работы</h1>
        <p>Каждый проект фиксируем по этапам и показываем результат в понятном формате.</p>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.car}>
              <img src={project.image} alt={project.car} />
              <div>
                <span>{project.type} • {project.duration}</span>
                <h3>{project.car}</h3>
                <p>{project.result}</p>
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
