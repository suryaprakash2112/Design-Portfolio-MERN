const fs = require("fs");
const path = require("path");
const Project = require("../models/Project");

const toBool = (v) => v === true || v === "true";
const toList = (v) =>
  Array.isArray(v)
    ? v
    : String(v || "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

const removeImage = (imagePath) => {
  if (!imagePath || !imagePath.startsWith("/uploads/")) return;
  const full = path.join(__dirname, "..", imagePath);
  fs.unlink(full, () => {}); // ignore errors if file is already gone
};

// GET /api/projects?category=UI/UX&featured=true&search=app
exports.getProjects = async (req, res, next) => {
  try {
    const { category, featured, search } = req.query;
    const filter = {};
    if (category && category !== "All") filter.category = category;
    if (featured === "true") filter.featured = true;
    if (search) filter.title = { $regex: search, $options: "i" };

    const projects = await Project.find(filter).sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    next(err);
  }
};

// GET /api/projects/:id
exports.getProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      res.status(404);
      throw new Error("Project not found");
    }
    res.json(project);
  } catch (err) {
    next(err);
  }
};

// POST /api/projects  (admin)
exports.createProject = async (req, res, next) => {
  try {
    const b = req.body;
    const project = await Project.create({
      title: b.title,
      summary: b.summary,
      description: b.description,
      category: b.category,
      tools: toList(b.tools),
      liveUrl: b.liveUrl,
      caseStudyUrl: b.caseStudyUrl,
      featured: toBool(b.featured),
      image: req.file ? `/uploads/${req.file.filename}` : "",
    });
    res.status(201).json(project);
  } catch (err) {
    if (req.file) removeImage(`/uploads/${req.file.filename}`);
    next(err);
  }
};

// PUT /api/projects/:id  (admin)
exports.updateProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      res.status(404);
      throw new Error("Project not found");
    }

    const b = req.body;
    ["title", "summary", "description", "category", "liveUrl", "caseStudyUrl"].forEach((k) => {
      if (b[k] !== undefined) project[k] = b[k];
    });
    if (b.tools !== undefined) project.tools = toList(b.tools);
    if (b.featured !== undefined) project.featured = toBool(b.featured);

    if (req.file) {
      removeImage(project.image);
      project.image = `/uploads/${req.file.filename}`;
    }

    await project.save();
    res.json(project);
  } catch (err) {
    if (req.file) removeImage(`/uploads/${req.file.filename}`);
    next(err);
  }
};

// DELETE /api/projects/:id  (admin)
exports.deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      res.status(404);
      throw new Error("Project not found");
    }
    removeImage(project.image);
    await project.deleteOne();
    res.json({ message: "Project deleted" });
  } catch (err) {
    next(err);
  }
};
