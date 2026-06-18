import { useState } from "react";

const services = [
  {
    id: "web",
    icon: "🌐",
    title: "Web Development",
    tagline: "Modern, Fast, Accessible",
    gradient: "135deg, #7c3aed, #4f46e5",
    desc: "We architect and build high-performance web applications using modern frameworks. From marketing sites to complex SaaS platforms—every project ships with clean code, full test coverage, and CI/CD from day one.",
    features: [
      "React / Next.js / Vue development",
      "RESTful & GraphQL API integration",
      "Progressive Web Apps (PWA)",
      "Core Web Vitals optimization",
      "Accessibility (WCAG 2.1 AA)",
      "Headless CMS integration",
    ],
    deliverables: [
      "Source code",
      "Technical docs",
      "Deployment setup",
      "30-day support",
    ],
    timeline: "4–12 weeks",
    stack: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    id: "software",
    icon: "⚙️",
    title: "Software Development",
    tagline: "Engineered for Scale",
    gradient: "135deg, #0891b2, #0e7490",
    desc: "Custom software built to your exact specifications. We specialize in enterprise-grade systems, workflow automation, and mission-critical applications that your business can depend on 24/7.",
    features: [
      "Custom ERP & CRM systems",
      "Hospital & clinic management",
      "Inventory & supply chain systems",
      "Payment gateway integration",
      "Third-party API orchestration",
      "Legacy system modernization",
    ],
    deliverables: [
      "Architecture docs",
      "API documentation",
      "Test suite",
      "Training session",
    ],
    timeline: "8–24 weeks",
    stack: ["Python", "Django", "PostgreSQL", "Redis", "Docker"],
  },
  {
    id: "uiux",
    icon: "✦",
    title: "UI/UX Design",
    tagline: "Design That Converts",
    gradient: "135deg, #db2777, #9333ea",
    desc: "We conduct real user research, then translate insights into interfaces that feel effortless. Every pixel is intentional. Every interaction is tested. We deliver design systems that scale with your product.",
    features: [
      "User research & journey mapping",
      "Wireframing & low-fi prototyping",
      "High-fidelity Figma mockups",
      "Interactive prototype testing",
      "Design system creation",
      "Handoff-ready developer specs",
    ],
    deliverables: [
      "Figma source files",
      "Design system",
      "Style guide",
      "Prototype",
    ],
    timeline: "2–8 weeks",
    stack: ["Figma", "FigJam", "Maze", "Hotjar", "Principle"],
  },
];

const process = [
  {
    step: "01",
    title: "Discovery",
    desc: "We audit your goals, users, and constraints in a focused kick-off.",
  },
  {
    step: "02",
    title: "Strategy",
    desc: "Architecture decisions, tech stack selection, and sprint planning.",
  },
  {
    step: "03",
    title: "Build",
    desc: "Iterative development with weekly demos and continuous deployment.",
  },
  {
    step: "04",
    title: "QA & Launch",
    desc: "Rigorous testing, performance audits, then a confident go-live.",
  },
  {
    step: "05",
    title: "Support",
    desc: "Post-launch monitoring, iteration, and growth engineering.",
  },
];

