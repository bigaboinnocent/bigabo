import { useCallback, useEffect, useState } from "react";
import api from "../api/axios.js";
import useReveal from "../hooks/useReveal.js";
import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import Projects from "../components/Projects.jsx";
import Experience from "../components/Experience.jsx";
import Education from "../components/Education.jsx";
import ContactForm from "../components/ContactForm.jsx";
import Footer from "../components/Footer.jsx";
import SmokeCanvas from "../components/SmokeCanvas.jsx";

const setMeta = (selector, attr, value) => {
  const el = document.querySelector(selector);
  if (el && value) el.setAttribute(attr, value);
};

const Loader = ({ slow }) => (
  <div className="relative min-h-screen grid place-items-center px-6 text-center overflow-hidden">
    <div className="absolute inset-0 pointer-events-none">
      <SmokeCanvas />
    </div>
    <div className="relative flex flex-col items-center gap-6">
      <img src="/icon-192.png" alt="" width="72" height="72" className="w-[72px] h-[72px] rounded-full ring-1 ring-amber/60" />
      <div className="loader-bar" role="progressbar" aria-label="Loading" />
      <p className={`max-w-xs text-sm text-slate transition-opacity duration-700 ${slow ? "opacity-100" : "opacity-0"}`}>
        Waking the server up. Free hosting sleeps when idle, so the first visit can take up to a minute.
      </p>
    </div>
  </div>
);

const Home = () => {
  const [about, setAbout] = useState(null);
  const [projects, setProjects] = useState(null);
  const [experience, setExperience] = useState(null);
  const [education, setEducation] = useState(null);
  const [loadError, setLoadError] = useState(false);
  const [slow, setSlow] = useState(false);

  const load = useCallback(async () => {
    setLoadError(false);
    try {
      const [aboutRes, projectsRes, experienceRes, educationRes] = await Promise.all([
        api.get("/about"),
        api.get("/projects"),
        api.get("/experience"),
        api.get("/education"),
      ]);
      setAbout(aboutRes.data);
      setProjects(projectsRes.data);
      setExperience(experienceRes.data);
      setEducation(educationRes.data);
    } catch (err) {
      setLoadError(true);
    }
  }, []);

  useEffect(() => {
    load();
    const t = setTimeout(() => setSlow(true), 3500);
    return () => clearTimeout(t);
  }, [load]);

  // Title + description follow the content stored in the database
  useEffect(() => {
    if (!about) return;
    const title = [about.name, about.role].filter(Boolean).join(" — ");
    if (title) document.title = title;
    const desc = (about.bio || "").replace(/\s+/g, " ").trim().slice(0, 155);
    setMeta('meta[name="description"]', "content", desc);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", desc);
  }, [about]);

  const rootRef = useReveal([about, projects, experience, education]);

  if (loadError) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 text-center">
        <div className="max-w-md">
          <h1 className="font-display text-3xl mb-3">The site couldn't load its content</h1>
          <p className="text-slate mb-6">
            The server or database isn't reachable. If this is your site, check that the environment variables
            (MONGODB_URI, JWT_SECRET) are set and that MongoDB Atlas allows connections from your host.
          </p>
          <button
            onClick={() => {
              setSlow(false);
              load();
            }}
            className="px-6 py-3 bg-amber text-ink text-sm font-semibold rounded-full"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  if (!about) return <Loader slow={slow} />;

  return (
    <div ref={rootRef} className="min-h-screen">
      <Navbar name={about.name} />
      <main>
        <Hero about={about} />
        <Projects projects={projects} />
        <Experience items={experience} />
        <Education items={education} />
        <ContactForm email={about.email} />
      </main>
      <Footer about={about} />
    </div>
  );
};

export default Home;
