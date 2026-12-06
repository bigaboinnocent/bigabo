// The Express app, with NO listen() call.
//  - backend/server.js  imports this and listens   -> Render / Railway / VPS / local
//  - api/index.js       re-exports it as a function -> Vercel
import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

import { connectDB } from "./config/db.js";
import Admin from "./models/Admin.js";

import authRoutes from "./routes/authRoutes.js";
import aboutRoutes from "./routes/aboutRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import experienceRoutes from "./routes/experienceRoutes.js";
import educationRoutes from "./routes/educationRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const REQUIRED_ENV = ["MONGODB_URI", "JWT_SECRET", "ADMIN_EMAIL", "ADMIN_PASSWORD"];

export const missingEnv = () => REQUIRED_ENV.filter((key) => !process.env[key]);

// Creates the single admin account from env the first time it runs.
const ensureAdminExists = async () => {
  const email = process.env.ADMIN_EMAIL.toLowerCase();
  const existing = await Admin.findOne({ email });
  if (existing) return;
  await Admin.create({ email, password: process.env.ADMIN_PASSWORD, name: "Admin" });
  console.log(`[Admin] Created admin account for ${email}`);
};

// Connect + make sure the admin exists. Safe to call many times.
let readyPromise = null;
export const ready = () => {
  if (!readyPromise) {
    readyPromise = (async () => {
      const missing = missingEnv();
      if (missing.length) throw new Error(`Missing required env values: ${missing.join(", ")}`);
      await connectDB();
      await ensureAdminExists();
    })().catch((err) => {
      readyPromise = null; // retry next time instead of caching a failure
      throw err;
    });
  }
  return readyPromise;
};

const app = express();

// Same-origin requests (Render combined server, Vercel) never need CORS.
// CLIENT_ORIGIN only matters if the frontend is hosted on a different domain.
const allowed = (process.env.CLIENT_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, cb) => cb(null, !origin || allowed.includes(origin)),
    credentials: true,
  })
);
app.use(express.json());
if (!process.env.VERCEL) app.use(morgan("dev"));

// Cheap health check that does not touch the database (used by Render).
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

// Every other /api route waits for the DB first.
app.use("/api", async (req, res, next) => {
  try {
    await ready();
    next();
  } catch (err) {
    console.error("[Startup]", err.message);
    res.status(503).json({ message: "Server is not ready. Check environment variables and database access." });
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/about", aboutRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/experience", experienceRoutes);
app.use("/api/education", educationRoutes);
app.use("/api/contact", contactRoutes);

// Combined mode (Render): serve the built React app from this server.
// On Vercel the CDN serves frontend/dist, so this block is simply skipped.
const frontendDist = path.join(__dirname, "..", "frontend", "dist");
const indexHtml = path.join(frontendDist, "index.html");

if (!process.env.VERCEL && fs.existsSync(indexHtml)) {
  app.use(express.static(frontendDist));
  // Any non-API route falls through to index.html so React Router can handle it.
  app.get(/^(?!\/api).*/, (req, res) => res.sendFile(indexHtml));
}

app.use(notFound);
app.use(errorHandler);

export default app;
