// src/App.jsx
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./app.scss";
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/navbar/Navbar";
import Home from "./components/home/Home";
import Services from "./components/services/Services";
import Projects from "./components/projects/Projects";
import Contact from "./components/contact/Contact";
import ProjectDetail from "./components/projects/ProjectDetail";
import StatusPage from "./components/status/StatusPage";
import SitemapPage from "./components/sitemap/SitemapPage";
import RecruitersPortfolio from "./components/audience/RecruitersPortfolio";
import ClientsPortfolio from "./components/audience/ClientsPortfolio";

const ScrollHandler = ({ children }) => {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/") {
      document.title = "Camilo Díaz | Desarrollador Web & UI";
    }

    if (location.state?.scrollToSection) {
      const section = location.state.scrollToSection;
      setTimeout(() => {
        const element = document.getElementById(section);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  return children;
};

const AppContent = () => {
  const location = useLocation();
  const isAudienceRoute =
    location.pathname.startsWith("/reclutadores") ||
    location.pathname.startsWith("/clientes");

  // ─── CLAVE: activar/desactivar scroll-snap según la ruta ───
  // En las rutas de audiencia el scroll-snap rompe el layout,
  // así que lo quitamos del <html> y lo restauramos al salir.
  useEffect(() => {
    if (isAudienceRoute) {
      document.documentElement.classList.add("no-snap");
    } else {
      document.documentElement.classList.remove("no-snap");
    }
    return () => {
      document.documentElement.classList.remove("no-snap");
    };
  }, [isAudienceRoute]);

  return (
    <div style={{ minHeight: "100vh" }}>
      <a href="#main-content" className="skip-to-content">
        Saltar al contenido principal
      </a>

      {!isAudienceRoute ? <Navbar /> : null}

      <main id="main-content">
        <Routes>
          <Route
            path="/"
            element={
              // ─── CLAVE: clase "main-sections" para que los estilos
              // de section { height: 100vh } solo apliquen aquí
              <div className="main-sections">
                <section id="Inicio"><Home /></section>
                <section id="Servicios"><Services /></section>
                <div id="Proyectos" />
                <Projects />
                <section id="Contacto"><Contact /></section>
              </div>
            }
          />

          <Route path="/reclutadores" element={<RecruitersPortfolio />} />
          <Route path="/clientes" element={<ClientsPortfolio />} />
          <Route path="/project/:tag" element={<ProjectDetail />} />
          <Route path="/mapa-del-sitio" element={<SitemapPage />} />

          <Route
            path="*"
            element={
              <StatusPage
                code="404"
                title="Esta pagina no existe"
                message="La ruta que intentaste abrir no forma parte del portafolio. Puedes volver al inicio o revisar el mapa del sitio."
                documentTitle="404 | Pagina no encontrada | Camilo Díaz"
                primaryAction={{ to: "/", label: "Volver al inicio" }}
                secondaryAction={{ to: "/mapa-del-sitio", label: "Ver mapa del sitio" }}
              />
            }
          />
        </Routes>
      </main>
    </div>
  );
};

const App = () => {
  useEffect(() => {
    function handleFirstTab(e) {
      if (e.key === "Tab") {
        document.body.classList.add("user-is-tabbing");
        window.removeEventListener("keydown", handleFirstTab);
        window.addEventListener("mousedown", handleMouseDownOnce);
      }
    }

    function handleMouseDownOnce() {
      document.body.classList.remove("user-is-tabbing");
      window.removeEventListener("mousedown", handleMouseDownOnce);
      window.addEventListener("keydown", handleFirstTab);
    }

    window.addEventListener("keydown", handleFirstTab);

    return () => {
      window.removeEventListener("keydown", handleFirstTab);
      window.removeEventListener("mousedown", handleMouseDownOnce);
    };
  }, []);

  return (
    <Router>
      <ScrollHandler>
        <AppContent />
      </ScrollHandler>
    </Router>
  );
};

export default App;