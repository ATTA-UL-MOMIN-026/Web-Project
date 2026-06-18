import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "MedCore — Hospital Management System",
    category: "Software",
    tags: ["React", "Node.js", "PostgreSQL"],
    color: "#0891b2",
    icon: "🏥",
    year: "2024",
    desc: "End-to-end hospital operations platform covering patient records, appointment scheduling, billing, and pharmacy inventory for a 300-bed facility.",
    metrics: ["10K+ patients", "40% faster billing", "99.9% uptime"],
    featured: true,
  },
  {
    id: 2,
    title: "CartFlow — E-Commerce Platform",
    category: "Web",
    tags: ["Next.js", "Stripe", "Redis"],
    color: "#7c3aed",
    icon: "🛒",
    year: "2024",
    desc: "Multi-vendor marketplace with real-time inventory, AI-powered product recommendations, and a sub-2s page load globally via edge CDN.",
    metrics: ["1M+ SKUs", "3× conversion", "$2M GMV"],
    featured: true,
  },
  {
    id: 3,
    title: "EduPath — Learning Management System",
    category: "Software",
    tags: ["Vue", "Django", "WebRTC"],
    color: "#059669",
    icon: "📚",
    year: "2023",
    desc: "Interactive LMS with live video classes, quiz engine, progress analytics, and certificate generation. Currently serving 5 private schools.",
    metrics: ["5K students", "200+ courses", "4.9★ rating"],
    featured: false,
  },
  {
    id: 4,
    title: "FinTrack — Personal Finance App",
    category: "Web",
    tags: ["React", "Firebase", "Plaid API"],
    color: "#d97706",
    icon: "💰",
    year: "2023",
    desc: "Bank-linked budgeting app with automated categorization, goal tracking, and monthly insights reports sent via email digest.",
    metrics: ["8K users", "50+ bank links", "4.7★ App Store"],
    featured: false,
  },
  {
    id: 5,
    title: "Logix — Fleet Management Dashboard",
    category: "Dashboard",
    tags: ["React", "Mapbox", "WebSocket"],
    color: "#7c3aed",
    icon: "🚛",
    year: "2023",
    desc: "Real-time fleet tracking dashboard with live GPS, driver behavior scoring, route optimization, and automated maintenance alerts.",
    metrics: ["200+ vehicles", "18% fuel savings", "Live GPS"],
    featured: false,
  },
  {
    id: 6,
    title: "Dine — Restaurant Booking System",
    category: "Web",
    tags: ["Next.js", "Twilio", "Supabase"],
    color: "#db2777",
    icon: "🍽️",
    year: "2023",
    desc: "Table reservation SaaS for restaurants with SMS confirmations, waitlist management, and POS integration. Powers 30+ venues.",
    metrics: ["30 restaurants", "12K bookings/mo", "Zero no-shows"],
    featured: false,
  },
  {
    id: 7,
    title: "PropVault — Real Estate CRM",
    category: "Software",
    tags: ["React", "Express", "MongoDB"],
    color: "#0891b2",
    icon: "🏠",
    year: "2022",
    desc: "Lead management and property listing CRM built for a mid-sized real estate agency—with automated follow-ups and commission tracking.",
    metrics: ["500+ listings", "3× leads closed", "Automated follow-up"],
    featured: false,
  },
  {
    id: 8,
    title: "PulseUI — Design System",
    category: "Design",
    tags: ["Figma", "Storybook", "React"],
    color: "#9333ea",
    icon: "✦",
    year: "2024",
    desc: "A complete, multi-brand design system with 80+ components, dark/light modes, accessibility audit documentation, and a live Storybook.",
    metrics: ["80+ components", "3 brands", "WCAG 2.1 AA"],
    featured: false,
  },
];

