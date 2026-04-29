import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { profile } from "../../data/profile";
import AudienceNav from "./AudienceNav";
import SiteFooter from "../shared/SiteFooter";
import { clientProjects } from "./portfolioContent";
import "./audience-portfolios-v2.scss";

const clientNavItems = [
  { id: "hero", label: "Inicio" },
  { id: "services", label: "Servicios" },
  { id: "projects", label: "Casos" },
  { id: "testimonials", label: "Testimonios" },
  { id: "contact", label: "Contacto" },
];

const testimonials = [
  {
    name: "Cliente 01",
    role: "Placeholder testimonial",
    quote:
      "Camilo logró traducir una necesidad compleja en una web más clara, más profesional y mucho más fácil de presentar.",
  },
  {
    name: "Cliente 02",
    role: "Placeholder testimonial",
    quote:
      "El proceso fue ordenado, rápido y con una comunicación muy clara en cada etapa del proyecto.",
  },
  {
    name: "Cliente 03",
    role: "Placeholder testimonial",
    quote:
      "La solución final no solo se veía mejor, también nos ayudó a explicar mejor nuestros servicios y generar más confianza.",
  },
];

/* ── helpers ──────────────────────────────────────────────── */

/** Staggered word reveal — split headline into words that slide up */
const WordReveal = ({ text, className = "", delay = 0 }) => {
  const words = text.split(" ");
  return (
    <span className={`word-reveal ${className}`} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} className="word-reveal__mask">
          <motion.span
            className="word-reveal__word"
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 0.72,
              ease: [0.22, 1, 0.36, 1],
              delay: delay + i * 0.08,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

/** Scroll-triggered section reveal */
const Reveal = ({ children, className = "", delay = 0, y = 40 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
};

/** Stagger container */
const StaggerReveal = ({ children, className = "", staggerDelay = 0.1 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px 0px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: staggerDelay, delayChildren: 0.05 } },
      }}
    >
      {children}
    </motion.div>
  );
};

const cardReveal = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] } },
};

/* ── component ────────────────────────────────────────────── */

