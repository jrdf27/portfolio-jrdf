
const projects = [
    {
      id: 1,
      title: "Around the U.S.",
      category: "Full Stack Development",
      description:
        "Aplicación web para compartir fotografías, gestionar perfiles y realizar interacciones mediante likes. Incluye autenticación JWT, API REST y persistencia de datos.",
      image: "/images/around.png",
      technologies: [
        "React", "Node.js", "Express",
        "MongoDB", "JWT"
      ],
      demo: "https://around-jrdf27.netlify.app/",
      github: "https://github.com/jrdf27/web_project_api_full",
      status: "Publicado",
    },
    {
      id: 2,
      title: "PokéExplorer",
      category: "Frontend Development",
      description:
        "Aplicación interactiva para explorar Pokémon mediante búsquedas y filtros dinámicos, utilizando información de PokeAPI.",
      image: "/images/pokeexplorer.png",
      technologies: [
        "React", "JavaScript", "CSS", "REST API"
      ],
      demo: "https://darling-dasik-9066d0.netlify.app/",
      github: "https://github.com/jrdf27/pokeexplorer",
      status: "Publicado",
    },
    
    {
      id: 3,
      title: "Biorreactor inteligente",
      category: "IoT e investigación",
      description:
        "Sistema de monitoreo en tiempo real de temperatura y humedad para procesos de compostaje mediante sensores, microcontroladores ESP32 y un panel de visualización web.",
      image: "/images/bioreactor.png",
      technologies: [
        "ESP32", "C++", "PHP", "MySQL", "IoT"
      ],
      demo: "https://sienna-gaur-278555.hostingersite.com/bioreactor/",
      github: "https://github.com/jrdf27/smart-bioreactor-iot",
      status: "En desarrollo",
    },
  ];
  
  export default projects;
  