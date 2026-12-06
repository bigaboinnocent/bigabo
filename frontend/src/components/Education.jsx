import SectionTitle from "./SectionTitle.jsx";

const Education = ({ items }) => {
  if (!items) return null;

  return (
    <section id="education" className="max-w-6xl mx-auto px-5 sm:px-8 py-24 sm:py-32">
      <SectionTitle title="Education" note="Where I studied." />

      {items.length === 0 ? (
        <p className="text-slate">No education added yet.</p>
      ) : (
        <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
          {items.map((ed, i) => (
            <div
              key={ed._id}
              style={{ "--d": `${(i % 2) * 0.12}s` }}
              className="reveal card-line relative border border-slate/25 rounded-sm p-6 sm:p-8 hover:bg-panel transition-colors duration-500"
            >
              <p className="text-sm text-teal mb-3">
                {ed.startDate} – {ed.endDate || "Present"}
              </p>
              <h3 className="font-display font-semibold text-2xl mb-1">{ed.institution}</h3>
              <p className="text-amber">
                {ed.degree}
                {ed.fieldOfStudy ? `, ${ed.fieldOfStudy}` : ""}
              </p>
              {ed.grade && <p className="text-sm text-slate mt-1">{ed.grade}</p>}
              {ed.description && <p className="text-paper/75 mt-4 leading-relaxed">{ed.description}</p>}
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Education;
