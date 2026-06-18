import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight nav link based on scroll position
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive("#" + e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => s && observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleNav = (href) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const styles = {
    nav: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      padding: scrolled ? "0.75rem 0" : "1.25rem 0",
      background: scrolled ? "rgba(10,14,26,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(18px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      transition: "all 0.4s cubic-bezier(0.4,0,0.2,1)",
    },
    inner: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    },
    logo: {
      fontFamily: "'Syne', sans-serif",
      fontWeight: 800,
      fontSize: "1.4rem",
      letterSpacing: "-0.02em",
      cursor: "pointer",
    },
    logoSpan: {
      background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
    },
    desktopLinks: {
      display: "flex",
      gap: "0.25rem",
      alignItems: "center",
    },
    link: (isActive) => ({
      fontFamily: "'Inter', sans-serif",
      fontWeight: 500,
      fontSize: "0.9rem",
      padding: "0.45rem 1rem",
      borderRadius: "8px",
      color: isActive ? "#fff" : "#94a3b8",
      background: isActive ? "rgba(124,58,237,0.18)" : "transparent",
      border: isActive
        ? "1px solid rgba(124,58,237,0.3)"
        : "1px solid transparent",
      transition: "all 0.25s ease",
      cursor: "pointer",
    }),
    cta: {
      marginLeft: "0.5rem",
      padding: "0.5rem 1.25rem",
      background: "#7c3aed",
      color: "#fff",
      fontFamily: "'Syne', sans-serif",
      fontWeight: 600,
      fontSize: "0.88rem",
      borderRadius: "8px",
      transition: "all 0.25s ease",
      cursor: "pointer",
    },
    burger: {
      display: "none",
      flexDirection: "column",
      gap: "5px",
      padding: "6px",
      cursor: "pointer",
      background: "none",
      border: "none",
    },
    burgerLine: {
      width: "22px",
      height: "2px",
      background: "#f8fafc",
      borderRadius: "2px",
      transition: "all 0.3s ease",
    },
    mobileMenu: {
      position: "fixed",
      inset: 0,
      background: "rgba(10,14,26,0.97)",
      backdropFilter: "blur(20px)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "1.25rem",
      zIndex: 999,
      opacity: menuOpen ? 1 : 0,
      pointerEvents: menuOpen ? "all" : "none",
      transition: "opacity 0.3s ease",
    },
    mobileLink: (isActive) => ({
      fontFamily: "'Syne', sans-serif",
      fontWeight: 700,
      fontSize: "2rem",
      color: isActive ? "#8b5cf6" : "#f8fafc",
      transition: "color 0.2s ease",
      cursor: "pointer",
    }),
    closeBtn: {
      position: "absolute",
      top: "1.5rem",
      right: "1.5rem",
      fontFamily: "'Syne', sans-serif",
      fontSize: "1.5rem",
      color: "#94a3b8",
      cursor: "pointer",
      padding: "0.5rem",
      background: "none",
      border: "none",
    },
  };

  return (
    <>
      <nav style={styles.nav}>
        <div className="container" style={styles.inner}>
          {/* Logo */}
          <div onClick={() => handleNav("#home")} style={styles.logo}>
            <span style={styles.logoSpan}>Amin</span>Tech
          </div>

          {/* Desktop links */}
          <div style={styles.desktopLinks} className="nav-desktop">
            {NAV_LINKS.map(({ label, href }) => (
              <button
                key={href}
                onClick={() => handleNav(href)}
                style={styles.link(active === href)}
              >
                {label}
              </button>
            ))}
            <button
              onClick={() => handleNav("#contact")}
              style={styles.cta}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 8px 24px rgba(124,58,237,0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              Get a Quote →
            </button>
          </div>

          {/* Burger */}
          <button
            style={{ ...styles.burger, display: "flex" }}
            className="nav-burger"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <span style={styles.burgerLine} />
            <span style={styles.burgerLine} />
            <span style={{ ...styles.burgerLine, width: "14px" }} />
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div style={styles.mobileMenu}>
        <button style={styles.closeBtn} onClick={() => setMenuOpen(false)}>
          ✕
        </button>
        {NAV_LINKS.map(({ label, href }) => (
          <button
            key={href}
            onClick={() => handleNav(href)}
            style={styles.mobileLink(active === href)}
          >
            {label}
          </button>
        ))}
      </div>

      <style>{`
        @media (min-width: 769px) { .nav-burger { display: none !important; } }
        @media (max-width: 768px)  { .nav-desktop { display: none !important; } }
      `}</style>
    </>
  );
}
