
import {
    FaGithub,
    FaLinkedin,
    FaEnvelope,
    FaFilePdf,
    FaMapMarkerAlt,
  } from "react-icons/fa";
  
  function Contact() {
    return (
      <section className="section" id="contacto">
        <h2 className="section__title">Contacto</h2>
  
        <div className="contact__container">
          <h3>Construyamos algo juntos</h3>
  
          <p className="contact__description">
            Estoy interesado en oportunidades de desarrollo
            web, colaboración tecnológica, investigación
            y proyectos de innovación.
          </p>
  
          <div className="contact__grid">
  
            {/* Correo electrónico */}
  
            <a
              href="mailto:jrdf27@gmail.com"
              className="contact-card"
            >
              <FaEnvelope className="contact-card__icon" />
  
              <h3>Correo electrónico</h3>
              <p>jrdf27@gmail.com</p>
            </a>
  
            {/* GitHub */}
  
            <a
              href="https://github.com/jrdf27"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <FaGithub className="contact-card__icon" />
  
              <h3>GitHub</h3>
              <p>github.com/jrdf27</p>
            </a>
  
            {/* Currículum vitae */}
  
            <a
              href="/cv/cv-jrdf.pdf"
              download="CV-Jose-Ramon-Deras-Flores.pdf"
              className="contact-card"
            >
              <FaFilePdf className="contact-card__icon" />
  
              <h3>Currículum vitae</h3>
              <p>Descargar CV</p>
            </a>
  
            {/* LinkedIn */}
  
            <a
              href="https://www.linkedin.com/in/jose-ramon-deras-flores-986677162/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <FaLinkedin className="contact-card__icon" />
  
              <h3>LinkedIn</h3>
              <p>Conectemos profesionalmente</p>
            </a>
  
          </div>
  
          {/* Ubicación */}
  
          <p className="contact__location">
            <FaMapMarkerAlt />
            Durango, México
          </p>
        </div>
      </section>
    );
  }
  
  export default Contact;
  