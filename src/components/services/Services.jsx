import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import './Services.scss';

const Services = () => {
  const [expandedIndex, setExpandedIndex] = useState(0);
  const serviceRefs = useRef([]);

  const services = [
    {
      number: '1',
      title: 'Diseño UX/UI',
      items: [
        'Wireframes, prototipos y flujos para interfaces intuitivas',
        'Usabilidad y accesibilidad (MinTIC, NTC 5854)',
        'Análisis de métricas y comportamiento usuario'
      ],
      image: '/ui_ux.webp'
    },
    {
      number: '2',
      title: 'Desarrollo Front-End',
      items: [
        'Sitios web responsivos con HTML, CSS, JS y PHP',
        'Componentes dinámicos y automatización',
        'Optimización de rendimiento y SEO técnico'
      ],
      image: '/front-end.webp'
    },
    {
      number: '3',
      title: 'Análisis de Requerimientos',
      items: [
        'Levantamiento y documentación técnica',
        'Historias de usuario y criterios de aceptación',
        'Soluciones viables alineadas con objetivos'
      ],
      image: '/analista.webp'
    },
    {
      number: '4',
      title: 'Gestión de Proyectos',
      items: [
        'Coordinación de equipos y proveedores',
        'Metodologías ágiles (SCRUM)',
        'Validación normativa y arquitectura'
      ],
      image: '/projects.webp'
    }
  ];

  const toggleService = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleService(index);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { 
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  return (
    <section className="services" aria-labelledby="services-heading">
      <div className="services-container">
        <motion.header 
          className="services-header"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
        >
          <motion.span 
            className="tag"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            aria-label="Categoría"
          >
            SERVICIOS
          </motion.span>
          <h2 id="services-heading" className="services-title">
            Lo que puedo hacer por ti
          </h2>
        </motion.header>

        <div className="services-content">
          <motion.div 
            className="services-list"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            style={{ overflow: 'hidden' }}
            role="list"
            aria-label="Lista de servicios disponibles"
          >
            {services.map((service, index) => (
              <motion.article 
                key={index} 
                className={`service-item ${expandedIndex === index ? 'expanded' : ''}`}
                variants={itemVariants}
                role="listitem"
              >
                <motion.div 
                  className="service-header"
                  onClick={() => toggleService(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.3 }}
                  tabIndex={0}
                  role="button"
                  aria-expanded={expandedIndex === index}
                  aria-controls={`service-content-${index}`}
                  aria-label={`${service.title}. ${expandedIndex === index ? 'Clic para contraer' : 'Clic para expandir'}`}
                  ref={(el) => (serviceRefs.current[index] = el)}
                >
                  <h3 className="service-number-title">
                    <span className="service-number" aria-hidden="true">{service.number}.</span>
                    <span className="service-title">{service.title}</span>
                  </h3>
                  <span 
                    className="expand-btn"
                    aria-hidden="true"
                  >
                    <svg 
                      width="24" 
                      height="24" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </motion.div>

                <motion.div 
                  id={`service-content-${index}`}
                  className="service-content"
                  initial={false}
                  animate={{
                    height: expandedIndex === index ? 'auto' : 0,
                    opacity: expandedIndex === index ? 1 : 0
                  }}
                  transition={{ 
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  aria-hidden={expandedIndex !== index}
                >
                  <div className="service-details">
                    <ul 
                      className="service-items"
                      aria-label={`Características de ${service.title}`}
                    >
                      {service.items.map((item, itemIndex) => (
                        <motion.li 
                          key={itemIndex}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ 
                            opacity: expandedIndex === index ? 1 : 0,
                            x: expandedIndex === index ? 0 : -10
                          }}
                          transition={{ 
                            delay: expandedIndex === index ? itemIndex * 0.1 : 0,
                            duration: 0.4
                          }}
                        >
                          <svg 
                            width="18" 
                            height="18" 
                            viewBox="0 0 24 24" 
                            fill="none"
                            aria-hidden="true"
                            focusable="false"
                          >
                            <circle cx="12" cy="12" r="10" stroke="#ff8c00" strokeWidth="2"/>
                            <path d="M8 12l3 3 5-5" stroke="#ff8c00" strokeWidth="2" strokeLinecap="round"/>
                          </svg>
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </motion.article>
            ))}
          </motion.div>

          <motion.aside 
            className="services-image"
            initial={{ opacity: 0, scale: 0.95, x: 30 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            aria-hidden="true"
          >
            <div className="image-wrapper">
              <motion.img 
                key={expandedIndex}
                src={services[expandedIndex]?.image || services[0].image} 
                alt=""
                aria-hidden="true"
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
};

export default Services;
