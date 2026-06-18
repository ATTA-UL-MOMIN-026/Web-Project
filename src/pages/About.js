const team = [
  { name: "Amin Raza", role: "Founder & CEO", emoji: "👨‍💼", exp: "8 yrs" },
  {
    name: "Sara Malik",
    role: "Lead Frontend Engineer",
    emoji: "👩‍💻",
    exp: "6 yrs",
  },
  { name: "Omar Farooq", role: "Backend Architect", emoji: "👨‍🔧", exp: "7 yrs" },
  { name: "Aisha Khan", role: "Head of UI/UX", emoji: "🎨", exp: "5 yrs" },
  { name: "Bilal Ahmed", role: "DevOps Engineer", emoji: "⚙️", exp: "4 yrs" },
  { name: "Zara Hussain", role: "Project Manager", emoji: "📋", exp: "6 yrs" },
];

const values = [
  {
    icon: "💡",
    title: "Innovation",
    desc: "We challenge assumptions and seek elegant solutions to complex problems.",
  },
  {
    icon: "🤝",
    title: "Partnership",
    desc: "Your success is our success. We're invested beyond the invoice.",
  },
  {
    icon: "🔍",
    title: "Transparency",
    desc: "No hidden costs, no vague timelines. Honest communication, always.",
  },
  {
    icon: "🏆",
    title: "Excellence",
    desc: "We hold ourselves to a standard we're proud to put our name on.",
  },
  {
    icon: "🌱",
    title: "Growth",
    desc: "Continuous learning is in our DNA—we share knowledge freely.",
  },
  {
    icon: "♻️",
    title: "Sustainability",
    desc: "We build for longevity, not just the next sprint.",
  },
];

const timeline = [
  {
    year: "2021",
    title: "Founded",
    desc: "AminTech launched with a 3-person team and a bold vision.",
  },
  {
    year: "2022",
    title: "First 10 Clients",
    desc: "Delivered web & software solutions across 4 industries.",
  },
  {
    year: "2023",
    title: "Team Doubled",
    desc: "Grew to 12 specialists; opened a dedicated design studio.",
  },
  {
    year: "2024",
    title: "50+ Projects",
    desc: "Crossed 50 successful deliveries with zero missed deadlines.",
  },
  {
    year: "2025",
    title: "Regional Reach",
    desc: "Serving clients across Pakistan, UAE, and the UK.",
  },
];

