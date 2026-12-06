import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import SmokeCanvas from "../../components/SmokeCanvas.jsx";
import ThemeToggle from "../../components/ThemeToggle.jsx";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/admin");
    } catch (err) {
      setError(err?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <SmokeCanvas />
      </div>
      <div className="absolute top-4 right-4 z-10">
        <ThemeToggle />
      </div>
      <div className="relative w-full max-w-sm bg-panel/80 backdrop-blur border border-slate/25 rounded-sm p-8 fade-in">
        <img src="/icon-192.png" alt="" width="56" height="56" className="w-14 h-14 rounded-full ring-1 ring-amber/60 mb-5" />
        <h1 className="font-display font-semibold text-3xl mb-8">Admin login</h1>

        <form onSubmit={onSubmit} className="space-y-5">
          <div>
            <label className="font-mono text-xs uppercase tracking-wide text-slate">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 bg-transparent border border-slate/30 rounded px-4 py-2.5 focus:border-amber outline-none"
            />
          </div>
          <div>
            <label className="font-mono text-xs uppercase tracking-wide text-slate">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 bg-transparent border border-slate/30 rounded px-4 py-2.5 focus:border-amber outline-none"
            />
          </div>

          {error && <p className="text-red-400 text-sm font-mono">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full px-5 py-2.5 bg-amber text-ink font-mono text-xs uppercase tracking-wide rounded hover:bg-amber/90 transition-colors disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="text-slate text-xs mt-6">
          Sign in with the ADMIN_EMAIL and ADMIN_PASSWORD from your environment settings.
        </p>
        <a href="/" className="inline-block mt-4 text-xs text-slate hover:text-amber">← Back to site</a>
      </div>
    </div>
  );
};

export default Login;
