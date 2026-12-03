import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { errMsg } from "../api";
import { useAuth } from "../context/AuthContext.jsx";

export default function Dashboard() {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = () => {
    api
      .get("/projects")
      .then((res) => setProjects(res.data))
      .catch((e) => setError(errMsg(e)))
      .finally(() => setLoading(false));
  };
  useEffect(load, []);

  const remove = async (p) => {
    if (!window.confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    try {
      await api.delete(`/projects/${p._id}`);
      setProjects((list) => list.filter((x) => x._id !== p._id));
    } catch (e) {
      setError(errMsg(e));
    }
  };

  const toggleFeatured = async (p) => {
    try {
      const fd = new FormData();
      fd.append("featured", String(!p.featured));
      const res = await api.put(`/projects/${p._id}`, fd);
      setProjects((list) => list.map((x) => (x._id === p._id ? res.data : x)));
    } catch (e) {
      setError(errMsg(e));
    }
  };

  const featuredCount = projects.filter((p) => p.featured).length;

  return (
    <div className="container section">
      <div className="section-head">
        <div>
          <h1>Dashboard</h1>
          <p className="muted">Signed in as {user.email}</p>
        </div>
        <Link to="/admin/new" className="btn">+ New project</Link>
      </div>

      <div className="stats">
        <div className="stat"><strong>{projects.length}</strong><span>Total projects</span></div>
        <div className="stat"><strong>{featuredCount}</strong><span>Featured</span></div>
        <div className="stat">
          <strong>{new Set(projects.map((p) => p.category)).size}</strong>
          <span>Categories</span>
        </div>
      </div>

      {error && <p className="alert">{error}</p>}
      {loading && <p className="state-msg">Loading…</p>}
      {!loading && projects.length === 0 && (
        <p className="state-msg">No projects yet. Add your first one.</p>
      )}

      {projects.length > 0 && (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th></th><th>Title</th><th>Category</th><th>Featured</th><th></th></tr>
            </thead>
            <tbody>
              {projects.map((p) => (
                <tr key={p._id}>
                  <td className="thumb-cell">
                    {p.image ? <img className="thumb" src={p.image} alt="" /> : <div className="thumb thumb-empty" />}
                  </td>
                  <td><Link to={`/projects/${p._id}`}>{p.title}</Link></td>
                  <td>{p.category}</td>
                  <td>
                    <button className={`pill ${p.featured ? "on" : ""}`} onClick={() => toggleFeatured(p)}>
                      {p.featured ? "Featured" : "Not featured"}
                    </button>
                  </td>
                  <td className="actions">
                    <Link className="btn btn-ghost btn-sm" to={`/admin/edit/${p._id}`}>Edit</Link>
                    <button className="btn btn-danger btn-sm" onClick={() => remove(p)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
