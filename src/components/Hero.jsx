
function Hero() {
    return (
      <section className="hero" id="inicio">
        <div className="hero__content">
          <p className="hero__greeting">Hola, soy</p>
  
          <h1 className="hero__title">
            José Ramón Deras Flores
          </h1>
  
          <h2 className="hero__subtitle">
            Full Stack Web Developer
          </h2>
  
          <p className="hero__description">
            Ingeniero en Sistemas Computacionales,
            desarrollador web y estudiante de doctorado
            en Tecnologías de la Información.
            Apasionado por el desarrollo de software,
            IoT y la innovación tecnológica.
          </p>
  
          <div className="hero__buttons">
            <a href="#proyectos" className="button button--primary">
              Ver proyectos
            </a>
  
            <a
              href="https://github.com/jrdf27"
              target="_blank"
              rel="noopener noreferrer"
              className="button button--secondary"
            >
              GitHub
            </a>
            <a
  href="/cv/cv-jrdf.pdf"
  download="CV-Jose-Ramon-Deras-Flores.pdf"
  className="button button--secondary"
>
  Descargar CV
</a>
          </div>
        </div>
  
        <div className="hero__visual">
  <img
    src="/images/perfil.jpg"
    alt="José Ramón Deras Flores"
    className="hero__photo"
  />
</div>
      </section>
    );
  }
  
  export default Hero;
  