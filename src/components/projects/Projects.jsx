import "./projects.scss";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";



const services = [
{
  id: 1,
  tag: "UCundinamarca",
  title: "Administración Web Institucional",
  description:
    "Administración y optimización del sitio web institucional de la Universidad de Cundinamarca, enfocado en claridad informativa, rendimiento y experiencia de usuario para audiencias masivas.",
  stats: [
    { value: "16M+", label: "Vistas anuales / 26M eventos" },
    { value: "82%", label: "Tráfico orgánico (SEO)" },
  ],
  image: "/frame-ucundinamarca.webp",
  link: "/project/ucundinamarca",
  details: {
    introduction:
      "Proyecto de gestión, administración y optimización web institucional para la Universidad de Cundinamarca, una plataforma digital de alto alcance con más de 16 millones de usuarios anuales.<br/><br/>El sitio web funciona como el principal canal de información, servicios y comunicación institucional, atendiendo múltiples audiencias como aspirantes, estudiantes, docentes, graduados y ciudadanía en general.<br/><br/>El trabajo se enfocó en garantizar estabilidad operativa, claridad informativa, rendimiento técnico y posicionamiento orgánico, manteniendo una experiencia de usuario consistente en dispositivos móviles y escritorio.",
    technologies: [
      "WordPress",
      "Joomla",
      "PHP",
      "MySQL",
      "HTML5",
      "CSS3",
      "JavaScript",
      "SEO",
      "Google Analytics"
    ],
    techStack: [
      { 
        name: "Joomla", 
        icon: "custom-joomla",
        color: "#5091CD",
        isCustom: true,
        svg: `<svg role="img" viewBox="0 0 24 24" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <title>Joomla</title>
  <!-- Quita o comenta el circle si no lo necesitas -->
  <!-- <circle cx="12" cy="12" r="12" fill="#000000"/> -->

  <path fill="#0D6DAB" d="M16.719 14.759L14.22 17.26l-2.37 2.37-.462.466c-1.368 1.365-3.297 1.83-5.047 1.397-.327 1.424-1.604 2.49-3.13 2.49C1.438 23.983 0 22.547 0 20.772c0-1.518 1.055-2.789 2.469-3.123-.446-1.76.016-3.705 1.396-5.08l.179-.18 2.37 2.37-.184.181c-.769.779-.769 2.024 0 2.789.771.78 2.022.78 2.787 0l.465-.465 2.367-2.371 2.502-2.506 2.368 2.372z"/>

  <path fill="#E52627" d="M17.643 21.411c-1.822.563-3.885.12-5.328-1.318l-.18-.185 2.365-2.369.18.184c.771.768 2.018.768 2.787 0 .765-.765.769-2.01-.004-2.781l-.466-.465-2.365-2.37-2.502-2.503 2.37-2.369 2.499 2.505 2.367 2.37.464.464c1.365 1.36 1.846 3.278 1.411 5.021 1.56.224 2.759 1.56 2.759 3.18 0 1.784-1.439 3.21-3.209 3.21-1.545 0-2.851-1.096-3.135-2.565z"/>

  <path fill="#FC8F30" d="M6.975 9.461l2.508-2.505 2.37-2.369.462-.461C13.74 2.7 15.772 2.251 17.58 2.79c.212-1.561 1.555-2.775 3.179-2.775 1.772 0 3.211 1.437 3.211 3.209 0 1.631-1.216 2.978-2.79 3.186.519 1.799.068 3.816-1.35 5.234l-.182.184-2.369-2.369.184-.184c.769-.77.769-2.016 0-2.783-.766-.766-2.011-.768-2.781.003l-.462.461-2.37 2.369-2.505 2.502-2.37-2.366z"/>

  <path fill="#5AA427" d="M4.322 12.108l-.461-.462C2.43 10.215 1.986 8.17 2.529 6.358 1.1 6.029.03 4.754.03 3.224.03 1.454 1.47.015 3.24.015c1.596 0 2.92 1.166 3.17 2.691 1.73-.405 3.626.065 4.979 1.415l.184.185-2.37 2.37-.183-.181c-.77-.765-2.016-.765-2.785 0-.771.781-.77 2.025-.005 2.79l.465.466 2.37 2.369 2.505 2.505-2.367 2.37-2.51-2.505-2.371-2.37z"/>
</svg>`
      },
      { name: "WordPress", icon: "wordpress-plain", color: "#21759B" },
      { name: "PHP", icon: "php-plain", color: "#777BB4" },
      { name: "MySQL", icon: "mysql-plain", color: "#4479A1" },
      { name: "HTML5", icon: "html5-plain", color: "#E34F26" },
      { name: "CSS3", icon: "css3-plain", color: "#1572B6" },
      { name: "JavaScript", icon: "javascript-plain", color: "#F7DF1E" }
    ],
    challenges:
      "Gestionar un sitio web institucional de alto tráfico garantizando rendimiento, estabilidad y escalabilidad, sin afectar la experiencia de usuario ni el posicionamiento SEO. Adicionalmente, el proyecto implicó la articulación constante con diferentes áreas y dependencias institucionales para el cumplimiento de objetivos estratégicos, así como la creación y alineación de estrategias digitales orientadas a la correcta difusión de información, priorización de contenidos y estandarización de procesos de publicación.",
    results:
      "Alcance de más de 16 millones de vistas anuales, con un 82% del tráfico proveniente de búsquedas orgánicas y más de 26 millones de eventos registrados al año, consolidando el sitio como un canal digital eficiente y estable. Como resultado del proceso de gestión, se estableció un procedimiento estructurado de publicaciones web, se documentaron los alcances y responsabilidades con las áreas solicitantes, y se fortaleció la organización interna del contenido, permitiendo una operación más clara, eficiente y sostenible en el tiempo.",
      screenshots: [
      "/UCundinamarca-2.webp",
      "/UCundinamarca-3.webp"
    ],
    linkproject: "https://www.ucundinamarca.edu.co/"
  }
  },
  {
    id: 2,
    tag: "Web Conmemorativa",
    title: "55 Años UCundinamarca",
    description: "Desarrollo de un sitio web conmemorativo orientado a resaltar la historia, hitos institucionales, cifras relevantes y eventos de la Universidad de Cundinamarca.",
    stats: [
      { value: "55+", label: "Años de historia digitalizada" },
      { value: "100%", label: "Diseño responsive y accesible" },
    ],
    image: "/frame-55-years.webp",
    link: "/project/web-conmemorativa",
    details: {
      introduction: "Desarrollo de un sitio web conmemorativo para los 55 años de la Universidad de Cundinamarca, concebido como una experiencia digital inmersiva orientada a resaltar la historia institucional, los principales hitos académicos, las cifras más representativas y los eventos conmemorativos de la universidad. El proyecto fue diseñado como un espacio de memoria y celebración, integrando narrativa visual, recursos multimedia y una estructura clara que facilita la exploración del contenido.<br/><br/>El sitio prioriza una experiencia de usuario coherente y accesible, manteniendo consistencia visual con la identidad institucional y asegurando un rendimiento óptimo tanto en dispositivos móviles como de escritorio, fortaleciendo la presencia digital de la universidad durante su aniversario.",
      technologies: ["React", "CSS3", "Framer Motion", "Responsive Design"],
      techStack: [
        { 
        name: "Joomla", 
        icon: "custom-joomla",
        color: "#5091CD",
        isCustom: true,
        svg: `<svg role="img" viewBox="0 0 24 24" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <title>Joomla</title>
  <!-- Quita o comenta el circle si no lo necesitas -->
  <!-- <circle cx="12" cy="12" r="12" fill="#000000"/> -->

  <path fill="#0D6DAB" d="M16.719 14.759L14.22 17.26l-2.37 2.37-.462.466c-1.368 1.365-3.297 1.83-5.047 1.397-.327 1.424-1.604 2.49-3.13 2.49C1.438 23.983 0 22.547 0 20.772c0-1.518 1.055-2.789 2.469-3.123-.446-1.76.016-3.705 1.396-5.08l.179-.18 2.37 2.37-.184.181c-.769.779-.769 2.024 0 2.789.771.78 2.022.78 2.787 0l.465-.465 2.367-2.371 2.502-2.506 2.368 2.372z"/>

  <path fill="#E52627" d="M17.643 21.411c-1.822.563-3.885.12-5.328-1.318l-.18-.185 2.365-2.369.18.184c.771.768 2.018.768 2.787 0 .765-.765.769-2.01-.004-2.781l-.466-.465-2.365-2.37-2.502-2.503 2.37-2.369 2.499 2.505 2.367 2.37.464.464c1.365 1.36 1.846 3.278 1.411 5.021 1.56.224 2.759 1.56 2.759 3.18 0 1.784-1.439 3.21-3.209 3.21-1.545 0-2.851-1.096-3.135-2.565z"/>

  <path fill="#FC8F30" d="M6.975 9.461l2.508-2.505 2.37-2.369.462-.461C13.74 2.7 15.772 2.251 17.58 2.79c.212-1.561 1.555-2.775 3.179-2.775 1.772 0 3.211 1.437 3.211 3.209 0 1.631-1.216 2.978-2.79 3.186.519 1.799.068 3.816-1.35 5.234l-.182.184-2.369-2.369.184-.184c.769-.77.769-2.016 0-2.783-.766-.766-2.011-.768-2.781.003l-.462.461-2.37 2.369-2.505 2.502-2.37-2.366z"/>

  <path fill="#5AA427" d="M4.322 12.108l-.461-.462C2.43 10.215 1.986 8.17 2.529 6.358 1.1 6.029.03 4.754.03 3.224.03 1.454 1.47.015 3.24.015c1.596 0 2.92 1.166 3.17 2.691 1.73-.405 3.626.065 4.979 1.415l.184.185-2.37 2.37-.183-.181c-.77-.765-2.016-.765-2.785 0-.771.781-.77 2.025-.005 2.79l.465.466 2.37 2.369 2.505 2.505-2.367 2.37-2.51-2.505-2.371-2.37z"/>
</svg>`
      },
        { name: "JavaScript", icon: "javascript-plain", color: "#F7DF1E" },
        { name: "HTML5", icon: "html5-plain", color: "#E34F26" },
        { name: "CSS3", icon: "css3-plain", color: "#1572B6" },
        { name: "Figma", icon: "figma-plain", color: "#F24E1E" }
      ],
      challenges: "Uno de los principales desafíos fue traducir más de 55 años de historia institucional en una experiencia digital comprensible, atractiva y fácil de recorrer, evitando la sobrecarga de información y manteniendo el interés del usuario. Fue necesario estructurar el contenido de manera estratégica para comunicar el valor histórico y académico de la institución sin perder claridad ni jerarquía visual.<br/><br/>Adicionalmente, el proyecto requirió una articulación constante con diferentes áreas institucionales para validar contenidos, cifras históricas y mensajes clave, alineando el sitio con los objetivos de comunicación del aniversario. Todo esto se desarrolló garantizando accesibilidad, rendimiento y compatibilidad multiplataforma, sin comprometer la calidad visual ni la experiencia de usuario.",
      results: "Como resultado, se desarrolló un micrositio conmemorativo responsive y accesible, con una navegación clara y consistente en dispositivos móviles y de escritorio. El proyecto permitió la digitalización y organización de más de cinco décadas de historia institucional, presentadas mediante una narrativa visual alineada con la identidad gráfica de la universidad.<br/><br/>Adicionalmente, el sitio facilitó la visibilización clara y ordenada de los eventos conmemorativos realizados a lo largo del año, convirtiéndose en un punto de referencia para la comunidad universitaria y en un canal efectivo para comunicar las actividades, hitos y mensajes clave del aniversario.",
      link: "https://www.ucundinamarca.edu.co/",
      screenshots: ["/55-years-2.jpeg", "/55-years-3.webp"],
      linkproject: "https://www.ucundinamarca.edu.co/aniversario50/"
    }
  },
  {
    id: 3,
    tag: "IQ COMPANY SAS",
    title: "Plataforma de gestión de productos",
    description: "Sistema web a medida para gestión de productos y presentación corporativa, con panel administrativo, catálogo dinámico y ventas integradas vía WhatsApp.",
    stats: [
      { value: "100%", label: "a medida" },
      { value: "0", label: "Incidentes de inyección" },
    ],
    image: "/frame-iqcompany.webp",
    link: "/project/iq-company-sas",
    details: {
      introduction: "Desarrollo de una plataforma web a medida para IQ Company SAS, orientada a la gestión y presentación de su portafolio de productos de limpieza industrial y corporativa. El proyecto fue concebido como una herramienta integral que combina presencia institucional, catálogo dinámico de productos y un canal directo de contacto comercial.<br/><br/>La solución permite a la empresa administrar sus productos de forma centralizada desde un panel administrativo, facilitando la actualización de información, imágenes y categorías, mientras ofrece a los usuarios finales una experiencia clara, responsiva y enfocada en la conversión a través de canales digitales como WhatsApp.",
      technologies: ["React", "Node.js", "MongoDB", "WhatsApp API", "JWT"],
      techStack: [
        { name: "Laravel", icon: "laravel-plain", color: "#f0513f" },
        { name: "Node.js", icon: "nodejs-plain", color: "#339933" },
        { name: "MySQL", icon: "mysql-plain", color: "#4479A1" },
        { name: "JavaScript", icon: "javascript-plain", color: "#F7DF1E" },
        { name: "HTML5", icon: "html5-plain", color: "#E34F26" },
        { name: "CSS3", icon: "css3-plain", color: "#1572B6" },
        { name: "Git", icon: "git-plain", color: "#F05032" }
      ],
      challenges: "Uno de los principales desafíos fue diseñar un sistema que equilibrara simplicidad de uso para el cliente con flexibilidad administrativa, permitiendo la gestión autónoma del catálogo sin requerir conocimientos técnicos avanzados. Fue clave estructurar la información de los productos de manera clara y jerárquica, optimizando la navegación tanto en escritorio como en dispositivos móviles.<br/><br/>Adicionalmente, el proyecto requirió garantizar seguridad en la gestión de datos, evitando vulnerabilidades comunes como inyecciones o accesos no autorizados, y asegurar una correcta integración de los canales de contacto para apoyar el proceso comercial sin fricciones, especialmente en entornos móviles.",
      results: "Como resultado, se implementó una plataforma web 100% a medida, con un catálogo dinámico administrable y una presentación corporativa alineada con la identidad de la marca. El sistema permite a IQ Company SAS mantener su información actualizada de forma ágil y segura, fortaleciendo su presencia digital y optimizando la comunicación con clientes potenciales.<br/><br/>La integración de ventas y contacto vía WhatsApp facilitó un canal directo entre la empresa y sus clientes, mejorando la gestión de solicitudes comerciales. El proyecto se consolidó como una solución estable, segura y escalable, con cero incidentes de inyección y una experiencia de usuario consistente en distintos dispositivos.",
      screenshots: ["/iq-company-2.webp", "/iq-company-3.webp"],
      linkproject: "https://www.iqcompanysas.com.co/"
    }
  },
  {
    id: 4,
    tag: "ABRAHAM INSURANCE GROUP",
    title: "Web Corporativa Bilingüe",
    description: "Sitio web corporativo para una agente de seguros en Miami con versión en español e inglés, administración completa y gestión eficiente de leads vía correo electrónico.",
    stats: [
      { value: "100%", label: "Bilingüe" },
      { value: "100%", label: "Administrable" },
    ],
    image: "/frame-abraham-ins.webp",
    link: "/project/abraham-insurance-group",
    details: {
      introduction: "Desarrollo de una web corporativa bilingüe (español e inglés) para Abraham Insurance Group, una agencia de seguros ubicada en Miami, orientada a fortalecer su presencia digital y optimizar la captación de clientes. El sitio fue diseñado como una plataforma clara y confiable, alineada con el sector asegurador, priorizando la claridad del mensaje, la credibilidad y la conversión.<br/><br/>La solución integra una experiencia de usuario optimizada para dispositivos móviles y escritorio, junto con una estructura de contenidos flexible que permite comunicar servicios, beneficios y canales de contacto de manera efectiva a audiencias hispanohablantes y angloparlantes.",
      technologies: ["Next.js", "i18n", "Tailwind CSS", "Email API", "CMS"],
      techStack: [
        { name: "WordPress", icon: "wordpress-plain", color: "#21759B" },
        { name: "Figma", icon: "figma-plain", color: "#F24E1E" }
      ],
      challenges: "Uno de los principales retos fue diseñar una experiencia completamente bilingüe, garantizando coherencia visual, semántica y funcional entre ambas versiones del sitio. Fue fundamental estructurar los contenidos de forma clara para transmitir confianza y profesionalismo, elementos clave dentro del sector asegurador.<br/><br/>Adicionalmente, se trabajó en la implementación de un sistema de gestión eficiente de leads, asegurando que las solicitudes de contacto se procesaran de manera confiable y ordenada, sin fricciones para el usuario. Todo esto se desarrolló manteniendo altos estándares de usabilidad, accesibilidad y rendimiento en distintos dispositivos y navegadores.",
      results: "Como resultado, se implementó un sitio web corporativo bilingüe, 100% administrable, que permite la actualización autónoma de contenidos en ambos idiomas. La plataforma mejoró la comunicación con clientes potenciales y facilitó la gestión de solicitudes mediante formularios integrados y notificaciones por correo electrónico.<br/><br/>El proyecto consolidó la presencia digital de Abraham Insurance Group, ofreciendo una experiencia profesional, clara y accesible, alineada con las necesidades del mercado local en Miami y fortaleciendo el proceso de captación y atención de leads a través de canales digitales.",
      screenshots: ["/abraham-2.webp", "/abraham-3.webp"],
      linkproject: "https://abrahaminsurancegroup.com/es/"
    }
  },
  {
    id: 5,
    tag: "KLAOS GOURMET",
    title: "Experiencia Web Gastronómica",
    description: "Diseño y desarrollo de un menú web interactivo para restaurante y repostería, con animaciones dinámicas, contenido visual atractivo y más de 50 productos.",
    stats: [
      { value: "50+", label: "Productos" },
      { value: "100%", label: "Experiencia visual personalizada" },
    ],
    image: "/frame-klaos.webp",
    link: "/project/klaos-gourmet",
    details: {
      introduction: "Diseño y desarrollo de una experiencia web gastronómica interactiva para Klaos Gourmet y su variante de marca Andrea Santos by Klaos Gourmet, concebida como un menú digital moderno que reemplaza el formato tradicional. El proyecto buscó unificar identidad visual, experiencia de usuario y presentación de productos en una plataforma clara, atractiva y alineada con el carácter gourmet de ambas marcas.<br/><br/>La solución fue desarrollada bajo un enfoque mobile-first, permitiendo una exploración intuitiva del menú desde dispositivos móviles y escritorio, fortaleciendo la presencia digital de las marcas y mejorando la forma en que los usuarios descubren la oferta gastronómica.",
      technologies: ["React", "GSAP", "CSS Animations", "Responsive Design"],
      techStack: [
        { name: "React", icon: "react-original", color: "#61DAFB" },
        { name: "JavaScript", icon: "javascript-plain", color: "#F7DF1E" },
        { name: "HTML5", icon: "html5-plain", color: "#E34F26" },
        { name: "CSS3", icon: "css3-plain", color: "#1572B6" },
        { name: "Sass", icon: "sass-original", color: "#CC6699" },
        { name: "Figma", icon: "figma-plain", color: "#F24E1E" }
      ],
      challenges: "Uno de los principales retos fue diseñar una experiencia que funcionara de manera coherente para dos identidades de marca, manteniendo una base tecnológica común pero respetando los lineamientos visuales y de comunicación de cada variante. Se trabajó en la organización de un menú amplio, garantizando claridad, fluidez de navegación y tiempos de carga óptimos, incluso con alto contenido visual.<br/><br/>Adicionalmente, el proyecto requirió una articulación constante con el equipo de fotografía, definiendo especificaciones técnicas y creativas para la producción de imágenes de cada producto. Estas fotografías fueron desarrolladas bajo criterios de web y branding, asegurando consistencia visual, calidad estética y correcta adaptación a la experiencia digital.",
      results: "Como resultado, se implementó una aplicación web de menú interactivo para Klaos Gourmet y Andrea Santos by Klaos Gourmet, con más de 50 productos organizados de forma clara y visualmente atractiva. La plataforma ofrece una experiencia personalizada y coherente con la identidad de cada marca, optimizada para dispositivos móviles y escritorio.<br/><br/>El proyecto consolidó una solución digital moderna que integra diseño, tecnología y contenido visual de alta calidad, fortaleciendo la presencia en línea de ambas marcas y mejorando la experiencia del usuario a través de una presentación gastronómica cuidada y alineada con los valores de marca.",
      screenshots: ["/klaos-2.webp", "/klaos-3.webp"],
      linkproject: "https://klaosgoodfood.com/"
    }
  },
  {
    id: 6,
    tag: "EMOTEC",
    title: "App Educativa de Gestión Emocional",
    description: "App educativa para gestión emocional, con diseño UX basado en psicología del color y acompañamiento profesional.",
    stats: [
      { value: "2", label: "Ciudades (piloto proyectado)" },
      { value: "100%", label: "Diseño consciente" },
    ],
    image: "/emotec.webp",
    link: "/project/emotec",
    details: {
      introduction: "EMOTEC es una aplicación educativa de gestión emocional desarrollada en articulación con psicólogos y profesionales del ámbito académico, concebida como una herramienta digital de apoyo para el fortalecimiento de la inteligencia emocional en contextos educativos.<br/><br/>El proyecto se plantea como una solución pedagógica y tecnológica que permite a estudiantes reconocer, comprender y gestionar sus emociones de manera guiada, segura y adaptada a su entorno escolar. Esta versión corresponde a la primera iteración funcional, diseñada para ser implementada y evaluada en fase piloto en instituciones educativas de Ibagué.",
      technologies: ["React Native", "Psychology UX", "Color Theory", "Mobile First"],
      techStack: [
        { name: "Laravel", icon: "laravel-plain", color: "#f0513f" },
        { name: "Node.js", icon: "nodejs-plain", color: "#339933" },
        { name: "MySQL", icon: "mysql-plain", color: "#4479A1" },
        { name: "JavaScript", icon: "javascript-plain", color: "#F7DF1E" },
        { name: "HTML5", icon: "html5-plain", color: "#E34F26" },
        { name: "CSS3", icon: "css3-plain", color: "#1572B6" },
        { name: "Git", icon: "git-plain", color: "#F05032" },
        { name: "Figma", icon: "figma-plain", color: "#F24E1E" }
      ],
      challenges: "El diseño de la aplicación se fundamentó en principios de psicología emocional y teoría del color, aplicados estratégicamente a la experiencia de usuario. Cada elemento visual —colores, iconografía, ilustraciones y jerarquía de interfaz— fue definido con base en recomendaciones profesionales para generar sensaciones de calma, confianza y cercanía, facilitando una mejor recepción por parte de los usuarios.<br/><br/>La interfaz busca reducir la carga cognitiva y emocional, promoviendo una interacción intuitiva que acompañe al usuario sin generar presión ni estímulos agresivos, convirtiendo la app en un espacio digital seguro para la gestión emocional.",
      results: "Esta primera versión está orientada a pruebas controladas en entornos educativos, permitiendo recopilar datos cualitativos y cuantitativos sobre usabilidad, comprensión emocional y adopción por parte de estudiantes y docentes. El sistema fue diseñado con una arquitectura escalable, pensada para evolucionar hacia futuras versiones que integren nuevos módulos, métricas y funcionalidades pedagógicas.<br/><br/>EMOTEC representa un proyecto interdisciplinar donde convergen educación, psicología, diseño UX y tecnología, consolidando una herramienta con impacto social y potencial de crecimiento dentro del ecosistema educativo.",
      screenshots: ["/emotec-2.webp", "/emotec-3.webp", "/emotec-4.webp", "/emotec-5.webp"],
      linkproject: "https://emotec.co/"
    }
  },
];


