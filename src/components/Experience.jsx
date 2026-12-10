
const experience = [
    {
      id: 1,
      position: "Jefe del Departamento de Ciencias Básicas",
      company: "Tecnológico Nacional de México",
      location: "Campus El Salto, Durango, México",
      period: "Actualidad · 12 años de experiencia",
      activities: [
        "Coordinación y liderazgo de equipos académicos.",
        "Planeación, seguimiento y gestión de procesos educativos.",
        "Docencia en programación y estructuras de datos.",
        "Desarrollo de iniciativas de innovación tecnológica.",
      ],
    },
    {
      id: 2,
      position: "Tecnologías de la Información",
      company: "Casa Generalizia - La Salle",
      location: "Roma, Italia",
      period: "2008 - 2009",
      activities: [
        "Colaboración en el área de Tecnologías de la Información.",
        "Participación en un entorno de trabajo internacional y multicultural.",
        "Apoyo a las actividades tecnológicas de la institución.",
      ],
    },
    {
      id: 3,
      position: "Voluntario",
      company: "Casa Hogar Los Pequeños San José",
      location: "Saltillo, Coahuila, México",
      period: "2007 - 2008",
      activities: [
        "Participación en actividades de servicio comunitario.",
        "Colaboración en un entorno de asistencia social.",
        "Desarrollo de habilidades de comunicación y trabajo en equipo.",
      ],
    },
  ];
  
  function Experience() {
    return (
      <section className="section" id="experiencia">
        <h2 className="section__title">
          Experiencia profesional
        </h2>
  
        <div className="timeline">
          {experience.map((job) => (
            <article className="timeline__item" key={job.id}>
              <span className="timeline__period">
                {job.period}
              </span>
  
              <h3>{job.position}</h3>
  
              <h4>{job.company}</h4>
  
              <p className="timeline__location">
                {job.location}
              </p>
  
              <ul>
                {job.activities.map((activity) => (
                  <li key={activity}>{activity}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    );
  }
  
  export default Experience;
  