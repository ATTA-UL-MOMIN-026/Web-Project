import { useEffect, useRef } from "react";

// ─── Animated counter ─────────────────────────────────────────────────────────
function StatCounter({ end, suffix = "", label }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        let start = 0;
        const duration = 1800;
        const step = (timestamp) => {
          if (!start) start = timestamp;
          const progress = Math.min((timestamp - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(eased * end) + suffix;
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [end, suffix]);

  return (
    <div style={{ textAlign: "center" }}>
      <div
        ref={ref}
        style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: "clamp(2rem, 4vw, 3rem)",
          fontWeight: 800,
          background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        0{suffix}
      </div>
      <p
        style={{ fontSize: "0.88rem", color: "#64748b", marginTop: "0.25rem" }}
      >
        {label}
      </p>
    </div>
  );
}

export default function Home() {
  // Orb cursor effect
  useEffect(() => {
    const orb = document.getElementById("hero-orb");
    if (!orb) return;
    const move = (e) => {
      orb.style.left = e.clientX - 200 + "px";
      orb.style.top = e.clientY - 200 + "px";
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const s = {
    hero: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      position: "relative",
      overflow: "hidden",
      paddingTop: "6rem",
    },
    orbWrapper: {
      position: "absolute",
      inset: 0,
      overflow: "hidden",
      pointerEvents: "none",
      zIndex: 0,
    },
    orb: {
      position: "absolute",
      width: "400px",
      height: "400px",
      borderRadius: "50%",
      background:
        "radial-gradient(circle, rgba(124,58,237,0.18) 0%, transparent 70%)",
      transition: "left 0.6s ease, top 0.6s ease",
      filter: "blur(40px)",
    },
    orbStatic1: {
      position: "absolute",
      width: "600px",
      height: "600px",
      borderRadius: "50%",
      background:
        "radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)",
      top: "-200px",
      right: "-100px",
      filter: "blur(80px)",
    },
    orbStatic2: {
      position: "absolute",
      width: "400px",
      height: "400px",
      borderRadius: "50%",
      background:
        "radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 70%)",
      bottom: "0",
      left: "10%",
      filter: "blur(60px)",
    },
    heroContent: {
      position: "relative",
      zIndex: 1,
    },
    eyebrow: {
      display: "inline-flex",
      alignItems: "center",
      gap: "0.6rem",
      padding: "0.4rem 1rem",
      background: "rgba(124,58,237,0.1)",
      border: "1px solid rgba(124,58,237,0.25)",
      borderRadius: "100px",
      fontSize: "0.8rem",
      fontWeight: 600,
      color: "#8b5cf6",
      marginBottom: "1.5rem",
      animation: "fade-in-up 0.8s ease both",
    },
    dot: {
      width: "6px",
      height: "6px",
      borderRadius: "50%",
      background: "#8b5cf6",
    },
    h1: {
      animation: "fade-in-up 0.8s 0.15s ease both",
      marginBottom: "1.5rem",
    },
    heroDesc: {
      fontSize: "1.1rem",
      maxWidth: "52ch",
      lineHeight: 1.75,
      animation: "fade-in-up 0.8s 0.3s ease both",
      marginBottom: "2.5rem",
    },
    heroActions: {
      display: "flex",
      gap: "1rem",
      flexWrap: "wrap",
      animation: "fade-in-up 0.8s 0.45s ease both",
    },
    statsRow: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "1.5rem",
      marginTop: "5rem",
      paddingTop: "3rem",
      borderTop: "1px solid rgba(255,255,255,0.06)",
    },
    // Services overview
    serviceCard: {
      background: "#161d2e",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: "16px",
      padding: "1.75rem",
      transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)",
      cursor: "default",
      position: "relative",
      overflow: "hidden",
    },
    iconWrap: {
      width: "48px",
      height: "48px",
      borderRadius: "12px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "1.4rem",
      marginBottom: "1rem",
    },
    missionSection: {
      padding: "5rem 0",
      background:
        "linear-gradient(180deg, #0a0e1a 0%, #0d1120 50%, #0a0e1a 100%)",
    },
    missionGrid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "4rem",
      alignItems: "center",
    },
    pillar: {
      display: "flex",
      gap: "1rem",
      padding: "1.25rem",
      borderRadius: "12px",
      background: "rgba(255,255,255,0.02)",
      border: "1px solid rgba(255,255,255,0.05)",
      marginBottom: "1rem",
      transition: "all 0.3s ease",
    },
    pillarIcon: {
      fontSize: "1.3rem",
      flexShrink: 0,
      marginTop: "2px",
    },
  };

  const services = [
    {
      icon: "🌐",
      color: "rgba(124,58,237,0.15)",
      title: "Web Development",
      desc: "Performant, accessible web applications engineered to scale from day one.",
      tech: ["React", "Next.js", "Node.js"],
    },
    {
      icon: "⚙️",
      color: "rgba(6,182,212,0.12)",
      title: "Software Development",
      desc: "End-to-end custom software solutions tailored to your business logic.",
      tech: ["Python", "APIs", "Microservices"],
    },
    {
      icon: "✦",
      color: "rgba(236,72,153,0.12)",
      title: "UI/UX Design",
      desc: "Interfaces shaped by user research—beautiful, intuitive, and conversion-focused.",
      tech: ["Figma", "Prototyping", "Design Systems"],
    },
    {
      icon: "☁️",
      color: "rgba(34,197,94,0.1)",
      title: "Cloud & DevOps",
      desc: "CI/CD pipelines, container orchestration, and infrastructure that doesn't sleep.",
      tech: ["AWS", "Docker", "GitHub Actions"],
    },
  ];

  const pillars = [
    {
      icon: "🎯",
      title: "Precision Engineering",
      desc: "Every line of code is intentional and reviewed.",
    },
    {
      icon: "🔒",
      title: "Security First",
      desc: "OWASP best practices baked in from the start.",
    },
    {
      icon: "⚡",
      title: "Speed to Market",
      desc: "Agile sprints that ship value, not just effort.",
    },
    {
      icon: "📈",
      title: "Built to Scale",
      desc: "Architecture designed for tomorrow's traffic.",
    },
  ];

  const handleCardHover = (e, on) => {
    e.currentTarget.style.transform = on ? "translateY(-6px)" : "translateY(0)";
    e.currentTarget.style.boxShadow = on
      ? "0 12px 40px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.1)"
      : "none";
  };

  const handlePillarHover = (e, on) => {
    e.currentTarget.style.background = on
      ? "rgba(124,58,237,0.06)"
      : "rgba(255,255,255,0.02)";
    e.currentTarget.style.borderColor = on
      ? "rgba(124,58,237,0.2)"
      : "rgba(255,255,255,0.05)";
  };

  return (
    <>
      {/* ── Hero ── */}
      <section id="home" style={s.hero}>
        <div style={s.orbWrapper}>
          <div id="hero-orb" style={s.orb} />
          <div style={s.orbStatic1} />
          <div style={s.orbStatic2} />
        </div>

        <div className="container" style={s.heroContent}>
          <div style={s.eyebrow}>
            <span style={s.dot} />
            Lahore's Premier Software Studio
          </div>

          <h1 style={s.h1}>
            We Build Software
            <br />
            That <span className="gradient-text">Shapes the Future</span>
          </h1>

          <p style={{ ...s.heroDesc, color: "#94a3b8" }}>
            AminTech is a full-service software development company delivering
            precision-engineered web applications, bespoke software, and
            award-worthy digital experiences—on time, every time.
          </p>

          <div style={s.heroActions}>
            <button
              className="btn-primary"
              onClick={() =>
                document
                  .querySelector("#contact")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              Start a Project →
            </button>
            <button
              className="btn-ghost"
              onClick={() =>
                document
                  .querySelector("#portfolio")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              View Our Work
            </button>
          </div>

          {/* Stats */}
          <div style={s.statsRow} className="stats-row">
            <StatCounter end={50} suffix="+" label="Projects Delivered" />
            <StatCounter end={3} suffix="+" label="Years Experience" />
            <StatCounter end={100} suffix="%" label="Client Satisfaction" />
            <StatCounter end={12} suffix="+" label="Team Members" />
          </div>
        </div>
      </section>

      {/* ── Services Overview ── */}
      <section className="section" style={{ background: "#0d1120" }}>
        <div className="container">
          <div className="reveal">
            <span className="section-label">What We Do</span>
            <h2 className="section-title">
              Services Built for <span className="gradient-text">Impact</span>
            </h2>
            <p className="section-sub">
              From idea to launch and beyond—our cross-functional teams deliver
              across the full product lifecycle.
            </p>
          </div>

          <div className="grid-2">
            {services.map((svc, i) => (
              <div
                key={i}
                className={`reveal reveal-delay-${i + 1}`}
                style={s.serviceCard}
                onMouseEnter={(e) => handleCardHover(e, true)}
                onMouseLeave={(e) => handleCardHover(e, false)}
              >
                <div style={{ ...s.iconWrap, background: svc.color }}>
                  {svc.icon}
                </div>
                <h3 style={{ marginBottom: "0.5rem" }}>{svc.title}</h3>
                <p style={{ fontSize: "0.92rem", marginBottom: "1rem" }}>
                  {svc.desc}
                </p>
                <div
                  style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}
                >
                  {svc.tech.map((t) => (
                    <span key={t} className="badge">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission ── */}
      <section style={s.missionSection}>
        <div className="container">
          <div style={s.missionGrid} className="mission-grid">
            <div className="reveal">
              <span className="section-label">Our Mission</span>
              <h2 className="section-title">
                Engineering Excellence,
                <br />
                <span className="gradient-text">Delivered With Care</span>
              </h2>
              <p style={{ fontSize: "1rem", marginBottom: "2rem" }}>
                We believe great software is equal parts technical mastery and
                human empathy. Every project we ship is a collaboration—your
                vision, our craft.
              </p>
              <button
                className="btn-primary"
                onClick={() =>
                  document
                    .querySelector("#about")
                    .scrollIntoView({ behavior: "smooth" })
                }
              >
                Meet the Team →
              </button>
            </div>

            <div className="reveal reveal-delay-2">
              {pillars.map((p, i) => (
                <div
                  key={i}
                  style={s.pillar}
                  onMouseEnter={(e) => handlePillarHover(e, true)}
                  onMouseLeave={(e) => handlePillarHover(e, false)}
                >
                  <span style={s.pillarIcon}>{p.icon}</span>
                  <div>
                    <h3 style={{ fontSize: "1rem", marginBottom: "0.2rem" }}>
                      {p.title}
                    </h3>
                    <p style={{ fontSize: "0.88rem" }}>{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .stats-row { grid-template-columns: repeat(2, 1fr) !important; }
          .mission-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
        }
        @media (max-width: 480px) {
          .stats-row { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </>
  );
}