const Projects = () => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [currentView, setCurrentView] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth > 768 && window.innerWidth <= 1024);
  const [isIndicatorVisible, setIsIndicatorVisible] = useState(false);
  const cardRefs = useRef([]);
  const sectionRefs = useRef([]);
  const location = useLocation();
  const navigate = useNavigate();

  const getProjectAriaLabel = (service) =>
    `Ver caso de exito ${service.title}. Se abrira el detalle del proyecto.`;

  // Detectar cuando volvemos de una vista de detalle
  useEffect(() => {
    if (location.state?.fromProjectDetail) {
      setTimeout(() => {
        const firstProjectSection = document.querySelector('.projects-section');
        if (firstProjectSection) {
          firstProjectSection.scrollIntoView({ 
            behavior: 'auto',
            block: 'start' 
          });
        }
      }, 100);
    }
  }, [location]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      setIsTablet(window.innerWidth > 768 && window.innerWidth <= 1024);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const updateMousePosition = (e) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };

    const handleFirstMove = (e) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
      window.removeEventListener("mousemove", handleFirstMove);
    };

    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("mousemove", handleFirstMove);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mousemove", handleFirstMove);
    };
  }, [isMobile]);

  // Observer para tarjetas individuales en móvil
  useEffect(() => {
    if (!isMobile || cardRefs.current.length === 0) {
      setCurrentIndex(-1);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            const index = cardRefs.current.findIndex((ref) => ref === entry.target);
            if (index !== -1) {
              setCurrentIndex(index);
            }
          }
        });
      },
      {
        threshold: [0, 0.6, 1],
      }
    );

    cardRefs.current.forEach((ref) => ref && observer.observe(ref));

    return () => {
      cardRefs.current.forEach((ref) => ref && observer.unobserve(ref));
    };
  }, [isMobile, cardRefs.current.length]);

  // Observer para secciones (desktop y tablet) y visibilidad del indicador
  useEffect(() => {
    if (isMobile || sectionRefs.current.length === 0) {
      setCurrentView(0);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            const index = sectionRefs.current.findIndex((ref) => ref === entry.target);
            if (index !== -1) {
              setCurrentView(index);
              setIsIndicatorVisible(true);
            }
          }
        });
      },
      {
        threshold: [0, 0.5, 1],
      }
    );

    sectionRefs.current.forEach((ref) => ref && observer.observe(ref));

    return () => {
      sectionRefs.current.forEach((ref) => ref && observer.unobserve(ref));
    };
  }, [isMobile, sectionRefs.current.length]);

  // Observer para detectar cuando salimos de la sección de proyectos
  useEffect(() => {
    const checkVisibility = () => {
      const sections = document.querySelectorAll('.projects-section');
      let anyVisible = false;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        if (isVisible) {
          anyVisible = true;
        }
      });

      setIsIndicatorVisible(anyVisible);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        checkVisibility();
      },
      {
        threshold: [0, 0.1, 0.5, 1],
        rootMargin: '-10% 0px -10% 0px'
      }
    );

    const sections = document.querySelectorAll('.projects-section');
    sections.forEach((section) => observer.observe(section));

    // También escuchar el scroll para mayor precisión
    window.addEventListener('scroll', checkVisibility);
    checkVisibility(); // Check inicial

    return () => {
      sections.forEach((section) => observer.unobserve(section));
      window.removeEventListener('scroll', checkVisibility);
    };
  }, []);

  const handleMouseEnter = (cardId) => {
    if (!isMobile) setHoveredCard(cardId);
  };

  const handleMouseLeave = () => {
    if (!isMobile) setHoveredCard(null);
  };

  // Manejar click en móvil
  const handleCardClick = (e, link) => {
    if (isMobile) {
      e.preventDefault();
      navigate(link);
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: (custom) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: custom * 0.2,
        ease: "easeOut",
      },
    }),
  };

  const titleVariants = {
    hidden: { opacity: 0, y: -30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const dynamicTitleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.4 } },
  };

  // Agrupar proyectos en vistas de 2 (desktop) o 1 (tablet)
  const projectViews = [];
  const cardsPerView = isTablet ? 1 : 2;
  for (let i = 0; i < services.length; i += cardsPerView) {
    projectViews.push(services.slice(i, i + cardsPerView));
  }

  const displayTitle =
    isMobile && currentIndex !== -1
      ? services[currentIndex].title
      : "Casos de Éxito";

  const totalSteps = isMobile ? services.length : projectViews.length;

  return (
    <>
      {/* Indicador vertical fijo - solo visible en desktop */}
      <AnimatePresence>
        {isIndicatorVisible && !isMobile && !isTablet && (
          <motion.div 
            className="vertical-progress-indicator"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="indicator-line">
              <motion.div
                className="indicator-progress"
                initial={{ scaleY: 0 }}
                animate={{
                  scaleY: (currentView + 1) / totalSteps
                }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              />
            </div>
            
            <div className="indicator-dots">
              {Array.from({ length: totalSteps }).map((_, index) => (
                <motion.div
                  key={index}
                  className={`indicator-dot ${
                    currentView === index ? "active" : ""
                  } ${
                    currentView > index ? "completed" : ""
                  }`}
                  initial={{ scale: 0, x: 50 }}
                  animate={{ scale: 1, x: 0 }}
                  exit={{ scale: 0, x: 50 }}
                  transition={{ 
                    delay: 0.1 + index * 0.08,
                    duration: 0.4,
                    type: "spring",
                    stiffness: 200
                  }}
                >
                  <motion.span
                    className="dot-number"
                    animate={{ 
                      opacity: currentView === index ? 1 : 0.4,
                      scale: currentView === index ? 1.1 : 1,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </motion.span>
                  
                  <motion.div
                    className="dot-circle"
                    animate={{
                      scale: currentView === index ? 1.3 : 1,
                      rotate: currentView === index ? 360 : 0,
                    }}
                    transition={{ 
                      scale: { duration: 0.3 },
                      rotate: { duration: 0.6, ease: "easeOut" }
                    }}
                  />
                  
                  {currentView === index && (
                    <motion.div
                      className="dot-pulse"
                      initial={{ scale: 1, opacity: 1 }}
                      animate={{ scale: 2.5, opacity: 0 }}
                      transition={{ 
                        duration: 1.5, 
                        repeat: Infinity,
                        ease: "easeOut"
                      }}
                    />
                  )}

                  {currentView > index && (
                    <motion.div
                      className="dot-checkmark"
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ 
                        type: "spring",
                        stiffness: 300,
                        damping: 20
                      }}
                    >
                      ✓
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Indicador vertical para móvil y tablet - lado derecho */}
      <AnimatePresence>
        {(isMobile || isTablet) && isIndicatorVisible && (
          <motion.div 
            className="mobile-progress-indicator"
            initial={{ opacity: 0, x: 100, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.8 }}
            transition={{ 
              duration: 0.6, 
              ease: [0.43, 0.13, 0.23, 0.96]
            }}
          >
            <motion.div 
              className="mobile-indicator-line"
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              exit={{ scaleY: 0, opacity: 0 }}
              transition={{ 
                delay: 0.2,
                duration: 0.5,
                ease: "easeOut"
              }}
            >
              <motion.div
                className="mobile-indicator-progress"
                initial={{ scaleY: 0 }}
                animate={{
                  scaleY: ((isMobile ? currentIndex : currentView) + 1) / (isMobile ? services.length : projectViews.length)
                }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              />
            </motion.div>
            
            <div className="mobile-indicator-dots">
              {Array.from({ length: isMobile ? services.length : projectViews.length }).map((_, index) => (
                <motion.div
                  key={index}
                  className={`mobile-indicator-dot ${
                    (isMobile ? currentIndex : currentView) === index ? "active" : ""
                  } ${
                    (isMobile ? currentIndex : currentView) > index ? "completed" : ""
                  }`}
                  initial={{ scale: 0, x: 50, opacity: 0 }}
                  animate={{ scale: 1, x: 0, opacity: 1 }}
                  exit={{ scale: 0, x: 50, opacity: 0 }}
                  transition={{ 
                    delay: 0.3 + index * 0.08,
                    duration: 0.4,
                    type: "spring",
                    stiffness: 200,
                    damping: 15
                  }}
                >
                  <motion.span
                    className="mobile-dot-number"
                    animate={{ 
                      opacity: (isMobile ? currentIndex : currentView) === index ? 1 : 0.4,
                      scale: (isMobile ? currentIndex : currentView) === index ? 1.1 : 1,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </motion.span>
                  
                  <motion.div
                    className="mobile-dot-circle"
                    animate={{
                      scale: (isMobile ? currentIndex : currentView) === index ? 1.3 : 1,
                    }}
                    transition={{ duration: 0.3 }}
                  />
                  
                  {(isMobile ? currentIndex : currentView) === index && (
                    <motion.div
                      className="mobile-dot-pulse"
                      initial={{ scale: 1, opacity: 1 }}
                      animate={{ scale: 2, opacity: 0 }}
                      transition={{ 
                        duration: 1.5, 
                        repeat: Infinity,
                        ease: "easeOut"
                      }}
                    />
                  )}

                  {(isMobile ? currentIndex : currentView) > index && (
                    <motion.div
                      className="mobile-dot-checkmark"
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ 
                        type: "spring",
                        stiffness: 300,
                        damping: 20
                      }}
                    >
                      ✓
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Secciones de proyectos */}
      {isMobile ? (
        // Vista móvil: tarjetas individuales como secciones completas
        services.map((service, index) => (
          <section
            key={service.id} 
            id={`Proyecto${index + 1}`}
            className="projects-section"
            ref={(el) => (cardRefs.current[index] = el)}
          >
            <div className="projects">
              {hoveredCard && (
                <motion.div
                  className="custom-cursor-global"
                  style={{
                    left: cursorPosition.x,
                    top: cursorPosition.y,
                  }}
                  initial={{ scale: 0, x: -50, y: -50 }}
                  animate={{ scale: 1, x: -50, y: -50 }}
                  exit={{ scale: 0, x: -50, y: -50 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                >
                  VER MÁS
                </motion.div>
              )}

              <div className="projects-container">
                <motion.div
                  className="projects-header"
                  variants={titleVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                >
                  <span className="tag">PROYECTOS</span>
                  {index === 0 ? (
                    <AnimatePresence mode="wait">
                      <motion.h2
                        className="title"
                        key={displayTitle}
                        variants={dynamicTitleVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                      >
                        {displayTitle}
                      </motion.h2>
                    </AnimatePresence>
                  ) : (
                    <motion.h2 className="title">
                      {String(index + 1).padStart(2, '0')}. {service.title}
                    </motion.h2>
                  )}
                </motion.div>

                <div className="projects-grid-mobile">
                  <motion.div
                    className="service-card"
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    custom={0}
                    onMouseEnter={() => handleMouseEnter(service.id)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <Link
                      to={service.link}
                      className="card-link-mobile"
                      aria-label={getProjectAriaLabel(service)}
                    >
                      <div className="card-image">
                        <img src={service.image} alt={service.title} />
                      </div>

                      <div className="card-content">
                        <span className="card-tag">{service.tag}</span>
                        <h3 className="card-title">{service.title}</h3>
                        <p className="card-description">{service.description}</p>

                        <div className="card-stats">
                          {service.stats.map((stat, idx) => (
                            <div key={idx} className="stat-item">
                              <span className="stat-value">{stat.value}</span>
                              <p className="stat-label">{stat.label}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                </div>
              </div>
            </div>
          </section>
        ))
      ) : (
        // Vista desktop y tablet: grupos de proyectos
        projectViews.map((view, viewIndex) => (
          <section 
            key={viewIndex} 
            id={`Proyecto${viewIndex + 1}`}
            className="projects-section"
            ref={(el) => (sectionRefs.current[viewIndex] = el)}
          >
            <div className="projects">
              {!isMobile && hoveredCard && (
                <motion.div
                  className="custom-cursor-global"
                  style={{
                    left: cursorPosition.x,
                    top: cursorPosition.y,
                  }}
                  initial={{ scale: 0, x: -50, y: -50 }}
                  animate={{ scale: 1, x: -50, y: -50 }}
                  exit={{ scale: 0, x: -50, y: -50 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                >
                  VER MÁS
                </motion.div>
              )}

              <div className="projects-container">
                {viewIndex === 0 && (
                  <motion.div
                    className="projects-header"
                    variants={titleVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                  >
                    <span className="tag">PROYECTOS</span>
                    <h2 className="title">Casos de Éxito</h2>
                  </motion.div>
                )}

                <div className={`projects-grid ${isTablet ? 'tablet-grid' : ''}`}>
                  {view.map((service, cardIndex) => (
                    <motion.div
                      key={service.id}
                      className="service-card"
                      variants={cardVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.2 }}
                      custom={cardIndex}
                      onMouseEnter={() => handleMouseEnter(service.id)}
                      onMouseLeave={handleMouseLeave}
                    >
                      <Link
                        to={service.link}
                        className="card-link"
                        aria-label={getProjectAriaLabel(service)}
                      >
                        <div className="card-image">
                          <img src={service.image} alt={service.title} />
                        </div>

                        <div className="card-content">
                          <span className="card-tag">{service.tag}</span>
                          <h3 className="card-title">{service.title}</h3>
                          <p className="card-description">{service.description}</p>

                          <div className="card-stats">
                            {service.stats.map((stat, idx) => (
                              <div key={idx} className="stat-item">
                                <span className="stat-value">{stat.value}</span>
                                <p className="stat-label">{stat.label}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ))
      )}
    </>
  );
};

// Exportar tanto el componente como el array de services
export default Projects;
export { services };
