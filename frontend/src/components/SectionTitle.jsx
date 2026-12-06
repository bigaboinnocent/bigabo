// Heading with a rule that draws itself. `note` is a short plain-language
// description of the section, shown beside the title on wide screens.
const SectionTitle = ({ title, note }) => (
  <div className="mb-12 sm:mb-16">
    <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
      <h2 className="wipe font-display font-extrabold text-4xl sm:text-6xl tracking-tight">{title}</h2>
      {note && <p className="reveal text-slate text-sm max-w-xs sm:text-right pb-1">{note}</p>}
    </div>
    <div className="draw mt-4 h-px bg-amber" />
  </div>
);

export default SectionTitle;
