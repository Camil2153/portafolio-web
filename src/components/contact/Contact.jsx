import "./contact.scss";
import { motion } from "framer-motion";

const Contact = () => {
  const currentYear = new Date().getFullYear();
  const contactInfo = [
    { label: "Email", value: "camilodiazschoonewolff@outlook.com", link: "mailto:camilodiazschoonewolff@outlook.com", delay: 0.2 },
    { label: "Phone", value: "+57 314 275 0829", link: "tel:+573142750829", delay: 0.3 },
    { label: "Location", value: "Fusagasugá, Cundinamarca, Colombia", link: null, delay: 0.4 }
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/camilodiazschoonewolff",
      screenReaderLabel: "LinkedIn de Camilo, se abrira en una nueva pestana",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      )
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/c.d_schoonewolff/",
      screenReaderLabel: "Instagram de Camilo, se abrira en una nueva pestana",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      )
    }
  ];

  const techStack = [
    { name: "HTML5", icon: "html5-plain" },
    { name: "CSS3", icon: "css3-plain" },
    { name: "JavaScript", icon: "javascript-plain" },
    { name: "React", icon: "react-original" },
    { name: "Docker", icon: "docker-plain" },
    { name: "Laravel", icon: "laravel-plain" },
    { name: "WordPress", icon: "wordpress-plain" },
    { name: "PHP", icon: "php-plain" },
    { name: "Node JS", icon: "nodejs-plain" },
    { name: "Figma", icon: "figma-plain" }
  ];

  const floatingPositions = [
    { top: "5%", right: "3%", rotate: -12, floatDelay: 0 },
    { top: "12%", right: "15%", rotate: 15, floatDelay: 1.2 },
    { top: "4%", right: "28%", rotate: -8, floatDelay: 0.8 },
    { top: "20%", right: "5%", rotate: 10, floatDelay: 1.8 },
    { top: "30%", right: "20%", rotate: -15, floatDelay: 0.4 },
    { top: "10%", right: "42%", rotate: 8, floatDelay: 2.2 },
    { top: "22%", right: "35%", rotate: -10, floatDelay: 1.5 },
    { top: "38%", right: "8%", rotate: 12, floatDelay: 0.6 },
    { top: "35%", right: "32%", rotate: -6, floatDelay: 2.5 },
    { top: "45%", right: "18%", rotate: 14, floatDelay: 1.0 }
  ];

  const floatVariants = {
    float: (delay) => ({
      y: [0, -16, 0],
      transition: {
        duration: 5 + delay * 0.5,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut",
        delay: delay
      }
    })
  };

  return (
    <div className="contact">
      {/* NUEVO: Wrapper con bordes redondeados */}
      <div className="contact-wrapper">
        
        <div className="contact-container">
          {/* Tech Stack flotante en esquina superior derecha */}
          <motion.div
            className="tech-stack-floating"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            viewport={{ once: true }}
            aria-hidden="true"
          >
            <span className="tech-label">Tech Stack</span>
            <div className="tech-icons-floating">
              {techStack.map((tech, index) => {
                const pos = floatingPositions[index];
                return (
                  <motion.div
                    key={tech.name}
                    className="tech-icon-floating"
                    custom={pos.floatDelay}
                    variants={floatVariants}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    animate="float"
                    transition={{ duration: 0.8, delay: 0.9 + index * 0.1, type: "spring", stiffness: 150 }}
                    whileHover={{ scale: 1.3, y: -20 }}
                    style={{
                      position: "absolute",
                      top: pos.top,
                      right: pos.right,
                      rotate: `${pos.rotate}deg`
                    }}
                    viewport={{ once: true }}
                  >
                    <i className={`devicon-${tech.icon} colored`}></i>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Lado izquierdo - Información */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <motion.div
              className="name-section"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h2 className="contact-name">Camilo Andrés Díaz Schoonewolff</h2>
              <p className="contact-role">Web Developer / UI Designer</p>
              <p className="sr-only">
                Tecnologias principales: {techStack.map((tech) => tech.name).join(", ")}.
              </p>
            </motion.div>

            <div className="contact-details">
              {contactInfo.map((item) => (
                <motion.div
                  key={item.label}
                  className="contact-item"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: item.delay }}
                  viewport={{ once: true }}
                  whileHover={{ x: 10 }}
                >
                  <span className="contact-label">{item.label}</span>
                  {item.link ? (
                    <motion.a
                      href={item.link}
                      className="contact-value"
                      whileHover={{ color: "#ff8c00" }}
                    >
                      {item.value}
                    </motion.a>
                  ) : (
                    <span className="contact-value">{item.value}</span>
                  )}
                </motion.div>
              ))}

              <motion.div
                className="social-links"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
              >
                <span className="contact-label">Connect</span>
                <div className="social-icons">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-icon"
                      aria-label={social.screenReaderLabel}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.6 + index * 0.1, type: "spring", stiffness: 200 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 1 }}
                      viewport={{ once: true }}
                    >
                      {social.icon}
                      <span className="sr-only">{social.screenReaderLabel}</span>
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Lado derecho - Ícono animado */}
          <motion.div
            className="contact-visual"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "backOut" }}
            viewport={{ once: true }}
            aria-hidden="true"
          >
            <div className="animated-icon">
              <motion.div className="orbit orbit-1" animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}>
                <div className="orbit-dot"></div>
              </motion.div>
              <motion.div className="orbit orbit-2" animate={{ rotate: -360 }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }}>
                <div className="orbit-dot"></div>
              </motion.div>
              <motion.div className="orbit orbit-3" animate={{ rotate: 360 }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }}>
                <div className="orbit-dot"></div>
              </motion.div>

              <motion.div
                className="icon-center"
                animate={{
                  scale: [1, 1.1, 1],
                  boxShadow: ["0 0 20px rgba(255, 140, 0, 0.3)", "0 0 40px rgba(255, 140, 0, 0.6)", "0 0 20px rgba(255, 140, 0, 0.3)"]
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <motion.path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} />
                  <motion.path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, delay: 0.5, repeat: Infinity, ease: "easeInOut" }} />
                  <motion.path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, delay: 1, repeat: Infinity, ease: "easeInOut" }} />
                </svg>
              </motion.div>

              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="particle"
                  style={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%` }}
                  animate={{ y: [0, -30, 0], opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 2 }}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Footer dentro del wrapper */}
        <motion.footer
          className="contact-footer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.div className="footer-line" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 1.2, ease: "easeOut" }} viewport={{ once: true }} />
          <p>© {currentYear} Camilo Díaz. All rights reserved.</p>
        </motion.footer>

      </div>
      {/* FIN wrapper */}
    </div>
  );
};

export default Contact;
