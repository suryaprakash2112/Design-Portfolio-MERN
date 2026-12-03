import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api, { errMsg } from "../api";
import { categories } from "../siteConfig.js";

const empty = {
  title: "",
  summary: "",
  description: "",
  category: "UI/UX",
  tools: "",
  liveUrl: "",
  caseStudyUrl: "",
  featured: false,
};

// One component handles both "new" and "edit"
export default function ProjectEditor() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(empty);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(isEdit);

  useEffect(() => {
    if (!isEdit) return;
    api
      .get(`/projects/${id}`)
      .then((res) => {
        const p = res.data;
        setForm({
          title: p.title,
          summary: p.summary,
          description: p.description,
          category: p.category,
          tools: p.tools.join(", "),
          liveUrl: p.liveUrl,
          caseStudyUrl: p.caseStudyUrl,
          featured: p.featured,
        });
        setPreview(p.image);
      })
      .catch((e) => setError(errMsg(e)))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const set = (key) => (e) =>
    setForm({ ...form, [key]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  const onFile = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (file) fd.append("image", file);

      if (isEdit) await api.put(`/projects/${id}`, fd);
      else await api.post("/projects", fd);
      navigate("/admin");
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <div className="container state-msg">Loading…</div>;

  return (
    <div className="container section narrow">
      <Link to="/admin" className="back">← Back to dashboard</Link>
      <h1>{isEdit ? "Edit project" : "New project"}</h1>

      <form className="panel form" onSubmit={submit}>
        {error && <p className="alert">{error}</p>}

        <label>Title
          <input className="input" required value={form.title} onChange={set("title")} />
        </label>

        <label>One-line summary <small>({form.summary.length}/200)</small>
          <input className="input" required maxLength={200} value={form.summary} onChange={set("summary")} />
        </label>

        <div className="row">
          <label>Category
            <select className="input" value={form.category} onChange={set("category")}>
              {categories.filter((c) => c !== "All").map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label>Tools <small>(comma separated)</small>
            <input className="input" placeholder="Figma, Illustrator" value={form.tools} onChange={set("tools")} />
          </label>
        </div>

        <label>Description <small>(leave a blank line between paragraphs)</small>
          <textarea className="input" rows={8} value={form.description} onChange={set("description")} />
        </label>

        <div className="row">
          <label>Live prototype URL
            <input className="input" type="url" placeholder="https://" value={form.liveUrl} onChange={set("liveUrl")} />
          </label>
          <label>Case study URL
            <input className="input" type="url" placeholder="https://" value={form.caseStudyUrl} onChange={set("caseStudyUrl")} />
          </label>
        </div>

        <label>Cover image <small>(jpg, png, webp, gif up to 5 MB)</small>
          <input className="input" type="file" accept="image/*" onChange={onFile} />
        </label>
        {preview && <img className="preview" src={preview} alt="Preview" />}

        <label className="check">
          <input type="checkbox" checked={form.featured} onChange={set("featured")} />
          Feature this project
        </label>

        <div className="form-actions">
          <button className="btn" disabled={busy}>
            {busy ? "Saving…" : isEdit ? "Save changes" : "Create project"}
          </button>
          <Link to="/admin" className="btn btn-ghost">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
