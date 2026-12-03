import { site } from "../siteConfig.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} {site.name}. Designed and built with the MERN stack.</span>
        <span className="footer-links">
          {site.links.map((l) => (
            <a key={l.label} href={l.url} target="_blank" rel="noreferrer">{l.label}</a>
          ))}
        </span>
      </div>
    </footer>
  );
}
