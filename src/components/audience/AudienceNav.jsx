import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const AudienceNav = ({ brand, items, cta, variant = "recruiters" }) => {
  const { scrollY } = useScroll();
  const navRef = useRef(null);
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;

    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  useEffect(() => {
    const handleKeyboardNavigation = (event) => {
      if (event.key === "Tab") {
        setHidden(false);
      }
    };

    const handleFocusIn = (event) => {
      if (navRef.current?.contains(event.target)) {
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

  return (
    <motion.nav
      ref={navRef}
      className={`audience-nav audience-nav--${variant}`}
      aria-label={`Navegación ${brand}`}
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: "-160%", opacity: 0.92 },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
    >
      <a href={`#${items[0]?.id}`} className="audience-nav__brand">
        {brand}
      </a>

      <div className="audience-nav__links">
        {items.map((item) => (
          <a key={item.id} href={`#${item.id}`} className="audience-nav__link">
            {item.label}
          </a>
        ))}
      </div>

      {cta ? (
        <a href={cta.href} className="audience-nav__cta">
          {cta.label}
        </a>
      ) : null}
    </motion.nav>
  );
};

export default AudienceNav;
