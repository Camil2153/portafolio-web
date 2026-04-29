import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  HomeIcon,
  ComputerDesktopIcon,
  FolderIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/outline";

import "./navbar.scss";

const links = [
  { name: "Inicio", icon: HomeIcon, section: "Inicio" },
  { name: "Servicios", icon: ComputerDesktopIcon, section: "Servicios" },
  { name: "Proyectos", icon: FolderIcon, section: "Proyectos" },
  { name: "Contacto", icon: EnvelopeIcon, section: "Contacto" },
];

const Navbar = () => {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const buttonRefs = useRef([]);
  const navRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  useEffect(() => {
    const handleKeyboardNavigation = (e) => {
      if (e.key === "Tab") {
        setHidden(false);
      }
    };

    const handleFocusIn = (e) => {
      if (navRef.current?.contains(e.target)) {
        setHidden(false);
      }
    };

    window.addEventListener("keydown", handleKeyboardNavigation);
    document.addEventListener("focusin", handleFocusIn);

    return () => {
      window.removeEventListener("keydown", handleKeyboardNavigation);
      document.removeEventListener("focusin", handleFocusIn);
    };
  }, []);

  const handleScroll = (section) => {
    const isHomePage = location.pathname === "/";

    if (!isHomePage) {
      navigate('/', { 
        state: { scrollToSection: section },
        replace: location.pathname.startsWith('/project/')
      });
    } else {
      const element = document.getElementById(section);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        setHidden(false);

        // Mover el foco al primer elemento interactivo de la sección
        setTimeout(() => {
          const focusableElements = element.querySelectorAll(
            'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
          );
          
          if (focusableElements.length > 0) {
            focusableElements[0].focus();
          } else {
            element.setAttribute('tabindex', '-1');
            element.focus();
            element.addEventListener('blur', () => {
              element.removeAttribute('tabindex');
            }, { once: true });
          }
        }, 600);
      }
    }
  };

  const handleKeyDown = (e, section) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleScroll(section);
    }
  };

  return (
    <motion.nav
      ref={navRef}
      className="glassy-navbar"
      variants={{
        visible: { y: 0 },
        hidden: { y: "-180%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      aria-label="Navegación principal"
    >
      <div className="navbar-container">
        {links.map((link, index) => {
          const Icon = link.icon;
          return (
            <div key={link.name} className="nav-item-wrapper">
              <button
                ref={(el) => (buttonRefs.current[index] = el)}
                className="nav-item"
                onClick={() => handleScroll(link.section)}
                onKeyDown={(e) => handleKeyDown(e, link.section)}
                aria-label={`Ir a ${link.name}`}
                tabIndex={0}
              >
                <Icon className="icon-svg" aria-hidden="true" />
              </button>
              <span className="tooltip" aria-hidden="true">{link.name}</span>
            </div>
          );
        })}
      </div>

      <div className="spotlight" aria-hidden="true" />
    </motion.nav>
  );
};

export default Navbar;
