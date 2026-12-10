
const skills = [
    {
      category: "Frontend",
      technologies: [
        "HTML5", "CSS3", "JavaScript",
        "React", "Vite", "Webpack", "BEM"
      ],
    },
    {
      category: "Backend",
      technologies: [
        "Node.js", "Express", "REST API",
        "JWT", "PHP"
      ],
    },
    {
      category: "Bases de datos",
      technologies: [
        "MongoDB", "MongoDB Atlas",
        "Mongoose", "MySQL"
      ],
    },
    {
      category: "DevOps y herramientas",
      technologies: [
        "Git", "GitHub", "Linux",
        "Netlify", "Render", "Google Cloud",
        "Nginx", "Hostinger"
      ],
    },
    {
      category: "IoT e innovación",
      technologies: [
        "Arduino", "ESP32", "C++",
        "Sensores", "Orange Data Mining"
      ],
    },
    {
      category: "Habilidades profesionales",
      technologies: [
        "Liderazgo", "Gestión de proyectos",
        "Trabajo en equipo",
        "Resolución de problemas"
      ],
    },
  ];
  
  function Skills() {
    return (
      <section className="section" id="habilidades">
        <h2 className="section__title">
          Habilidades técnicas
        </h2>
  
        <div className="skills__grid">
          {skills.map((skill) => (
            <article
              className="skill-card"
              key={skill.category}
            >
              <h3>{skill.category}</h3>
  
              <div className="skill-card__tags">
                {skill.technologies.map((technology) => (
                  <span className="tag" key={technology}>
                    {technology}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }
  
  export default Skills;
  