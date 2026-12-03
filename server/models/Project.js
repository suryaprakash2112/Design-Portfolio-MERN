const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    summary: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, default: "" },
    category: {
      type: String,
      enum: ["UI/UX", "Graphic Design", "Video", "Photography", "Frontend"],
      default: "UI/UX",
    },
    tools: [{ type: String, trim: true }],
    image: { type: String, default: "" }, // path like /uploads/123.png
    liveUrl: { type: String, default: "" },
    caseStudyUrl: { type: String, default: "" },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);
