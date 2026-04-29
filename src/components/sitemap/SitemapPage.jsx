import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./sitemap-page.scss";

const sections = [
  { id: "Inicio", label: "Inicio" },
  { id: "Servicios", label: "Servicios" },
  { id: "Proyectos", label: "Proyectos" },
  { id: "Contacto", label: "Contacto" },
];

const projects = [
  { slug: "ucundinamarca", label: "Administración Web Institucional" },
  { slug: "web-conmemorativa", label: "55 Años UCundinamarca" },
  { slug: "iq-company-sas", label: "IQ Company SAS" },
  { slug: "abraham-insurance-group", label: "Abraham Insurance Group" },
  { slug: "klaos-gourmet", label: "Experiencia Web Gastronómica" },
  { slug: "emotec", label: "App Educativa de Gestión Emocional" },
];

const SitemapPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Mapa del sitio | Camilo Díaz";
  }, []);

  const goToSection = (section) => {
    navigate("/", { state: { scrollToSection: section } });
  };

  return (
    <section className="sitemap-page" aria-labelledby="sitemap-title">
      <div className="sitemap-page__container">
        <p className="sitemap-page__eyebrow">Navegación</p>
        <h1 id="sitemap-title" className="sitemap-page__title">
          Mapa del sitio
        </h1>
        <p className="sitemap-page__description">
          Accede rápidamente a las secciones principales del portafolio y a cada
          caso de éxito publicado.
        </p>

        <div className="sitemap-page__grid">
          <div className="sitemap-page__card">
            <h2>Secciones</h2>
            <ul>
              {sections.map((section) => (
                <li key={section.id}>
                  <button type="button" onClick={() => goToSection(section.id)}>
                    {section.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="sitemap-page__card">
            <h2>Proyectos</h2>
            <ul>
              {projects.map((project) => (
                <li key={project.slug}>
                  <a href={`/project/${project.slug}`}>{project.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SitemapPage;
