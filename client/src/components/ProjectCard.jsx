import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  return (
    <Link to={`/projects/${project._id}`} className="card">
      <div className="card-img">
        {project.image ? (
          <img src={project.image} alt={project.title} loading="lazy" />
        ) : (
          <div className="card-placeholder">{project.title.charAt(0)}</div>
        )}
        {project.featured && <span className="badge">Featured</span>}
      </div>
      <div className="card-body">
        <span className="card-cat">{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="chips">
          {project.tools.map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}