export default function About() {
  const s = {
    heroSection: {
      background: "linear-gradient(180deg, #0d1120 0%, #0a0e1a 100%)",
      padding: "8rem 0 5rem",
    },
    heroBadge: {
      display: "inline-block",
      padding: "0.4rem 1rem",
      background: "rgba(124,58,237,0.1)",
      border: "1px solid rgba(124,58,237,0.25)",
      borderRadius: "100px",
      fontSize: "0.8rem",
      fontWeight: 600,
      color: "#8b5cf6",
      marginBottom: "1.25rem",
    },
    twoCol: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "3rem",
      alignItems: "center",
    },
    visualBox: {
      borderRadius: "20px",
      background: "linear-gradient(135deg, #161d2e 0%, #1e2a45 100%)",
      border: "1px solid rgba(255,255,255,0.07)",
      padding: "2.5rem",
      position: "relative",
      overflow: "hidden",
    },
    techStack: {
      display: "flex",
      flexWrap: "wrap",
      gap: "0.6rem",
    },
    techChip: {
      padding: "0.4rem 0.9rem",
      borderRadius: "8px",
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(255,255,255,0.08)",
      fontSize: "0.82rem",
      color: "#cbd5e1",
      transition: "all 0.25s ease",
      cursor: "default",
    },
    timelineItem: {
      display: "flex",
      gap: "1.5rem",
      paddingBottom: "2rem",
      position: "relative",
    },
    timelineYear: {
      fontFamily: "'Syne', sans-serif",
      fontWeight: 700,
      fontSize: "0.85rem",
      color: "#8b5cf6",
      minWidth: "40px",
      paddingTop: "0.15rem",
    },
    timelineDot: {
      width: "10px",
      height: "10px",
      borderRadius: "50%",
      background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
      flexShrink: 0,
      marginTop: "5px",
      boxShadow: "0 0 0 3px rgba(124,58,237,0.15)",
    },
    timelineLine: {
      position: "absolute",
      left: "calc(40px + 1.5rem + 4px)",
      top: "18px",
      bottom: 0,
      width: "1px",
      background: "rgba(255,255,255,0.06)",
    },
    teamCard: {
      background: "#161d2e",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: "16px",
      padding: "1.5rem",
      textAlign: "center",
      transition: "all 0.35s ease",
      cursor: "default",
    },
    avatar: {
      width: "64px",
      height: "64px",
      borderRadius: "50%",
      background:
        "linear-gradient(135deg, rgba(124,58,237,0.3), rgba(6,182,212,0.2))",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "1.8rem",
      margin: "0 auto 1rem",
      border: "2px solid rgba(124,58,237,0.25)",
    },
    valueCard: {
      display: "flex",
      gap: "1rem",
      padding: "1.25rem",
      borderRadius: "12px",
      background: "rgba(255,255,255,0.02)",
      border: "1px solid rgba(255,255,255,0.05)",
      transition: "all 0.3s ease",
      cursor: "default",
    },
  };

  const techStacks = [
    "React",
    "Next.js",
    "Vue",
    "Node.js",
    "Express",
    "Python",
    "Django",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "Docker",
    "AWS",
    "Figma",
    "TypeScript",
    "GraphQL",
  ];

  const onCardHover = (e, on) => {
    e.currentTarget.style.transform = on ? "translateY(-4px)" : "translateY(0)";
    e.currentTarget.style.boxShadow = on
      ? "0 12px 32px rgba(0,0,0,0.3), 0 0 0 1px rgba(124,58,237,0.15)"
      : "none";
  };

  const onValueHover = (e, on) => {
    e.currentTarget.style.background = on
      ? "rgba(124,58,237,0.06)"
      : "rgba(255,255,255,0.02)";
    e.currentTarget.style.borderColor = on
      ? "rgba(124,58,237,0.2)"
      : "rgba(255,255,255,0.05)";
  };

  const onChipHover = (e, on) => {
    e.currentTarget.style.background = on
      ? "rgba(124,58,237,0.12)"
      : "rgba(255,255,255,0.04)";
    e.currentTarget.style.color = on ? "#a78bfa" : "#cbd5e1";
  };

  return (
    <>
      {/* ── Hero ── */}
      <section id="about" style={s.heroSection}>
        <div className="container">
          <div style={s.twoCol} className="two-col">
            <div className="reveal">
              <span style={s.heroBadge}>About AminTech</span>
              <h2 style={{ marginBottom: "1.25rem" }}>
                Software Crafted by People
                <br />
                Who <span className="gradient-text">Care Deeply</span>
              </h2>
              <p style={{ fontSize: "1rem", marginBottom: "1rem" }}>
                Founded in 2021, AminTech was born from a simple belief: great
                software should feel inevitable. Every UI, every API endpoint,
                every database schema is a deliberate decision made by engineers
                who care about outcomes, not just outputs.
              </p>
              <p style={{ fontSize: "1rem" }}>
                We're a team of 12 specialists based in Lahore—designers,
                engineers, and strategists united by a relentless pursuit of
                quality. We've delivered 50+ projects across e-commerce,
                healthcare, education, and fintech.
              </p>
            </div>

            <div className="reveal reveal-delay-2" style={s.visualBox}>
              <div
                style={{
                  position: "absolute",
                  top: "-60px",
                  right: "-60px",
                  width: "200px",
                  height: "200px",
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle, rgba(124,58,237,0.15), transparent)",
                  filter: "blur(40px)",
                }}
              />
              <h3 style={{ marginBottom: "0.5rem", fontSize: "1rem" }}>
                Our Tech Arsenal
              </h3>
              <p style={{ fontSize: "0.85rem", marginBottom: "1.25rem" }}>
                We're tool-agnostic. We pick what fits best.
              </p>
              <div style={s.techStack}>
                {techStacks.map((t) => (
                  <span
                    key={t}
                    style={s.techChip}
                    onMouseEnter={(e) => onChipHover(e, true)}
                    onMouseLeave={(e) => onChipHover(e, false)}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="section" style={{ background: "#0d1120" }}>
        <div className="container">
          <div className="reveal">
            <span className="section-label">Our Journey</span>
            <h2 className="section-title">
              From Startup to <span className="gradient-text">Studio</span>
            </h2>
          </div>

          <div
            className="reveal reveal-delay-1"
            style={{ maxWidth: "560px", marginTop: "2.5rem" }}
          >
            {timeline.map((item, i) => (
              <div key={i} style={s.timelineItem}>
                {i < timeline.length - 1 && <div style={s.timelineLine} />}
                <span style={s.timelineYear}>{item.year}</span>
                <div style={s.timelineDot} />
                <div>
                  <h3 style={{ fontSize: "1rem", marginBottom: "0.3rem" }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: "0.88rem" }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Core Values ── */}
      <section className="section">
        <div className="container">
          <div className="reveal">
            <span className="section-label">Core Values</span>
            <h2 className="section-title">
              Principles We <span className="gradient-text">Live By</span>
            </h2>
            <p className="section-sub">
              These aren't poster quotes—they're the standards we hold ourselves
              to in every PR review and client call.
            </p>
          </div>

          <div className="grid-3">
            {values.map((v, i) => (
              <div
                key={i}
                className={`reveal reveal-delay-${(i % 3) + 1}`}
                style={s.valueCard}
                onMouseEnter={(e) => onValueHover(e, true)}
                onMouseLeave={(e) => onValueHover(e, false)}
              >
                <span style={{ fontSize: "1.5rem", flexShrink: 0 }}>
                  {v.icon}
                </span>
                <div>
                  <h3 style={{ fontSize: "1rem", marginBottom: "0.3rem" }}>
                    {v.title}
                  </h3>
                  <p style={{ fontSize: "0.87rem" }}>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="section" style={{ background: "#0d1120" }}>
        <div className="container">
          <div className="reveal">
            <span className="section-label">The Team</span>
            <h2 className="section-title">
              Meet the <span className="gradient-text">Builders</span>
            </h2>
            <p className="section-sub">
              Senior engineers, creative designers, and thoughtful project
              managers—all under one roof.
            </p>
          </div>

          <div className="grid-3">
            {team.map((member, i) => (
              <div
                key={i}
                className={`reveal reveal-delay-${(i % 3) + 1}`}
                style={s.teamCard}
                onMouseEnter={(e) => onCardHover(e, true)}
                onMouseLeave={(e) => onCardHover(e, false)}
              >
                <div style={s.avatar}>{member.emoji}</div>
                <h3 style={{ fontSize: "1rem", marginBottom: "0.25rem" }}>
                  {member.name}
                </h3>
                <p
                  style={{
                    fontSize: "0.85rem",
                    color: "#8b5cf6",
                    marginBottom: "0.5rem",
                  }}
                >
                  {member.role}
                </p>
                <span className="badge">{member.exp} experience</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
          @media (max-width: 768px) {
            .two-col { grid-template-columns: 1fr !important; gap: 2rem !important; }
          }
        `}</style>
    </>
  );
}
