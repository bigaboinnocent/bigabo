import SmokeCanvas from "./SmokeCanvas.jsx";

// Splits the name into words so each one rises out of the smoke in turn.
const Name = ({ text }) => (
  <h1 className="font-display font-extrabold leading-[0.95] tracking-tight text-[clamp(3rem,10vw,7.5rem)]">
    {text.split(" ").map((word, i) => (
      <span key={i} className="rise-mask mr-[0.22em]">
        <span className="rise" style={{ "--d": `${0.25 + i * 0.14}s` }}>
          {word}
        </span>
      </span>
    ))}
  </h1>
);

const Fact = ({ label, value }) => (
  <div>
    <dt className="text-xs text-slate">{label}</dt>
    <dd className="font-display text-xl sm:text-2xl mt-0.5">{value}</dd>
  </div>
);

const Hero = ({ about }) => {
  if (!about) return null;

  const hasAge = about.age !== null && about.age !== undefined && about.age !== "";
  const hasSex = !!about.sex;
  const facts = [
    hasAge && { label: "Age", value: about.age },
    hasSex && { label: "Sex", value: about.sex },
    about.location && { label: "Based in", value: about.location },
  ].filter(Boolean);

  const rawSkills = about.skills || [];
  // Repeat short lists so the ribbon always spans wider than the screen.
  const skills =
    rawSkills.length > 0
      ? Array.from({ length: Math.ceil(10 / rawSkills.length) }, () => rawSkills).flat()
      : [];

  return (
    <section id="top" className="relative overflow-hidden">
      {/* Smoke */}
      <div className="absolute inset-0 pointer-events-none">
        <SmokeCanvas />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-28 sm:pt-32 pb-16 grid lg:grid-cols-[1.25fr_0.75fr] gap-10 lg:gap-6 items-center min-h-[92svh]">
        {/* Portrait first on mobile, right column on desktop */}
        <div className="order-1 lg:order-2 justify-self-center lg:justify-self-end w-full max-w-[230px] sm:max-w-[300px] lg:max-w-[340px] fade-in" style={{ "--d": "0.5s" }}>
          <div className="portrait-float">
            <div className="relative aspect-[9/16] rounded-t-full rounded-b-2xl overflow-hidden ring-1 ring-amber/50 shadow-[0_30px_80px_-30px_rgb(var(--glow)/0.55)]">
              <img
                src="/portrait.jpg"
                alt={`Portrait of ${about.name}`}
                width="720"
                height="1280"
                className="absolute inset-0 w-full h-full object-cover"
                fetchpriority="high"
              />
              {/* Ember at the cigarette tip (positions are % of the 9:16 frame) */}
              <span className="ember" style={{ left: "73.2%", top: "34.8%" }} aria-hidden="true" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
            </div>
          </div>
        </div>

        <div className="order-2 lg:order-1">
          <div className="flex items-center gap-3 mb-6 fade-in" style={{ "--d": "0.1s" }}>
            <span
              className={`w-2.5 h-2.5 rounded-full ${about.availableForWork ? "bg-amber pulse-dot" : "bg-slate"}`}
            />
            <span className="text-sm text-slate">
              {about.availableForWork ? "Available for work" : "Not taking new work right now"}
            </span>
          </div>

          <Name text={about.name} />

          <p className="mt-6 font-display italic text-xl sm:text-2xl text-amber fade-in" style={{ "--d": "0.9s" }}>
            {about.role}
            {about.tagline ? <span className="text-slate not-italic"> — {about.tagline}</span> : null}
          </p>

          <p className="mt-6 max-w-xl leading-relaxed text-paper/80 fade-in" style={{ "--d": "1.05s" }}>
            {about.bio}
          </p>

          {facts.length > 0 && (
            <dl
              className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-y border-slate/25 py-5 max-w-xl fade-in"
              style={{ "--d": "1.2s" }}
            >
              {facts.map((f) => (
                <Fact key={f.label} {...f} />
              ))}
            </dl>
          )}

          <div className="mt-8 flex flex-wrap gap-3 fade-in" style={{ "--d": "1.35s" }}>
            {about.resumeUrl && (
              <a
                href={about.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 bg-amber text-ink text-sm font-semibold rounded-full hover:scale-[1.04] active:scale-95 transition-transform"
              >
                View resume
              </a>
            )}
            <a
              href="#contact"
              className="px-6 py-3 border border-slate/40 text-sm font-semibold rounded-full hover:border-amber hover:text-amber transition-colors"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>

      {/* Skills ribbon */}
      {skills.length > 0 && (
        <div className="relative border-y border-slate/20 bg-panel/60 backdrop-blur-sm overflow-hidden py-4" aria-label="Skills">
          <div className="marquee">
            {[0, 1].map((dup) => (
              <ul key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
                {skills.map((s, i) => (
                  <li key={`${dup}-${i}`} className="flex items-center font-display text-xl sm:text-2xl">
                    <span className="px-6">{s}</span>
                    <span className="text-amber text-sm" aria-hidden="true">◆</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
