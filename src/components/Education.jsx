
const education = [
    {
      id: 1,
      icon: "🎓",
      degree: "Doctorado en Tecnologías de la Información",
      institution: "IMFE",
      period: "2026 - Actualidad",
      description:
        "Investigación aplicada en IoT, inteligencia artificial y sistemas inteligentes.",
    },
    {
      id: 2,
      icon: "💻",
      degree: "Full Stack Web Developer",
      institution: "TripleTen",
      period: "2026",
      description:
        "Desarrollo web con JavaScript, React, Node.js, Express, MongoDB y APIs REST.",
    },
    {
      id: 3,
      icon: "📊",
      degree: "Maestría en Administración de Negocios",
      institution: "Universidad Interamericana para el Desarrollo",
      period: "2021 - 2023",
      description:
        "Administración, liderazgo, gestión y planeación estratégica.",
    },
    {
      id: 4,
      icon: "🖥️",
      degree: "Ingeniería en Sistemas Computacionales",
      institution: "Instituto Tecnológico de Durango",
      period: "2001 - 2005",
      description:
        "Formación profesional en programación, sistemas computacionales y tecnologías de la información.",
    },
  ];
  
  function Education() {
    return (
      <section className="section" id="educacion">
        <h2 className="section__title">
          Formación académica
        </h2>
  
        <div className="education__grid">
          {education.map((item) => (
            <article
              className="education-card"
              key={item.id}
            >
              <span className="education-card__icon">
                {item.icon}
              </span>
  
              <p className="education-card__period">
                {item.period}
              </p>
  
              <h3>{item.degree}</h3>
  
              <h4>{item.institution}</h4>
  
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    );
  }
  
  export default Education;
  