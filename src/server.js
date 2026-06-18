const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(
  cors({
    origin: "*", // Lock this to your Vercel URL in production e.g. "https://amin-tech.vercel.app"
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
  })
);
app.use(express.json());

// ─── Health Check ─────────────────────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    status: "online",
    company: "Amin Tech",
    message: "API is running successfully.",
  });
});

// ─── Contact Form Endpoint ────────────────────────────────────────────────────
app.post("/api/contact", (req, res) => {
  const { name, email, subject, message } = req.body;

  // Basic validation
  if (!name || !email || !subject || !message) {
    return res.status(400).json({
      success: false,
      message: "All fields are required.",
    });
  }

  // Email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid email address.",
    });
  }

  // Log the submission (replace with DB write / email service in production)
  console.log("═══════════════════════════════════════");
  console.log("📬  NEW CONTACT FORM SUBMISSION");
  console.log("═══════════════════════════════════════");
  console.log(`  Name    : ${name}`);
  console.log(`  Email   : ${email}`);
  console.log(`  Subject : ${subject}`);
  console.log(`  Message : ${message}`);
  console.log(`  Time    : ${new Date().toISOString()}`);
  console.log("═══════════════════════════════════════");

  return res.status(200).json({
    success: true,
    message:
      "Thank you! Your message has been received. We'll be in touch shortly.",
  });
});

// ─── 404 Fallback ─────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found." });
});

// ─── Start Server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀  Amin Tech API running on port ${PORT}\n`);
});
