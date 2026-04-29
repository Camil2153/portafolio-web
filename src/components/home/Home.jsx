import "./home.scss";
import { motion, useReducedMotion } from "framer-motion";

const stats = [
  { value: "+20", label: "proyectos lanzados" },
  { value: "WCAG", label: "accesibilidad aplicada" },
  { value: "React", label: "frontend escalable" },
];

const featureCards = [
  {
    tone: "accent",
    label: "Desarrollo frontend",
    title: "Interfaces rápidas, mantenibles y claras.",
  },
  {
    tone: "outline",
    label: "UX/UI + motion",
    title: "Narrativa visual que acompaña el scroll y la conversión.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, x: -28, rotate: -3 },
  visible: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const Home = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="home">
      <div className="hero-grid" />
      <div className="glow glow-left" />
      <div className="glow glow-right" />

      <div className="home-container">
        <motion.aside
          className="profile-card"
          variants={cardVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="profile-orbit orbit-top" aria-hidden="true" />
          <div className="profile-orbit orbit-bottom" aria-hidden="true" />

          <div className="profile-media">
            <img src="/camilo-diaz.webp" alt="Camilo Andrés Díaz" />
          </div>

          <div className="profile-copy">
            <p className="profile-role">Frontend developer</p>
            <p className="profile-name">Camilo Andrés Díaz</p>
            <p className="profile-description">
              Construyo experiencias web accesibles, visualmente sólidas y pensadas para negocio.
            </p>
          </div>

          <div className="profile-actions">
            <a href="#Proyectos" className="profile-link">
              Ver proyectos
            </a>
            <a
              href="/Camilo-Andres-Diaz-Schoonewolff-Developer.pdf"
              download
              className="profile-link secondary"
            >
              Descargar CV
            </a>
          </div>
        </motion.aside>

        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p className="eyebrow" variants={itemVariants}>
            Portafolio frontend con enfoque en performance, accesibilidad y detalle visual
          </motion.p>

          <motion.div className="headline-wrap" variants={itemVariants}>
            <h1 className="title">
              FRONTEND
              <span>DESIGNER</span>
            </h1>

            <p className="description">
              Desarrollo interfaces que se sienten contemporáneas, responden con fluidez y
              mantienen una narrativa consistente a lo largo de todo el sitio.
            </p>
          </motion.div>

          <motion.div className="stats" variants={itemVariants}>
            {stats.map((stat) => (
              <div className="stat-item" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </motion.div>

          <motion.div className="feature-cards" variants={itemVariants}>
            {featureCards.map((card, index) => (
              <motion.div
                className={`feature-card ${card.tone}`}
                key={card.title}
                animate={
                  prefersReducedMotion
                    ? {}
                    : { y: index === 0 ? [0, -6, 0] : [0, 6, 0] }
                }
                transition={
                  prefersReducedMotion
                    ? {}
                    : {
                        duration: index === 0 ? 6 : 7,
                        repeat: Infinity,
                        repeatType: "mirror",
                        ease: "easeInOut",
                      }
                }
              >
                <span>{card.label}</span>
                <strong>{card.title}</strong>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <div className="scroll-down" aria-hidden="true">
        <span />
      </div>
    </div>
  );
};

export default Home;
