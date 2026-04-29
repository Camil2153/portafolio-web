import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { profile } from "../../data/profile";
import AudienceNav from "./AudienceNav";
import SiteFooter from "../shared/SiteFooter";
import { recruiterProjects } from "./portfolioContent";
import "./audience-portfolios.scss";

const recruiterNavItems = [
  { id: "hero", label: "Perfil" },
  { id: "stack", label: "Stack" },
  { id: "projects", label: "Proyectos" },
  { id: "code", label: "Código" },
  { id: "process", label: "Cómo trabajo" },
  { id: "contact", label: "Contacto" },
];

const sectionReveal = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const RecruitersPortfolio = () => {
  useEffect(() => {
    document.title = "Portafolio para reclutadores | Camilo Díaz";
  }, []);

  return (
    <div className="audience-page audience-page--recruiters">
      <AudienceNav
        brand="Camilo Díaz"
        items={recruiterNavItems}
        variant="recruiters"
        cta={{ href: profile.cvUrl, label: "Descargar CV" }}
      />

      <main className="audience-page__content">
        <section id="hero" className="audience-section audience-hero">
          <motion.div
            className="audience-hero__copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="audience-eyebrow">Portafolio para reclutadores</span>
            <h1>
              {profile.fullName}
              <span>{profile.degree}</span>
            </h1>
            <p>{profile.recruiterSummary}</p>

            <div className="audience-hero__actions">
              <a href={profile.cvUrl} className="audience-button audience-button--primary">
                Descargar CV
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="audience-button audience-button--secondary"
              >
                Ver LinkedIn
              </a>
            </div>
          </motion.div>

          <motion.div
            className="audience-hero__panel audience-hero__panel--technical"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <motion.div
              className="audience-hero__panel-frame"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="audience-mini-window">
                <div className="audience-mini-window__topbar">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="audience-mini-window__body">
                  <div className="audience-mini-metric">
                    <small>Output</small>
                    <strong>Interfaces accesibles</strong>
                  </div>
                  <div className="audience-mini-metric">
                    <small>Focus</small>
                    <strong>Performance + UX</strong>
                  </div>
                </div>
              </div>
            </motion.div>
            <div className="audience-stat-card">
              <span>Enfoque</span>
              <strong>Accesibilidad, performance y mantenibilidad</strong>
            </div>
            <div className="audience-stat-card">
              <span>Experiencia</span>
              <strong>Web institucional, productos digitales y experiencias interactivas</strong>
            </div>
            <div className="audience-stat-card">
              <span>Código</span>
              <strong>
                {profile.githubUrl
                  ? "GitHub disponible para revisión"
                  : "Repositorios y muestras técnicas disponibles según confidencialidad del proyecto"}
              </strong>
            </div>
          </motion.div>
        </section>

        <motion.section
          className="audience-section audience-signal-strip"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          {[
            ["01", "Accesibilidad aplicada", "Interfaces pensadas para teclado, lectores de pantalla y jerarquía clara."],
            ["02", "Performance real", "Optimización visual y técnica para experiencias más ágiles y confiables."],
            ["03", "Criterio de producto", "Decisiones de frontend conectadas con negocio, contenido y mantenimiento."],
          ].map(([index, title, copy]) => (
            <motion.article
              key={title}
              className="audience-signal-card"
              variants={sectionReveal}
              whileHover={{ y: -6, rotate: -0.4 }}
            >
              <span>{index}</span>
              <strong>{title}</strong>
              <p>{copy}</p>
            </motion.article>
          ))}
        </motion.section>

        <motion.section
          id="stack"
          className="audience-section"
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="audience-section__heading">
            <span className="audience-eyebrow">Stack tecnológico</span>
            <h2>Tecnologías con las que construyo soluciones web estables</h2>
          </div>

          <motion.div className="stack-grid stack-grid--showcase" variants={stagger}>
            {profile.stack.map((item) => (
              <motion.div
                key={item}
                className="stack-pill"
                variants={sectionReveal}
                whileHover={{ y: -4, scale: 1.02 }}
              >
                {item}
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        <motion.section
          id="projects"
          className="audience-section"
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
        >
          <div className="audience-section__heading">
            <span className="audience-eyebrow">Proyectos</span>
            <h2>Casos con lectura técnica y foco en resolución de problemas</h2>
          </div>

          <motion.div className="audience-projects-grid" variants={stagger}>
            {recruiterProjects.map((project) => (
              <motion.article
                key={project.id}
                className="audience-project-card audience-project-card--recruiter"
                variants={sectionReveal}
                whileHover={{ y: -8 }}
              >
                <div className="audience-project-card__media">
                  <img src={project.image} alt={project.title} />
                  <div className="audience-project-card__overlay">
                    <span>Case study</span>
                  </div>
                </div>
                <div className="audience-project-card__body">
                  <span className="audience-project-card__tag">{project.tag}</span>
                  <h3>{project.title}</h3>
                  <ul className="audience-project-card__facts">
                    <li>
                      <strong>Problema</strong>
                      <p>{project.problem}</p>
                    </li>
                    <li>
                      <strong>Solución técnica</strong>
                      <p>{project.technicalSolution}</p>
                    </li>
                    <li>
                      <strong>Tecnologías</strong>
                      <p>{project.technologies}</p>
                    </li>
                    <li>
                      <strong>Reto principal</strong>
                      <p>{project.challenge}</p>
                    </li>
                  </ul>

                  <Link to={project.link} className="audience-link">
                    Ver detalle del proyecto
                  </Link>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </motion.section>

        <motion.section
          id="code"
          className="audience-section audience-feature-band audience-feature-band--code"
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="audience-feature-band__copy">
            <span className="audience-eyebrow">Código y repositorios</span>
            <h2>Material técnico disponible para revisar criterio, estructura e implementación</h2>
            <p>
              Esta sección resume cómo presento evidencia técnica sin romper acuerdos de confidencialidad y manteniendo contexto útil para procesos de selección.
            </p>
          </div>

          <div className="audience-feature-band__panel">
            <div className="audience-feature-band__list">
              <span>Muestras de código según disponibilidad</span>
              <span>Documentación de decisiones técnicas</span>
              <span>Casos con foco en accesibilidad y rendimiento</span>
            </div>
            {profile.githubUrl ? (
              <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
                Ver GitHub
              </a>
            ) : (
              <span>GitHub pendiente por vincular o repositorios privados por confidencialidad</span>
            )}
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={profile.cvUrl}>CV</a>
          </div>
        </motion.section>

        <motion.section
          id="process"
          className="audience-section"
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="audience-section__heading">
            <span className="audience-eyebrow">Cómo trabajo</span>
            <h2>Mi proceso prioriza claridad técnica y ejecución sostenible</h2>
          </div>

          <motion.div className="principles-grid principles-grid--editorial" variants={stagger}>
            {profile.workPrinciples.map((principle, index) => (
              <motion.div
                key={principle}
                className="principle-card"
                variants={sectionReveal}
                whileHover={{ y: -6 }}
              >
                <span>0{index + 1}</span>
                <p>{principle}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        <motion.section
          id="contact"
          className="audience-section audience-contact-card"
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="audience-section__heading">
            <span className="audience-eyebrow">Contacto</span>
            <h2>Disponible para procesos de selección y conversaciones técnicas</h2>
          </div>

          <div className="audience-contact-card__content">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <span>{profile.location}</span>
          </div>
        </motion.section>

        <SiteFooter variant="recruiters" />
      </main>
    </div>
  );
};

export default RecruitersPortfolio;
