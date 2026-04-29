import { motion } from "framer-motion";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { services } from "./Projects";
import Contact from "../contact/Contact";
import StatusPage from "../status/StatusPage";
import "./project-detail.scss";

const ProjectDetail = () => {
  const { tag } = useParams(); // Cambiado de 'id' a 'tag'
  const navigate = useNavigate();
  
  // Buscar proyecto por tag normalizado
  const project = services.find((s) => 
    s.tag.toLowerCase().replace(/\s+/g, '-') === tag
  );

  // Fix scroll on mount
  useEffect(() => {
    window.scrollTo(0, 0);
    
    const originalScrollSnapType = document.documentElement.style.scrollSnapType;
    const originalBodyHeight = document.body.style.height;
    const originalOverflow = document.body.style.overflow;
    
    document.documentElement.style.scrollSnapType = 'none';
    document.body.style.height = 'auto';
    document.body.style.overflow = 'auto';
    
    return () => {
      document.documentElement.style.scrollSnapType = originalScrollSnapType;
      document.body.style.height = originalBodyHeight;
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} | Camilo Díaz`;
    } else {
      document.title = "Proyecto no encontrado | Camilo Díaz";
    }
  }, [project]);

  const handleBackToPortfolio = (e) => {
    e.preventDefault();
    navigate('/', { 
      state: { fromProjectDetail: true },
      replace: true 
    });
  };

  if (!project) {
    return (
      <StatusPage
        code="404"
        title="Este proyecto no existe"
        message="El enlace del proyecto no coincide con ningun caso de exito publicado. Puedes volver al inicio o revisar el mapa del sitio."
        documentTitle="Proyecto no encontrado | Camilo Díaz"
        primaryAction={{ to: "/", label: "Volver al inicio" }}
        secondaryAction={{ to: "/mapa-del-sitio", label: "Ver mapa del sitio" }}
      />
    );
  }

  const { title, tag: projectTag, image, description, stats, details } = project;
  
  // Obtener tech stack del proyecto (si existe)
  const techStack = details?.techStack || [];

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8, 
        ease: [0.25, 0.4, 0.25, 1]
      }
    }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const scaleIn = {
    initial: { opacity: 0, scale: 0.9 },
    animate: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        duration: 0.6,
        ease: [0.25, 0.4, 0.25, 1]
      }
    }
  };

  return (
    <motion.section
      className="project-detail"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="project-detail-container">
        {/* Hero con dos columnas */}
        <motion.div className="project-hero">
          <motion.div 
            className="hero-text"
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <motion.span 
              className="project-tag"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {projectTag}
            </motion.span>
            <motion.h1 
              className="project-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
            >
              {title}
            </motion.h1>
          </motion.div>

          <motion.div 
            className="hero-image-wrapper"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <motion.img 
              src={image} 
              alt={title} 
              className="hero-image" 
              loading="lazy"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6 }}
            />
          </motion.div>
        </motion.div>

        {/* Contenido con scroll reveal */}
        <motion.div 
          className="project-content"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Intro */}
          <motion.div className="project-section intro" variants={fadeInUp}>
            <h2>Descripción del Proyecto</h2>
            <p>{description}</p>
          </motion.div>

          {/* Stats */}
          <motion.div className="project-section stats" variants={fadeInUp}>
            <h2>Resultados Clave</h2>
            <motion.div 
              className="stats-grid"
              variants={staggerContainer}
            >
              {stats.map((stat, i) => (
                <motion.div 
                  key={i} 
                  className="stat-card"
                  variants={scaleIn}
                  whileHover={{ 
                    scale: 1.05,
                    transition: { duration: 0.3 }
                  }}
                >
                  <motion.div 
                    className="stat-value"
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.1 }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="stat-label">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Introducción detallada */}
          <motion.div className="project-section" variants={fadeInUp}>
            <h2>Visión general</h2>
            <div className="project-text">
              {details.introduction
                .split("<br/><br/>")
                .map((block, index) => (
                  <p key={index}>{block}</p>
                ))}
            </div>
          </motion.div>

          {/* Tech Stack con iconos en línea */}
          {techStack && techStack.length > 0 && (
            <motion.div className="project-section tech-inline-section" variants={fadeInUp}>
              <h2>Tech Stack</h2>
              <motion.div 
                className="tech-icons-line"
                variants={staggerContainer}
              >
                {techStack.map((tech, i) => (
                  <motion.div
                    key={i}
                    className="tech-icon-card"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.5, 
                      delay: i * 0.08,
                      ease: [0.25, 0.4, 0.25, 1]
                    }}
                    whileHover={{
                      y: -8,
                      scale: 1.05,
                      transition: { duration: 0.3 }
                    }}
                    title={tech.name}
                  >
                    {tech.isCustom && tech.imageUrl ? (
                      <img 
                        src={tech.imageUrl}
                        alt={tech.name}
                        className="custom-icon-img"
                        style={{ 
                          width: '48px', 
                          height: '48px',
                          objectFit: 'contain'
                        }}
                      />
                    ) : tech.isCustom && tech.svg ? (
                      <div 
                        className="custom-icon"
                        dangerouslySetInnerHTML={{ __html: tech.svg }}
                        style={{ 
                          width: '48px', 
                          height: '48px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      />
                    ) : (
                      <i 
                        className={`devicon-${tech.icon}`}
                        style={{ color: tech.color }}
                      />
                    )}
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          )}

          {/* Desafíos */}
          <motion.div className="project-section" variants={fadeInUp}>
            <h2>Desafíos</h2>
            <div className="project-text">
              {details.challenges
                .split("<br/><br/>")
                .map((block, index) => (
                  <p key={index}>{block}</p>
                ))}
            </div>
          </motion.div>

          {/* Resultados */}
          <motion.div className="project-section" variants={fadeInUp}>
            <h2>Resultados</h2>
            <div className="project-text">
              {details.results
                .split("<br/><br/>")
                .map((block, index) => (
                  <p key={index}>{block}</p>
                ))}
            </div>
          </motion.div>

          {/* Screenshots */}
          <motion.div className="project-section screenshots" variants={fadeInUp}>
            <h2>Galería del Proyecto</h2>
            <motion.div 
              className="screenshots-grid"
              variants={staggerContainer}
            >
              {details.screenshots.map((src, i) => (
                <motion.img
                  key={i}
                  src={src}
                  alt={`Captura ${i + 1}`}
                  variants={scaleIn}
                  whileHover={{ 
                    scale: 1.02,
                    transition: { duration: 0.4 }
                  }}
                />
              ))}
            </motion.div>
          </motion.div>

          {/* CTA - Dos botones alineados */}
          <motion.div 
            className="actions"
            variants={fadeInUp}
            style={{
              display: 'flex',
              gap: '1.5rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
              marginTop: '3rem'
            }}
          >
            <a 
              href="/" 
              className="back-button"
              onClick={handleBackToPortfolio}
            >
              ← Volver al Portafolio
            </a>

            {details.linkproject && (
              <a 
                href={details.linkproject}
                target="_blank"
                rel="noopener noreferrer"
                className="live-button"
              >
                Ver Proyecto en Vivo →
              </a>
            )}
          </motion.div>
        </motion.div>
      </div>
      
      {/* Footer Contact Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <Contact />
      </motion.div>
    </motion.section>
  );
};

export default ProjectDetail;
