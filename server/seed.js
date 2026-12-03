const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
// Creates the admin account (and a few sample projects if the DB is empty).
// Usage: npm run seed
require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");
const Project = require("./models/Project");

const samples = [
  {
    title: "FitTrack Mobile App",
    summary: "A workout and nutrition tracker designed for first-time gym-goers.",
    description:
      "Problem: beginners felt overwhelmed by cluttered fitness apps.\n\nProcess: user interviews, low-fi wireframes, a Figma prototype and two rounds of usability testing.\n\nOutcome: a simplified three-tab flow that cut onboarding from eight screens to four.",
    category: "UI/UX",
    tools: ["Figma", "Illustrator"],
    featured: true,
  },
  {
    title: "Kaizo Crew Brand Kit",
    summary: "Logo, colour system and social templates for a creator collective.",
    description: "A complete visual identity: logo variations, palette, typography and reusable Canva templates.",
    category: "Graphic Design",
    tools: ["Illustrator", "Canva"],
    featured: true,
  },
  {
    title: "Travel Vlog Reel",
    summary: "A 60-second cinematic edit with motion-graphic titles.",
    description: "Colour graded in Premiere Pro with animated lower-thirds built in After Effects.",
    category: "Video",
    tools: ["Premiere Pro", "After Effects"],
    featured: false,
  },
];

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = (process.env.ADMIN_EMAIL || "admin@example.com").toLowerCase();
    const existing = await User.findOne({ email });
    if (existing) {
      console.log(`Admin already exists: ${email}`);
    } else {
      await User.create({
        name: "Admin",
        email,
        password: process.env.ADMIN_PASSWORD || "ChangeMe123",
      });
      console.log(`Admin created: ${email}`);
    }

    if ((await Project.countDocuments()) === 0) {
      await Project.insertMany(samples);
      console.log(`Inserted ${samples.length} sample projects`);
    }
  } catch (err) {
    console.error(err.message);
  } finally {
    await mongoose.disconnect();
  }
})();
