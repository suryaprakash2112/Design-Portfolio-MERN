import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api, { errMsg } from "../api";

export default function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get(`/projects/${id}`)
      .then((res) => setProject(res.data))
      .catch((e) => setError(errMsg(e)));
  }, [id]);

  if (error)
    return (
      <div className="container section">
        <p className="alert">{error}</p>
        <Link to="/" className="btn btn-ghost">← Back to work</Link>
      </div>
    );
  if (!project) return <div className="container state-msg">Loading…</div>;

  return (
    <article className="container section detail">
      <Link to="/" className="back">← Back to work</Link>
      <span className="card-cat">{project.category}</span>
      <h1>{project.title}</h1>
      <p className="lead">{project.summary}</p>

      {project.image && <img className="detail-img" src={project.image} alt={project.title} />}

      <div className="detail-grid">
        <div className="detail-text">
          {project.description.split("\n\n").map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
        <aside className="detail-side">
          <h4>Tools</h4>
          <div className="chips">
            {project.tools.map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>
          {(project.liveUrl || project.caseStudyUrl) && <h4>Links</h4>}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer">Live prototype ↗</a>
          )}
          {project.caseStudyUrl && (
            <a href={project.caseStudyUrl} target="_blank" rel="noreferrer">Full case study ↗</a>
          )}
        </aside>
      </div>
    </article>
  );
}
