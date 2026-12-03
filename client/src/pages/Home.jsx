import { useEffect, useState } from "react";
import api, { errMsg } from "../api";
import ProjectCard from "../components/ProjectCard.jsx";
import { site, categories } from "../siteConfig.js";

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    const timer = setTimeout(() => {
      api
        .get("/projects", { params: { category, search } })
        .then((res) => setProjects(res.data))
        .catch((e) => setError(errMsg(e)))
        .finally(() => setLoading(false));
    }, 250); // small debounce for the search box
    return () => clearTimeout(timer);
  }, [category, search]);

  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="eyebrow">{site.role}</p>
          <h1>{site.tagline}</h1>
          <a href="#work" className="btn">See my work</a>
        </div>
      </section>

      <section id="work" className="container section">
        <div className="section-head">
          <h2>Selected work</h2>
          <input
            className="input search"
            type="search"
            placeholder="Search projects…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filters">
          {categories.map((c) => (
            <button
              key={c}
              className={`filter ${category === c ? "active" : ""}`}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {loading && <p className="state-msg">Loading projects…</p>}
        {error && <p className="alert">{error}</p>}
        {!loading && !error && projects.length === 0 && (
          <p className="state-msg">No projects found.</p>
        )}

        <div className="grid">
          {projects.map((p) => (
            <ProjectCard key={p._id} project={p} />
          ))}
        </div>
      </section>

      <section id="about" className="container section about">
        <h2>About</h2>
        <p className="lead">{site.about}</p>
        <div className="chips">
          {site.skills.map((s) => (
            <span key={s} className="chip chip-lg">{s}</span>
          ))}
        </div>
      </section>

      <section id="contact" className="container section contact">
        <h2>Let's work together</h2>
        <p className="lead">Open to internships, freelance projects and collaborations.</p>
        <a className="btn" href={`mailto:${site.email}`}>{site.email}</a>
      </section>
    </>
  );
}
