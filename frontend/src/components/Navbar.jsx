import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle.jsx";

const links = [
  { id: "top", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const Navbar = ({ name }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    const els = links.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!els.length || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });

  // Lock page scroll + close on Escape while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // If the window is resized to desktop, make sure the drawer is closed
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e) => e.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-30 transition-all duration-500 ${
          scrolled ? "bg-ink/85 backdrop-blur-md border-b border-slate/20" : "bg-transparent"
        }`}
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <nav className="max-w-6xl mx-auto flex items-center justify-between px-5 sm:px-8 h-16">
          <a href="#top" className="flex items-center gap-3 group" aria-label="Back to top">
            <img
              src="/icon-192.png"
              alt=""
              width="36"
              height="36"
              className="w-9 h-9 rounded-full object-cover ring-1 ring-amber/60 group-hover:ring-2 transition-all"
            />
            <span className="font-display text-lg tracking-tight">{name || "Portfolio"}</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8">
            {links.slice(1).map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  aria-current={active === l.id ? "true" : undefined}
                  className={`relative text-sm py-1 transition-colors hover:text-amber after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-full after:bg-amber after:origin-left after:transition-transform after:duration-300 ${
                    active === l.id
                      ? "text-amber after:scale-x-100"
                      : "text-slate after:scale-x-0"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <ThemeToggle />
            </li>
          </ul>

          {/* Mobile: theme + 3-line menu */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              className="burger w-10 h-10 grid place-content-center rounded-full border border-slate/30 hover:border-amber"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <div className={`drawer-backdrop md:hidden ${open ? "open" : ""}`} onClick={() => setOpen(false)} />
      <aside id="mobile-menu" className={`drawer md:hidden ${open ? "open" : ""}`} aria-hidden={!open}>
        <div className="flex items-center justify-between px-6 h-16 border-b border-slate/20">
          <span className="font-display text-lg">Menu</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="w-10 h-10 grid place-items-center rounded-full border border-slate/30 hover:border-amber"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>
        <ul className="px-6 py-6">
          {links.map((l, i) => (
            <li key={l.id} style={{ "--i": i }} className="border-b border-slate/15">
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                className={`flex items-center justify-between py-4 font-display text-2xl ${
                  active === l.id ? "text-amber" : "text-paper"
                }`}
              >
                {l.label}
                {active === l.id && <span className="w-2 h-2 rounded-full bg-amber" />}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
};

export default Navbar;
