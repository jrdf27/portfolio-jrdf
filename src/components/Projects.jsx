
import projects from "../data/projects";

function Projects() {
  return (
    <section className="section" id="proyectos">
      <h2 className="section__title">
        Proyectos destacados
      </h2>

      <p className="section__description">
        Soluciones tecnológicas que he desarrollado
        aplicando mis conocimientos de programación,
        ingeniería e innovación.
      </p>

      <div className="projects__grid">
        {projects.map((project) => (
          <article
            className="project-card"
            key={project.id}
          >
            <img
              className="project-card__image"
              src={project.image}
              alt={project.title}
              loading="lazy"
            />

            <div className="project-card__content">
              <span className="project-card__status">
                {project.status}
              </span>

              <p className="project-card__category">
                {project.category}
              </p>

              <h3>{project.title}</h3>

              <p className="project-card__description">
                {project.description}
              </p>

              <div className="project-card__tags">
                {project.technologies.map((technology) => (
                  <span className="tag" key={technology}>
                    {technology}
                  </span>
                ))}
              </div>

              <div className="project-card__links">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button button--primary"
                  >
                    Ver proyecto
                  </a>
                )}

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button button--secondary"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
