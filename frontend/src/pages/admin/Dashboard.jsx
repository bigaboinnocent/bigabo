import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import ThemeToggle from "../../components/ThemeToggle.jsx";

const tabs = [
  { to: "/admin/about", label: "About" },
  { to: "/admin/projects", label: "Projects" },
  { to: "/admin/experience", label: "Experience" },
  { to: "/admin/education", label: "Education" },
  { to: "/admin/messages", label: "Messages" },
];

const tabClass = ({ isActive }) =>
  `block text-sm px-4 py-2.5 rounded transition-colors ${
    isActive ? "bg-amber text-ink font-semibold" : "text-slate hover:text-amber"
  }`;

const Dashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  // Close the mobile menu after navigating, and on Escape
  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const onLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 bg-ink/90 backdrop-blur border-b border-slate/20 px-5 sm:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/icon-192.png" alt="" width="32" height="32" className="w-8 h-8 rounded-full ring-1 ring-amber/60" />
          <h1 className="font-display text-xl">Dashboard</h1>
        </div>
        <div className="flex items-center gap-3">
          <a href="/" target="_blank" rel="noreferrer" className="hidden sm:inline text-sm text-slate hover:text-amber">
            View site ↗
          </a>
          <ThemeToggle />
          <button
            onClick={onLogout}
            className="hidden md:block text-sm border border-slate/30 rounded-full px-4 py-2 hover:border-amber hover:text-amber transition-colors"
          >
            Log out
          </button>
          <button
            type="button"
            className="burger md:hidden w-10 h-10 grid place-content-center rounded-full border border-slate/30 hover:border-amber"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="admin-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div className={`drawer-backdrop md:hidden ${open ? "open" : ""}`} onClick={() => setOpen(false)} />
      <aside id="admin-menu" className={`drawer md:hidden ${open ? "open" : ""}`} aria-hidden={!open}>
        <div className="px-6 h-16 flex items-center border-b border-slate/20 font-display text-lg">Sections</div>
        <ul className="p-4 space-y-1">
          {tabs.map((t, i) => (
            <li key={t.to} style={{ "--i": i }}>
              <NavLink to={t.to} className={tabClass} tabIndex={open ? 0 : -1}>
                {t.label}
              </NavLink>
            </li>
          ))}
          <li style={{ "--i": tabs.length }} className="pt-4 mt-4 border-t border-slate/20">
            <a href="/" target="_blank" rel="noreferrer" className="block text-sm px-4 py-2.5 text-slate hover:text-amber">
              View site ↗
            </a>
            <button onClick={onLogout} className="block w-full text-left text-sm px-4 py-2.5 text-red-500">
              Log out
            </button>
          </li>
        </ul>
      </aside>

      <div className="flex">
        <nav className="hidden md:block w-52 shrink-0 border-r border-slate/20 px-4 py-8">
          <ul className="space-y-1 sticky top-24">
            {tabs.map((t) => (
              <li key={t.to}>
                <NavLink to={t.to} className={tabClass}>
                  {t.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <main className="flex-1 min-w-0 px-5 sm:px-8 py-8 max-w-3xl">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
