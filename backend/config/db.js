import mongoose from "mongoose";

// The connection (and the in-flight attempt) is cached on `globalThis`.
// - On Render (long-lived process) it connects once at boot.
// - On Vercel (serverless) warm invocations reuse it, so each request
//   doesn't open a brand-new connection to Atlas.
const cache = (globalThis.__portfolioMongo ||= { promise: null });

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is missing. Set it in your environment / backend/.env");

  // 1 = connected, 2 = connecting
  if (mongoose.connection.readyState === 1) return mongoose.connection;

  if (!cache.promise) {
    cache.promise = mongoose
      .connect(uri, { serverSelectionTimeoutMS: 8000, maxPoolSize: 5 })
      .then((m) => {
        console.log(`[MongoDB] Connected: ${m.connection.host}`);
        return m.connection;
      })
      .catch((err) => {
        cache.promise = null; // allow a retry on the next request
        throw err;
      });
  }
  return cache.promise;
};
