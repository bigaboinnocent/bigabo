import SectionTitle from "./SectionTitle.jsx";

// Experience is a real sequence (newest first), so a timeline spine is justified here.
const Experience = ({ items }) => {
  if (!items) return null;

  return (
    <section id="experience" className="bg-panel/50 border-y border-slate/15">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-24 sm:py-32">
        <SectionTitle title="Experience" note="Where I've worked, newest first." />

        {items.length === 0 ? (
          <p className="text-slate">No experience added yet.</p>
        ) : (
          <ol className="relative ml-3 sm:ml-0">
            <span className="spine absolute left-0 sm:left-[11.5rem] top-2 bottom-2 w-px bg-amber/60" aria-hidden="true" />
            {items.map((e, i) => (
              <li
                key={e._id}
                style={{ "--d": "0.05s" }}
                className="reveal relative pl-8 sm:pl-0 pb-12 last:pb-0 sm:grid sm:grid-cols-[11.5rem_1fr] sm:gap-0"
              >
                <span
                  className="absolute -left-[5px] sm:left-[calc(11.5rem-5px)] top-2 w-[11px] h-[11px] rounded-full bg-amber ring-4 ring-ink"
                  aria-hidden="true"
                />
                <p className="text-sm text-teal pb-2 sm:pb-0 sm:pt-1 sm:pr-8 sm:text-right">
                  {e.startDate} – {e.endDate || "Present"}
                </p>
                <div className="sm:pl-10">
                  <h3 className="font-display font-semibold text-2xl">{e.role}</h3>
                  <p className="text-amber mb-3">
                    {e.company}
                    {e.location ? `, ${e.location}` : ""}
                  </p>
                  {e.description && <p className="text-paper/75 leading-relaxed mb-3 max-w-prose">{e.description}</p>}
                  {e.highlights?.length > 0 && (
                    <ul className="space-y-1.5 max-w-prose">
                      {e.highlights.map((h, j) => (
                        <li key={j} className="flex gap-3 text-paper/75">
                          <span className="text-amber mt-1.5 text-[8px]" aria-hidden="true">◆</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
};

export default Experience;