export default function Services() {
  const [active, setActive] = useState("web");
  const current = services.find((s) => s.id === active);

  const s = {
    hero: {
      background: "linear-gradient(180deg, #0d1120 0%, #0a0e1a 100%)",
      padding: "8rem 0 5rem",
      textAlign: "center",
    },
    tabRow: {
      display: "flex",
      gap: "0.75rem",
      marginBottom: "3rem",
      flexWrap: "wrap",
    },
    tab: (isActive) => ({
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
      padding: "0.65rem 1.5rem",
      borderRadius: "100px",
      fontFamily: "'Syne', sans-serif",
      fontWeight: 600,
      fontSize: "0.9rem",
      cursor: "pointer",
      transition: "all 0.3s ease",
      border: isActive
        ? "1px solid rgba(124,58,237,0.4)"
        : "1px solid rgba(255,255,255,0.07)",
      background: isActive
        ? "linear-gradient(135deg, rgba(124,58,237,0.25), rgba(124,58,237,0.1))"
        : "rgba(255,255,255,0.02)",
      color: isActive ? "#c4b5fd" : "#94a3b8",
      boxShadow: isActive ? "0 0 20px rgba(124,58,237,0.2)" : "none",
    }),
    detailGrid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "2rem",
      alignItems: "start",
    },
    detailLeft: {
      background: "#161d2e",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: "20px",
      padding: "2.5rem",
      position: "relative",
      overflow: "hidden",
    },
    accent: (gradient) => ({
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "3px",
      background: `linear-gradient(${gradient})`,
    }),
    featureList: {
      display: "flex",
      flexDirection: "column",
      gap: "0.6rem",
      marginTop: "1.5rem",
    },
    featureItem: {
      display: "flex",
      alignItems: "center",
      gap: "0.6rem",
      fontSize: "0.92rem",
      color: "#cbd5e1",
    },
    check: {
      width: "18px",
      height: "18px",
      borderRadius: "50%",
      background: "rgba(124,58,237,0.2)",
      border: "1px solid rgba(124,58,237,0.35)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "0.6rem",
      color: "#8b5cf6",
      flexShrink: 0,
    },
    detailRight: {
      display: "flex",
      flexDirection: "column",
      gap: "1.25rem",
    },
    infoBox: {
      background: "#161d2e",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: "16px",
      padding: "1.5rem",
    },
    infoLabel: {
      fontSize: "0.75rem",
      fontWeight: 600,
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      color: "#475569",
      marginBottom: "0.75rem",
    },
    processSection: {
      background: "#0d1120",
      padding: "5rem 0",
    },
    processGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(5, 1fr)",
      gap: "1rem",
      marginTop: "3rem",
    },
    processCard: {
      background: "#161d2e",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: "16px",
      padding: "1.5rem",
      textAlign: "center",
      transition: "all 0.35s ease",
      cursor: "default",
    },
    processNum: {
      fontFamily: "'Syne', sans-serif",
      fontSize: "2rem",
      fontWeight: 800,
      background:
        "linear-gradient(135deg, rgba(124,58,237,0.4), rgba(6,182,212,0.3))",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
      marginBottom: "0.5rem",
    },
  };

  const onProcessHover = (e, on) => {
    e.currentTarget.style.transform = on ? "translateY(-4px)" : "translateY(0)";
    e.currentTarget.style.borderColor = on
      ? "rgba(124,58,237,0.25)"
      : "rgba(255,255,255,0.07)";
  };

  return (
    <>
      {/* ── Hero ── */}
      <section id="services" style={s.hero}>
        <div className="container">
          <div className="reveal">
            <span
              className="section-label"
              style={{ justifyContent: "center" }}
            >
              What We Offer
            </span>
            <h2 style={{ marginBottom: "1rem" }}>
              Services Built to{" "}
              <span className="gradient-text">Scale With You</span>
            </h2>
            <p
              style={{
                fontSize: "1.05rem",
                maxWidth: "52ch",
                margin: "0 auto 3rem",
                color: "#94a3b8",
              }}
            >
              Three core disciplines. One unified team. Zero compromises on
              quality.
            </p>
          </div>

          {/* ── Service Tabs ── */}
          <div className="reveal reveal-delay-1">
            <div style={s.tabRow}>
              {services.map((svc) => (
                <button
                  key={svc.id}
                  onClick={() => setActive(svc.id)}
                  style={s.tab(active === svc.id)}
                >
                  {svc.icon} {svc.title}
                </button>
              ))}
            </div>

            {/* ── Detail Panel ── */}
            <div style={s.detailGrid} className="detail-grid" key={current.id}>
              {/* Left: features */}
              <div style={s.detailLeft}>
                <div style={s.accent(current.gradient)} />
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    marginBottom: "1rem",
                  }}
                >
                  <span style={{ fontSize: "2rem" }}>{current.icon}</span>
                  <div>
                    <h3 style={{ marginBottom: "0.1rem" }}>{current.title}</h3>
                    <span className="badge">{current.tagline}</span>
                  </div>
                </div>
                <p style={{ fontSize: "0.95rem" }}>{current.desc}</p>

                <div style={s.featureList}>
                  {current.features.map((f) => (
                    <div key={f} style={s.featureItem}>
                      <span style={s.check}>✓</span>
                      {f}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: meta boxes */}
              <div style={s.detailRight}>
                <div style={s.infoBox}>
                  <div style={s.infoLabel}>Tech Stack</div>
                  <div
                    style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}
                  >
                    {current.stack.map((t) => (
                      <span key={t} className="badge">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={s.infoBox}>
                  <div style={s.infoLabel}>Deliverables</div>
                  {current.deliverables.map((d, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        marginBottom: "0.5rem",
                      }}
                    >
                      <span style={{ color: "#8b5cf6", fontSize: "0.8rem" }}>
                        →
                      </span>
                      <span style={{ fontSize: "0.9rem", color: "#cbd5e1" }}>
                        {d}
                      </span>
                    </div>
                  ))}
                </div>

                <div style={s.infoBox}>
                  <div style={s.infoLabel}>Typical Timeline</div>
                  <div
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontSize: "1.4rem",
                      fontWeight: 700,
                      background: `linear-gradient(${current.gradient})`,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {current.timeline}
                  </div>
                </div>

                <button
                  className="btn-primary"
                  style={{ width: "100%", justifyContent: "center" }}
                  onClick={() =>
                    document
                      .querySelector("#contact")
                      .scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Start This Project →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Process ── */}
      <section style={s.processSection}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center" }}>
            <span
              className="section-label"
              style={{ justifyContent: "center" }}
            >
              How We Work
            </span>
            <h2>
              Our <span className="gradient-text">Proven Process</span>
            </h2>
            <p
              style={{
                marginTop: "0.75rem",
                maxWidth: "50ch",
                margin: "0.75rem auto 0",
              }}
            >
              A repeatable framework refined across 50+ projects. Predictable,
              transparent, and effective.
            </p>
          </div>

          <div style={s.processGrid} className="process-grid">
            {process.map((p, i) => (
              <div
                key={i}
                className={`reveal reveal-delay-${i + 1}`}
                style={s.processCard}
                onMouseEnter={(e) => onProcessHover(e, true)}
                onMouseLeave={(e) => onProcessHover(e, false)}
              >
                <div style={s.processNum}>{p.step}</div>
                <h3 style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>
                  {p.title}
                </h3>
                <p style={{ fontSize: "0.85rem" }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .detail-grid { animation: fade-in-up 0.4s ease both; }
        @media (max-width: 900px) {
          .detail-grid { grid-template-columns: 1fr !important; }
          .process-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .process-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </>
  );
}
