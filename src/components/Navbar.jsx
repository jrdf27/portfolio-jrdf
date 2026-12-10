
function Navbar() {
    return (
      <header className="navbar">
        <a href="#inicio" className="navbar__logo">
          JRDF &lt;/&gt;
        </a>
  
        <nav className="navbar__links">
          <a href="#inicio">Inicio</a>
          <a href="#sobre-mi">Sobre mí</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#experiencia">Experiencia</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>
    );
  }
  
  export default Navbar;
  