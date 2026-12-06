import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Absolute URL is needed for link-preview images (og:image).
// Set VITE_SITE_URL yourself, or let it fall back to what Vercel / Render provide.
const siteUrl = () =>
  (
    process.env.VITE_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    process.env.RENDER_EXTERNAL_URL ||
    ""
  ).replace(/\/$/, "");

const injectSiteUrl = () => ({
  name: "inject-site-url",
  transformIndexHtml: (html) => html.replaceAll("__SITE_URL__", siteUrl()),
});

export default defineConfig({
  plugins: [react(), injectSiteUrl()],
  server: {
    port: 5173,
    // In split dev mode (frontend on 5173, backend on 5000) relative /api calls
    // are forwarded to the backend, so the app can always just call "/api/...".
    proxy: {
      "/api": { target: "http://localhost:5000", changeOrigin: true },
    },
  },
});
