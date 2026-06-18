import { useState } from "react";

// ─── Point this to your deployed Render/Railway URL ──────────────────────────
// During local dev: "http://localhost:5000/api/contact"
// After deploy:     "https://your-app.onrender.com/api/contact"
const API_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5000/api/contact";

const SUBJECTS = [
  "Web Development Project",
  "Software Development Project",
  "UI/UX Design Project",
  "General Inquiry",
  "Partnership Opportunity",
];

const faqs = [
  {
    q: "How long does a typical project take?",
    a: "Web projects typically take 4–12 weeks. Software systems range from 8 to 24 weeks, depending on scope.",
  },
  {
    q: "Do you offer post-launch support?",
    a: "Yes. All projects include 30 days of complimentary support, with optional retainer packages thereafter.",
  },
  {
    q: "What is your minimum project budget?",
    a: "Our projects start at PKR 150K / $500 USD. We tailor scope to match your budget without compromising quality.",
  },
  {
    q: "Do you sign NDAs?",
    a: "Absolutely. We sign NDAs before any detailed brief is shared, protecting your intellectual property from day one.",
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: SUBJECTS[0],
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [serverMsg, setServerMsg] = useState("");
  const [openFaq, setOpenFaq] = useState(null);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setServerMsg("");

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setServerMsg(data.message);
        setForm({ name: "", email: "", subject: SUBJECTS[0], message: "" });
      } else {
        setStatus("error");
        setServerMsg(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setServerMsg("Unable to reach the server. Please check your connection.");
    }
  };

  const s = {
    page: {
      background: "linear-gradient(180deg, #0d1120 0%, #0a0e1a 100%)",
      paddingTop: "7rem",
    },
    hero: {
      textAlign: "center",
      paddingBottom: "4rem",
    },
    mainGrid: {
      display: "grid",
      gridTemplateColumns: "1fr 1.5fr",
      gap: "3rem",
      paddingBottom: "5rem",
      alignItems: "start",
    },
    sidebar: {
      display: "flex",
      flexDirection: "column",
      gap: "1.5rem",
    },
    infoCard: {
      background: "#161d2e",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: "16px",
      padding: "1.5rem",
    },
    contactRow: {
      display: "flex",
      alignItems: "center",
      gap: "1rem",
      marginBottom: "1.25rem",
    },
    contactIcon: {
      width: "44px",
      height: "44px",
      borderRadius: "12px",
      background: "rgba(124,58,237,0.15)",
      border: "1px solid rgba(124,58,237,0.25)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "1.1rem",
      flexShrink: 0,
    },
    formCard: {
      background: "#161d2e",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: "20px",
      padding: "2.5rem",
      position: "relative",
      overflow: "hidden",
    },
    formAccent: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "3px",
      background: "linear-gradient(90deg, #7c3aed, #06b6d4)",
    },
    fieldGroup: {
      marginBottom: "1.25rem",
    },
    label: {
      display: "block",
      fontSize: "0.82rem",
      fontWeight: 600,
      color: "#94a3b8",
      marginBottom: "0.5rem",
      letterSpacing: "0.05em",
    },
    input: {
      width: "100%",
      padding: "0.75rem 1rem",
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: "10px",
      color: "#f8fafc",
      fontSize: "0.95rem",
      fontFamily: "'Inter', sans-serif",
      transition: "all 0.25s ease",
      outline: "none",
      appearance: "none",
    },
    textarea: {
      width: "100%",
      padding: "0.75rem 1rem",
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: "10px",
      color: "#f8fafc",
      fontSize: "0.95rem",
      fontFamily: "'Inter', sans-serif",
      transition: "all 0.25s ease",
      outline: "none",
      resize: "vertical",
      minHeight: "130px",
    },
    select: {
      width: "100%",
      padding: "0.75rem 1rem",
      background: "#1e2a45",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: "10px",
      color: "#f8fafc",
      fontSize: "0.95rem",
      fontFamily: "'Inter', sans-serif",
      outline: "none",
      cursor: "pointer",
    },
    row2: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "1rem",
    },
    successBox: {
      padding: "1.25rem",
      borderRadius: "12px",
      background: "rgba(34,197,94,0.1)",
      border: "1px solid rgba(34,197,94,0.25)",
      color: "#4ade80",
      fontSize: "0.92rem",
      display: "flex",
      alignItems: "flex-start",
      gap: "0.75rem",
      marginBottom: "1.25rem",
    },
    errorBox: {
      padding: "1.25rem",
      borderRadius: "12px",
      background: "rgba(239,68,68,0.1)",
      border: "1px solid rgba(239,68,68,0.25)",
      color: "#f87171",
      fontSize: "0.92rem",
      display: "flex",
      alignItems: "flex-start",
      gap: "0.75rem",
      marginBottom: "1.25rem",
    },
    submitBtn: {
      width: "100%",
      padding: "0.9rem",
      background: status === "loading" ? "#4f46e5" : "#7c3aed",
      color: "#fff",
      fontFamily: "'Syne', sans-serif",
      fontWeight: 700,
      fontSize: "1rem",
      borderRadius: "10px",
      border: "none",
      cursor: status === "loading" ? "not-allowed" : "pointer",
      transition: "all 0.3s ease",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "0.5rem",
      opacity: status === "loading" ? 0.8 : 1,
    },
    faqCard: {
      borderBottom: "1px solid rgba(255,255,255,0.06)",
      paddingBottom: "1rem",
      marginBottom: "1rem",
    },
    faqQ: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      cursor: "pointer",
      gap: "1rem",
    },
  };

  const onInputFocus = (e) => {
    e.target.style.borderColor = "rgba(124,58,237,0.5)";
    e.target.style.background = "rgba(124,58,237,0.04)";
  };
  const onInputBlur = (e) => {
    e.target.style.borderColor = "rgba(255,255,255,0.08)";
    e.target.style.background = "rgba(255,255,255,0.03)";
  };

  const contactItems = [
    { icon: "✉️", label: "Email", value: "hello@amintech.io" },
    { icon: "📞", label: "Phone", value: "+92 300 0000000" },
    { icon: "📍", label: "Office", value: "Lahore, Punjab, Pakistan" },
    { icon: "🕐", label: "Hours", value: "Mon–Fri, 9AM–6PM PKT" },
  ];

  return (
    <div id="contact" style={s.page}>
      <div className="container">
        {/* ── Hero ── */}
        <div style={s.hero} className="reveal">
          <span className="section-label" style={{ justifyContent: "center" }}>
            Get In Touch
          </span>
          <h2>
            Let's Build Something{" "}
            <span className="gradient-text">Remarkable</span>
          </h2>
          <p
            style={{
              fontSize: "1.05rem",
              maxWidth: "52ch",
              margin: "0.75rem auto 0",
              color: "#94a3b8",
            }}
          >
            Tell us about your project. We respond within 24 hours, always.
          </p>
        </div>

        {/* ── Main Grid ── */}
        <div style={s.mainGrid} className="contact-grid">
          {/* Sidebar */}
          <div style={s.sidebar} className="reveal">
            <div style={s.infoCard}>
              <h3 style={{ fontSize: "1.05rem", marginBottom: "1.5rem" }}>
                Contact Info
              </h3>
              {contactItems.map(({ icon, label, value }) => (
                <div key={label} style={s.contactRow}>
                  <div style={s.contactIcon}>{icon}</div>
                  <div>
                    <div
                      style={{
                        fontSize: "0.75rem",
                        color: "#475569",
                        marginBottom: "0.15rem",
                      }}
                    >
                      {label}
                    </div>
                    <div style={{ fontSize: "0.92rem", color: "#cbd5e1" }}>
                      {value}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* FAQ */}
            <div style={s.infoCard}>
              <h3 style={{ fontSize: "1.05rem", marginBottom: "1.25rem" }}>
                Common Questions
              </h3>
              {faqs.map((faq, i) => (
                <div key={i} style={s.faqCard}>
                  <div
                    style={s.faqQ}
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span
                      style={{
                        fontSize: "0.9rem",
                        color: "#cbd5e1",
                        fontWeight: 500,
                      }}
                    >
                      {faq.q}
                    </span>
                    <span
                      style={{
                        color: "#8b5cf6",
                        fontSize: "1rem",
                        flexShrink: 0,
                      }}
                    >
                      {openFaq === i ? "−" : "+"}
                    </span>
                  </div>
                  {openFaq === i && (
                    <p
                      style={{
                        fontSize: "0.86rem",
                        marginTop: "0.75rem",
                        animation: "fade-in-up 0.25s ease",
                      }}
                    >
                      {faq.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div style={s.formCard} className="reveal reveal-delay-2">
            <div style={s.formAccent} />
            <h3 style={{ marginBottom: "1.75rem" }}>Send Us a Message</h3>

            {/* Status messages */}
            {status === "success" && (
              <div style={s.successBox}>
                <span>✅</span>
                <span>{serverMsg}</span>
              </div>
            )}
            {status === "error" && (
              <div style={s.errorBox}>
                <span>⚠️</span>
                <span>{serverMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div style={s.row2} className="form-row2">
                <div style={s.fieldGroup}>
                  <label style={s.label}>Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Ahmed Ali"
                    value={form.name}
                    onChange={handleChange}
                    style={s.input}
                    onFocus={onInputFocus}
                    onBlur={onInputBlur}
                  />
                </div>
                <div style={s.fieldGroup}>
                  <label style={s.label}>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="ahmed@company.com"
                    value={form.email}
                    onChange={handleChange}
                    style={s.input}
                    onFocus={onInputFocus}
                    onBlur={onInputBlur}
                  />
                </div>
              </div>

              <div style={s.fieldGroup}>
                <label style={s.label}>Project Type *</label>
                <select
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  style={s.select}
                >
                  {SUBJECTS.map((sub) => (
                    <option key={sub} value={sub}>
                      {sub}
                    </option>
                  ))}
                </select>
              </div>

              <div style={s.fieldGroup}>
                <label style={s.label}>Tell Us About Your Project *</label>
                <textarea
                  name="message"
                  required
                  placeholder="Describe your project, timeline, budget range, and any key requirements..."
                  value={form.message}
                  onChange={handleChange}
                  style={s.textarea}
                  onFocus={onInputFocus}
                  onBlur={onInputBlur}
                />
              </div>

              <button
                type="submit"
                style={s.submitBtn}
                disabled={status === "loading"}
                onMouseEnter={(e) => {
                  if (status !== "loading") {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow =
                      "0 8px 32px rgba(124,58,237,0.45)";
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {status === "loading" ? (
                  <>
                    <span
                      style={{
                        animation: "spin-slow 1s linear infinite",
                        display: "inline-block",
                      }}
                    >
                      ⟳
                    </span>
                    Sending…
                  </>
                ) : (
                  "Send Message →"
                )}
              </button>

              <p
                style={{
                  fontSize: "0.8rem",
                  color: "#475569",
                  textAlign: "center",
                  marginTop: "1rem",
                }}
              >
                We'll reply within 24 hours. No spam, ever.
              </p>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 520px) {
          .form-row2 { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
