import SectionTitle from "./SectionTitle.jsx";

const Projects = ({ projects }) => {
  if (!projects) return null;

  return (
    <section id="projects" className="max-w-6xl mx-auto px-5 sm:px-8 py-24 sm:py-32">
      <SectionTitle title="Projects" note="Things I've built, with the tools I used." />

      {projects.length === 0 ? (
        <p className="text-slate">No projects added yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
          {projects.map((p, i) => (
            <article
              key={p._id}
              style={{ "--d": `${(i % 2) * 0.12}s` }}
              className={`reveal card-line relative flex flex-col justify-between bg-panel border border-slate/20 rounded-sm p-6 sm:p-8 transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-28px_rgb(var(--glow)/0.6)] ${
                p.featured ? "md:col-span-2" : ""
              }`}
            >
              <div>
                {p.featured && (
                  <span className="inline-block mb-3 text-xs text-amber border border-amber/50 rounded-full px-3 py-0.5">
                    Featured
                  </span>
                )}
                {p.imageUrl && (
                  <img
                    src={p.imageUrl}
                    alt=""
                    loading="lazy"
                    className="w-full h-44 object-cover rounded-sm mb-5 opacity-90"
                  />
                )}
                <h3 className="font-display font-semibold text-2xl sm:text-3xl mb-3">{p.title}</h3>
                <p className="text-paper/75 leading-relaxed max-w-prose">{p.description}</p>
              </div>

              <div className="mt-6">
                {p.techStack?.length > 0 && (
                  <ul className="flex flex-wrap gap-2 mb-5">
                    {p.techStack.map((t) => (
                      <li key={t} className="text-xs px-3 py-1 rounded-full bg-ink text-slate border border-slate/20">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
                {(p.liveUrl || p.repoUrl) && (
                  <div className="flex gap-6 text-sm font-semibold">
                    {p.liveUrl && (
                      <a href={p.liveUrl} target="_blank" rel="noreferrer" className="text-amber hover:underline underline-offset-4">
                        Visit site ↗
                      </a>
                    )}
                    {p.repoUrl && (
                      <a href={p.repoUrl} target="_blank" rel="noreferrer" className="text-slate hover:text-amber hover:underline underline-offset-4">
                        Source code ↗
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default Projects;
