const router = require("express").Router();
const ctrl = require("../controllers/projectController");
const protect = require("../middleware/auth");
const upload = require("../middleware/upload");

// Public
router.get("/", ctrl.getProjects);
router.get("/:id", ctrl.getProject);

// Admin only
router.post("/", protect, upload.single("image"), ctrl.createProject);
router.put("/:id", protect, upload.single("image"), ctrl.updateProject);
router.delete("/:id", protect, ctrl.deleteProject);

module.exports = router;
