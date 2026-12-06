const Footer = ({ about }) => {
  const entries = Object.entries(about?.socials || {}).filter(([, v]) => v);

  return (
    <footer className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate">
      <p>
        © {new Date().getFullYear()} {about?.name || ""}
      </p>
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
        {entries.map(([key, url]) => (
          <a key={key} href={url} target="_blank" rel="noreferrer" className="capitalize hover:text-amber transition-colors">
            {key}
          </a>
        ))}
        <a href="/admin/login" className="text-slate/50 hover:text-amber transition-colors">
          Admin
        </a>
      </div>
    </footer>
  );
};

export default Footer;