const categories = ["All", "Web", "Software", "Dashboard", "Design"];

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState(null);

  const filtered =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  const s = {
    hero: {
      background: "linear-gradient(180deg, #0d1120 0%, #0a0e1a 100%)",
      padding: "8rem 0 5rem",
    },
    filterRow: {
      display: "flex",
      gap: "0.5rem",
      flexWrap: "wrap",
      marginBottom: "3rem",
    },
    filterBtn: (active) => ({
      padding: "0.5rem 1.25rem",
      borderRadius: "100px",
      fontFamily: "'Syne', sans-serif",
      fontWeight: 600,
      fontSize: "0.85rem",
      cursor: "pointer",
      transition: "all 0.25s ease",
      border: active
        ? "1px solid rgba(124,58,237,0.4)"
        : "1px solid rgba(255,255,255,0.07)",
      background: active ? "rgba(124,58,237,0.2)" : "rgba(255,255,255,0.02)",
      color: active ? "#c4b5fd" : "#64748b",
    }),
    projectGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
      gap: "1.5rem",
    },
    card: (isExpanded) => ({
      background: "#161d2e",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: "20px",
      padding: "2rem",
      cursor: "pointer",
      transition: "all 0.4s cubic-bezier(0.4,0,0.2,1)",
      position: "relative",
      overflow: "hidden",
      gridColumn: isExpanded ? "span 2" : "span 1",
    }),
    cardTop: (color) => ({
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "3px",
      background: `linear-gradient(90deg, ${color}, ${color}80)`,
      borderRadius: "20px 20px 0 0",
    }),
    iconBox: (color) => ({
      width: "52px",
      height: "52px",
      borderRadius: "14px",
      background: `${color}18`,
      border: `1px solid ${color}30`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "1.6rem",
      marginBottom: "1.25rem",
      transition: "all 0.3s ease",
    }),
    metricChip: (color) => ({
      padding: "0.3rem 0.7rem",
      borderRadius: "6px",
      fontSize: "0.75rem",
      fontWeight: 600,
      background: `${color}15`,
      color: color,
      border: `1px solid ${color}25`,
    }),
    expandedContent: {
      marginTop: "1.5rem",
      paddingTop: "1.5rem",
      borderTop: "1px solid rgba(255,255,255,0.06)",
      animation: "fade-in-up 0.3s ease both",
    },
  };

  const onHover = (e, on) => {
    if (
      !e.currentTarget.dataset.expanded ||
      e.currentTarget.dataset.expanded === "false"
    ) {
      e.currentTarget.style.transform = on
        ? "translateY(-4px)"
        : "translateY(0)";
    }
    e.currentTarget.style.boxShadow = on
      ? "0 16px 48px rgba(0,0,0,0.35)"
      : "none";
  };

  return (
    <>
      {/* ── Hero ── */}
      <section id="portfolio" style={s.hero}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center" }}>
            <span
              className="section-label"
              style={{ justifyContent: "center" }}
            >
              Our Work
            </span>
            <h2 style={{ marginBottom: "1rem" }}>
              Projects That <span className="gradient-text">Define Us</span>
            </h2>
            <p
              style={{
                fontSize: "1.05rem",
                maxWidth: "52ch",
                margin: "0 auto 3rem",
                color: "#94a3b8",
              }}
            >
              50+ delivered. Zero missed deadlines. Click any card to see the
              story behind the work.
            </p>
          </div>

          {/* Filter */}
          <div className="reveal reveal-delay-1" style={s.filterRow}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                style={s.filterBtn(filter === cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div style={s.projectGrid} className="project-grid">
            {filtered.map((project, i) => {
              const isExpanded = expanded === project.id;
              return (
                <div
                  key={project.id}
                  data-expanded={isExpanded}
                  className={`reveal reveal-delay-${(i % 3) + 1}`}
                  style={s.card(isExpanded)}
                  onClick={() => setExpanded(isExpanded ? null : project.id)}
                  onMouseEnter={(e) => onHover(e, true)}
                  onMouseLeave={(e) => onHover(e, false)}
                >
                  <div style={s.cardTop(project.color)} />

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                    }}
                  >
                    <div style={s.iconBox(project.color)}>{project.icon}</div>
                    <div style={{ textAlign: "right" }}>
                      <span
                        className="badge"
                        style={{ marginBottom: "0.4rem", display: "block" }}
                      >
                        {project.category}
                      </span>
                      <span style={{ fontSize: "0.78rem", color: "#475569" }}>
                        {project.year}
                      </span>
                    </div>
                  </div>

                  <h3
                    style={{
                      fontSize: "1.05rem",
                      marginBottom: "0.5rem",
                      lineHeight: 1.3,
                    }}
                  >
                    {project.title}
                  </h3>
                  <p style={{ fontSize: "0.88rem", marginBottom: "1rem" }}>
                    {project.desc}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      gap: "0.5rem",
                      flexWrap: "wrap",
                      marginBottom: "1rem",
                    }}
                  >
                    {project.metrics.map((m) => (
                      <span key={m} style={s.metricChip(project.color)}>
                        {m}
                      </span>
                    ))}
                  </div>

                  <div
                    style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}
                  >
                    {project.tags.map((t) => (
                      <span key={t} className="badge">
                        {t}
                      </span>
                    ))}
                  </div>

                  {isExpanded && (
                    <div style={s.expandedContent}>
                      <p style={{ fontSize: "0.92rem", color: "#94a3b8" }}>
                        <strong style={{ color: "#f8fafc" }}>
                          Key outcome:{" "}
                        </strong>
                        This project demonstrates our capability to own the full
                        product lifecycle—from technical architecture through to
                        post-launch optimization. Every metric above was
                        measured 90 days post-launch against the baseline.
                      </p>
                      <div
                        style={{
                          display: "flex",
                          gap: "1rem",
                          marginTop: "1.25rem",
                          flexWrap: "wrap",
                        }}
                      >
                        <button
                          className="btn-primary"
                          style={{
                            fontSize: "0.85rem",
                            padding: "0.6rem 1.25rem",
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            document
                              .querySelector("#contact")
                              .scrollIntoView({ behavior: "smooth" });
                          }}
                        >
                          Build Something Similar →
                        </button>
                        <button
                          className="btn-ghost"
                          style={{
                            fontSize: "0.85rem",
                            padding: "0.6rem 1.25rem",
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            setExpanded(null);
                          }}
                        >
                          Close ✕
                        </button>
                      </div>
                    </div>
                  )}

                  <div
                    style={{
                      position: "absolute",
                      bottom: "1.25rem",
                      right: "1.5rem",
                      fontSize: "0.75rem",
                      color: "#334155",
                      transition: "color 0.2s ease",
                    }}
                  >
                    {isExpanded ? "▲ collapse" : "▼ details"}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .project-grid { grid-template-columns: 1fr !important; }
          .project-grid > div[data-expanded="true"] { grid-column: span 1 !important; }
        }
      `}</style>
    </>
  );
}
