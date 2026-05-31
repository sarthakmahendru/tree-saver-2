require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const { body, validationResult } = require("express-validator");
const xss = require("xss");
const { v4: uuidv4 } = require("uuid");
const fs = require("fs");
const path = require("path");
const multer = require("multer");

// ── Multer: save photos to server/uploads/ ────────────────────────────────────
const UPLOAD_DIR = path.join(__dirname, "uploads");
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${uuidv4()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (req, file, cb) => {
    const allowed = /^image\/(jpeg|png|webp|gif)$/;
    allowed.test(file.mimetype)
      ? cb(null, true)
      : cb(new Error("Only image files are allowed."));
  },
});

const app = express();
const PORT = process.env.PORT || 5000;
const DATA_FILE = path.join(__dirname, "team of tree saver.txt");

// ─── Security Middleware ───────────────────────────────────────────────────────
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https:"],
      scriptSrc: ["'self'"],
      connectSrc: ["'self'"],
    },
  },
  crossOriginEmbedderPolicy: false,
}));

app.use(cors({
  origin: process.env.CLIENT_ORIGIN || "http://localhost:3000",
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"],
  credentials: false,
}));

app.use(express.json({ limit: "10kb" })); // Prevent large payload attacks

// ─── Rate Limiting ─────────────────────────────────────────────────────────────
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: { error: "Too many requests. Please try again later." },
  standardHeaders: true,
  legacyHeaders: false,
});

const formLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 20, // Increased from 5 to 20 during development/testing
  message: { error: "Form submission limit reached. Please try again in an hour." },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(globalLimiter);

// ─── Utility: Sanitise input ───────────────────────────────────────────────────
function sanitise(str) {
  return xss(String(str || "").trim());
}

// ─── Utility: Read / Write text file ──────────────────────────────────────────
function ensureDataFile() {
  if (!fs.existsSync(DATA_FILE)) {
    const header = [
      "=========================================",
      "      TEAM OF TREE SAVER — CONTACTS      ",
      "=========================================",
      "This file stores all form submissions.",
      "Each entry is human-readable and separated",
      "by a clear divider for easy review.",
      "=========================================",
      "",
    ].join("\n");
    fs.writeFileSync(DATA_FILE, header, "utf8");
  }
}

function appendEntry(data) {
  ensureDataFile();
  const id = uuidv4();
  const timestamp = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    year: "numeric", month: "long", day: "numeric",
    hour: "2-digit", minute: "2-digit", second: "2-digit",
  });

  const block = [
    "",
    "-----------------------------------------",
    `  Submission ID : ${id}`,
    `  Date & Time   : ${timestamp} IST`,
    `-----------------------------------------`,
    `  Full Name     : ${data.name}`,
    `  Email Address : ${data.email}`,
    `  Phone Number  : ${data.phone || "Not provided"}`,
    `  Subject       : ${data.subject}`,
    `  Message       :`,
    ...data.message.split("\n").map(line => `      ${line}`),
    "-----------------------------------------",
    "",
  ].join("\n");

  fs.appendFileSync(DATA_FILE, block, "utf8");
  return id;
}

function readAllEntries() {
  ensureDataFile();
  return fs.readFileSync(DATA_FILE, "utf8");
}

// ─── Routes ────────────────────────────────────────────────────────────────────

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Save Tree server is running." });
});

// ── Join form (name + phone + optional photo) ──────────────────────────────────
function appendJoinEntry(data) {
  ensureDataFile();
  const id = uuidv4();
  const timestamp = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    year: "numeric", month: "long", day: "numeric",
    hour: "2-digit", minute: "2-digit", second: "2-digit",
  });

  const block = [
    "",
    "-----------------------------------------",
    `  Submission ID : ${id}`,
    `  Date & Time   : ${timestamp} IST`,
    `-----------------------------------------`,
    `  Full Name     : ${data.name}`,
    `  Phone Number  : ${data.phone}`,
    `  Photo         : ${data.photoFile || "Not provided"}`,
    "-----------------------------------------",
    "",
  ].join("\n");

  fs.appendFileSync(DATA_FILE, block, "utf8");
  return id;
}

app.post("/api/join", formLimiter, upload.single("photo"), (req, res) => {
  const name  = sanitise(req.body?.name  || "");
  const phone = sanitise(req.body?.phone || "");

  // Validation Checks
  if (!name) {
    if (req.file) fs.unlink(req.file.path, () => {});
    return res.status(400).json({ error: "Name is required." });
  }
  if (name.length > 100) {
    if (req.file) fs.unlink(req.file.path, () => {});
    return res.status(400).json({ error: "Name too long." });
  }
  if (!phone) {
    if (req.file) fs.unlink(req.file.path, () => {});
    return res.status(400).json({ error: "Phone number is required." });
  }
  
  // Relaxed regex to easily support whitespace or "+91" extensions from client
  if (!/^[0-9+\-()\s]{7,20}$/.test(phone)) {
    if (req.file) fs.unlink(req.file.path, () => {});
    return res.status(400).json({ error: "Invalid phone number format." });
  }

  try {
    const id = appendJoinEntry({
      name,
      phone,
      photoFile: req.file ? `uploads/${req.file.filename}` : null,
    });
    return res.status(201).json({ success: true, id });
  } catch (err) {
    console.error("Join entry error:", err);
    return res.status(500).json({ error: "Server error. Please try again." });
  }
});

// Submit contact form
app.post(
  "/api/contact",
  formLimiter,
  [
    body("name")
      .trim()
      .notEmpty().withMessage("Name is required.")
      .isLength({ max: 100 }).withMessage("Name too long."),
    body("email")
      .trim()
      .isEmail().withMessage("Valid email is required.")
      .normalizeEmail(),
    body("phone")
      .optional({ checkFalsy: true })
      .trim()
      .matches(/^[0-9+\-()\s]{7,20}$/).withMessage("Invalid phone number."),
    body("subject")
      .trim()
      .notEmpty().withMessage("Subject is required.")
      .isLength({ max: 200 }).withMessage("Subject too long."),
    body("message")
      .trim()
      .notEmpty().withMessage("Message is required.")
      .isLength({ max: 2000 }).withMessage("Message too long (max 2000 chars)."),
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg });
    }

    const { name, email, phone, subject, message } = req.body;

    const cleanData = {
      name: sanitise(name),
      email: sanitise(email),
      phone: sanitise(phone),
      subject: sanitise(subject),
      message: sanitise(message),
    };

    try {
      const id = appendEntry(cleanData);
      return res.status(201).json({
        success: true,
        message: "Thank you! Your message has been recorded.",
        id,
      });
    } catch (err) {
      console.error("File write error:", err);
      return res.status(500).json({ error: "Server error. Please try again." });
    }
  }
);

// Get all entries
app.get("/api/entries", (req, res) => {
  const secret = req.headers["x-admin-secret"];
  if (!secret || secret !== (process.env.ADMIN_SECRET || "savetree-admin-2024")) {
    return res.status(403).json({ error: "Forbidden." });
  }
  try {
    const content = readAllEntries();
    res.type("text/plain").send(content);
  } catch (err) {
    res.status(500).json({ error: "Could not read entries." });
  }
});

// 404 fallback
app.use((req, res) => {
  res.status(404).json({ error: "Route not found." });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error." });
});

// ─── Start ─────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  ensureDataFile();
  console.log(`\n🌳 Save Tree server running on http://localhost:${PORT}`);
  console.log(`📄 Data file: ${DATA_FILE}\n`);
});