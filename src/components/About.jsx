
function About() {
    return (
      <section className="section" id="sobre-mi">
        <h2 className="section__title">Sobre mí</h2>
  
        <div className="about__grid">
          <div className="about__content">
            <p>
              Soy ingeniero en Sistemas Computacionales y
              desarrollador web Full Stack, enfocado en crear
              soluciones digitales funcionales, escalables
              y centradas en el usuario.
            </p>
  
            <p>
              Cuento con experiencia internacional en
              Tecnologías de la Información en Roma, Italia,
              y más de una década de experiencia en liderazgo,
              gestión académica y formación de profesionales
              de la ingeniería en el Tecnológico Nacional
              de México.
            </p>
  
            <p>
              Actualmente curso un doctorado en Tecnologías
              de la Información, desarrollando proyectos
              relacionados con Internet de las Cosas,
              inteligencia artificial y automatización
              de procesos.
            </p>
          </div>
  
          <div className="about__stats">
            <article className="stat">
              <h3>12+</h3>
              <p>Años de liderazgo académico</p>
            </article>
  
            <article className="stat">
              <h3>2</h3>
              <p>Proyectos web publicados</p>
            </article>
  
            <article className="stat">
              <h3>TI</h3>
              <p>Experiencia internacional</p>
            </article>
  
            <article className="stat">
              <h3>PhD</h3>
              <p>Doctorado en curso</p>
            </article>
          </div>
        </div>
      </section>
    );
  }
  
  export default About;
  