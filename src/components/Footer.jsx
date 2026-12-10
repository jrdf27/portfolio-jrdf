
function Footer() {
    return (
      <footer className="footer">
  
        <a href="#inicio" className="footer__logo">
          JRDF &lt;/&gt;
        </a>
  
        <p>
          Diseñado y desarrollado por José Ramón Deras Flores
        </p>
  
        <p>
          © {new Date().getFullYear()} · React + Vite
        </p>
  
        <a href="#inicio" className="footer__top">
          ↑ Volver al inicio
        </a>
  
      </footer>
    );
  }
  
  export default Footer;
  