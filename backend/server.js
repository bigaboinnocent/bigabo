// Long-running entry point (Render, Railway, Fly, VPS, local dev).
// Vercel does not use this file - it uses ../api/index.js.
import app, { ready, missingEnv } from "./app.js";

const missing = missingEnv();
if (missing.length) {
  console.error(`\n[FATAL] Missing required env values: ${missing.join(", ")}`);
  console.error("Copy backend/.env.example to backend/.env (or set them in your host's dashboard).\n");
  process.exit(1);
}

const port = process.env.PORT || 5000;

try {
  await ready();
  app.listen(port, () => console.log(`[Server] Running on http://localhost:${port}`));
} catch (err) {
  console.error("[FATAL] Could not start:", err.message);
  process.exit(1);
}
