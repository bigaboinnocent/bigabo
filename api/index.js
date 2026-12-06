// Vercel serverless entry. Every /api/* request is rewritten here (see vercel.json)
// and handled by the same Express app that Render runs.
import app from "../backend/app.js";

export default app;
