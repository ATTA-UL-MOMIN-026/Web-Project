export default function Footer() {
  const s = {
    footer: {
      background: "#080c17",
      borderTop: "1px solid rgba(255,255,255,0.06)",
      padding: "3.5rem 0 1.5rem",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "2fr 1fr 1fr 1fr",
      gap: "2rem",
      marginBottom: "3rem",
    },
    logo: {
      fontFamily: "'Syne', sans-serif",
      fontWeight: 800,
      fontSize: "1.4rem",
      marginBottom: "1rem",
    },
    logoSpan: {
      background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
    },
    desc: {
      color: "#64748b",
      fontSize: "0.9rem",
      lineHeight: 1.7,
      maxWidth: "28ch",
      marginBottom: "1.5rem",
    },
    socials: {
      display: "flex",
      gap: "0.75rem",
    },
    socialBtn: {
      width: "38px",
      height: "38px",
      borderRadius: "8px",
      background: "rgba(255,255,255,0.05)",
      border: "1px solid rgba(255,255,255,0.07)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "0.9rem",
      color: "#94a3b8",
      transition: "all 0.25s ease",
      cursor: "pointer",
    },
    colTitle: {
      fontFamily: "'Syne', sans-serif",
      fontWeight: 600,
      fontSize: "0.85rem",
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      color: "#f8fafc",
      marginBottom: "1.25rem",
    },
    colLink: {
      display: "block",
      color: "#64748b",
      fontSize: "0.9rem",
      marginBottom: "0.6rem",
      transition: "color 0.2s ease",
      cursor: "pointer",
    },
    bottom: {
      borderTop: "1px solid rgba(255,255,255,0.06)",
      paddingTop: "1.5rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: "0.75rem",
    },
    copy: {
      color: "#475569",
      fontSize: "0.85rem",
    },
    dot: {
      width: "6px",
      height: "6px",
      borderRadius: "50%",
      background: "#22c55e",
      display: "inline-block",
      marginRight: "6px",
      animation: "pulse-glow 2s ease-in-out infinite",
    },
    status: {
      color: "#475569",
      fontSize: "0.82rem",
      display: "flex",
      alignItems: "center",
    },
  };

  const handleHover = (e, on) => {
    e.currentTarget.style.color = on ? "#8b5cf6" : "#64748b";
  };
  const handleSocialHover = (e, on) => {
    e.currentTarget.style.background = on
      ? "rgba(124,58,237,0.15)"
      : "rgba(255,255,255,0.05)";
    e.currentTarget.style.borderColor = on
      ? "rgba(124,58,237,0.35)"
      : "rgba(255,255,255,0.07)";
    e.currentTarget.style.color = on ? "#8b5cf6" : "#94a3b8";
  };

  const cols = [
    {
      title: "Services",
      links: [
        "Web Development",
        "Software Development",
        "UI/UX Design",
        "Consulting",
      ],
    },
    {
      title: "Company",
      links: ["About Us", "Portfolio", "Careers", "Blog"],
    },
    {
      title: "Contact",
      links: [
        "hello@amintech.io",
        "+92 300 0000000",
        "Lahore, Pakistan",
        "Mon–Fri 9–6 PKT",
      ],
    },
  ];

  return (
    <footer style={s.footer}>
      <div className="container">
        <div style={s.grid} className="footer-grid">
          {/* Brand col */}
          <div>
            <div style={s.logo}>
              <span style={s.logoSpan}>Amin</span>Tech
            </div>
            <p style={s.desc}>
              Engineering digital products that scale. From concept to
              deployment, we build with precision.
            </p>
            <div style={s.socials}>
              {["𝕏", "in", "gh", "be"].map((icon, i) => (
                <button
                  key={i}
                  style={s.socialBtn}
                  onMouseEnter={(e) => handleSocialHover(e, true)}
                  onMouseLeave={(e) => handleSocialHover(e, false)}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Link cols */}
          {cols.map(({ title, links }) => (
            <div key={title}>
              <div style={s.colTitle}>{title}</div>
              {links.map((link) => (
                <span
                  key={link}
                  style={s.colLink}
                  onMouseEnter={(e) => handleHover(e, true)}
                  onMouseLeave={(e) => handleHover(e, false)}
                >
                  {link}
                </span>
              ))}
            </div>
          ))}
        </div>

        <div style={s.bottom}>
          <p style={s.copy}>
            © {new Date().getFullYear()} AminTech. All rights reserved.
          </p>
          <div style={s.status}>
            <span style={s.dot} />
            All systems operational
          </div>
        </div>
      </div>

      <style>{`
          @media (max-width: 768px) {
            .footer-grid { grid-template-columns: 1fr 1fr !important; }
            .footer-grid > div:first-child { grid-column: 1 / -1; }
          }
          @media (max-width: 480px) {
            .footer-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
    </footer>
  );
}