const ClientsPortfolio = () => {
  useEffect(() => {
    document.title = "Portafolio para clientes | Camilo Díaz";
  }, []);

  /* parallax counter strip */
  const stripRef = useRef(null);
  const { scrollYProgress: stripProgress } = useScroll({
    target: stripRef,
    offset: ["start end", "end start"],
  });
  const stripX = useTransform(stripProgress, [0, 1], ["0%", "-6%"]);

  return (
    <div className="cp cp--clients">
      <AudienceNav
        brand="Camilo Díaz"
        items={clientNavItems}
        variant="clients"
        cta={{ href: profile.whatsappUrl, label: "Escribirme" }}
      />

      <main className="cp__content">
        {/* ── HERO ─────────────────────────────────────────── */}
        <section id="hero" className="cp-hero">
          {/* eyebrow queda arriba — el resto del contenido se empuja al fondo */}
          <motion.span
            className="cp-label cp-hero__eyebrow"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Portafolio · Clientes
          </motion.span>

          <div className="cp-hero__body">
            <h1 className="cp-hero__headline">
              <span className="cp-hero__line cp-hero__line--main">
                <WordReveal text="Te ayudo a tener" delay={0.2} />
              </span>
              <span className="cp-hero__line cp-hero__line--accent">
                <WordReveal text="una web que" delay={0.44} />
              </span>
              <span className="cp-hero__line cp-hero__line--main">
                <WordReveal text="comunique mejor" delay={0.66} />
              </span>
              <span className="cp-hero__line cp-hero__line--muted">
                <WordReveal text="tu valor." delay={0.88} />
              </span>
            </h1>

            <motion.div
              className="cp-hero__bottom"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.1 }}
            >
              <p className="cp-hero__sub">{profile.clientSummary}</p>
              <div className="cp-hero__actions">
                <a href={profile.whatsappUrl} className="cp-btn cp-btn--primary">
                  Hablar por WhatsApp
                </a>
                <a href="#projects" className="cp-btn cp-btn--ghost">
                  Ver casos →
                </a>
              </div>
            </motion.div>

            <motion.div
              className="cp-hero__cards"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.25 }}
            >
              {[
                { label: "Impacto", value: "Presentación más clara y profesional" },
                { label: "Resultado", value: "Web orientada a conversión" },
                { label: "Ideal para", value: "Empresas y marcas personales" },
              ].map((c, i) => (
                <motion.div
                  key={c.label}
                  className="cp-stat-chip"
                  animate={{ y: [0, i % 2 === 0 ? -6 : -10, 0] }}
                  transition={{
                    duration: 5 + i * 0.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.4,
                  }}
                >
                  <span>{c.label}</span>
                  <strong>{c.value}</strong>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── MARQUEE STRIP ─────────────────────────────────── */}
        <div className="cp-marquee" ref={stripRef}>
          <motion.div className="cp-marquee__track" style={{ x: stripX }}>
            {["Claridad", "·", "Confianza", "·", "Conversión", "·", "Diseño", "·", "Impacto", "·", "Resultados", "·"].map(
              (w, i) => (
                <span key={i} className={w === "·" ? "cp-marquee__dot" : ""}>
                  {w}
                </span>
              )
            )}
          </motion.div>
        </div>

        {/* ── SERVICES ─────────────────────────────────────── */}
        <section id="services" className="cp-section">
          <Reveal className="cp-section__header">
            <span className="cp-label">Servicios</span>
            <h2>Servicios pensados para mejorar cómo se presenta tu negocio en la web</h2>
          </Reveal>

          <StaggerReveal className="cp-services-bento" staggerDelay={0.09}>
            {profile.clientServices.map((service, i) => (
              <motion.article
                key={service.title}
                className={`cp-service-card cp-service-card--${i === 0 ? "wide" : "std"}`}
                variants={cardReveal}
                whileHover={{ y: -6, transition: { duration: 0.3 } }}
              >
                <span className="cp-service-card__num">0{i + 1}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </motion.article>
            ))}
          </StaggerReveal>
        </section>

        {/* ── PROJECTS ─────────────────────────────────────── */}
        <section id="projects" className="cp-section">
          <Reveal className="cp-section__header">
            <span className="cp-label">Casos de éxito</span>
            <h2>Proyectos explicados desde el problema del cliente y el valor entregado</h2>
          </Reveal>

          <div className="cp-projects-list">
            {clientProjects.map((project, i) => (
              <Reveal key={project.id} delay={0.05} y={50}>
                <article className={`cp-project-item cp-project-item--${i % 2 === 0 ? "normal" : "flip"}`}>
                  <div className="cp-project-item__media">
                    <div className="cp-project-item__media-inner">
                      <img src={project.image} alt={project.title} />
                    </div>
                    <div className="cp-project-item__index">{String(i + 1).padStart(2, "0")}</div>
                  </div>

                  <div className="cp-project-item__body">
                    <span className="cp-project-item__tag">{project.tag}</span>
                    <h3>{project.title}</h3>

                    <div className="cp-project-item__facts">
                      <div className="cp-fact">
                        <strong>Problema</strong>
                        <p>{project.clientProblem}</p>
                      </div>
                      <div className="cp-fact">
                        <strong>Solución</strong>
                        <p>{project.solution}</p>
                      </div>
                      <div className="cp-fact">
                        <strong>Beneficio</strong>
                        <p>{project.benefit}</p>
                      </div>
                    </div>

                    <Link to={project.link} className="cp-arrow-link">
                      Ver caso completo
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── TESTIMONIALS ─────────────────────────────────── */}
        <section id="testimonials" className="cp-section">
          <Reveal className="cp-section__header">
            <span className="cp-label">Testimonios</span>
            <h2>Lo que dicen quienes ya trabajaron conmigo</h2>
          </Reveal>

          <StaggerReveal className="cp-testimonials" staggerDelay={0.12}>
            {testimonials.map((item) => (
              <motion.article key={item.name} className="cp-testimonial" variants={cardReveal}>
                <div className="cp-testimonial__quote-mark">"</div>
                <p>{item.quote}</p>
                <footer>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </footer>
              </motion.article>
            ))}
          </StaggerReveal>
        </section>

        {/* ── CONTACT ──────────────────────────────────────── */}
        <Reveal id="contact" className="cp-contact-band">
          <div className="cp-contact-band__left">
            <span className="cp-label">Contacto</span>
            <h2>
              Si quieres una web que se vea mejor y trabaje mejor para tu negocio,{" "}
              <em>conversemos.</em>
            </h2>
            <p>
              Puedo ayudarte a aterrizar una landing, una web corporativa o una experiencia más clara para presentar tus
              servicios con más confianza.
            </p>
          </div>

          <div className="cp-contact-band__right">
            <ul className="cp-contact-band__checks">
              {["Respuesta clara y rápida", "Proceso simple desde el primer contacto", "Enfoque visual, técnico y comercial"].map(
                (item) => (
                  <li key={item}>
                    <span className="cp-check">✓</span>
                    {item}
                  </li>
                )
              )}
            </ul>
            <div className="cp-contact-band__btns">
              <a href={profile.whatsappUrl} className="cp-btn cp-btn--primary">
                WhatsApp
              </a>
              <a href={`mailto:${profile.email}`} className="cp-btn cp-btn--outline">
                Correo electrónico
              </a>
            </div>
          </div>
        </Reveal>

        <SiteFooter variant="clients" />
      </main>
    </div>
  );
};

export default ClientsPortfolio;