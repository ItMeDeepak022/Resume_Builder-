const express = require("express");

const {
  createResume,
  getResumes,
  getResume,
  updateResume,
  deleteResume,
} = require("../controllers/resumeController");

const authMiddleware = require("../middleware/authMiddleware");

const resumeRoutes = express.Router();

resumeRoutes.post("/", authMiddleware, createResume);

resumeRoutes.get("/", authMiddleware, getResumes);

resumeRoutes.get("/:id", authMiddleware, getResume);

resumeRoutes.put("/:id", authMiddleware, updateResume);

resumeRoutes.delete("/:id", authMiddleware, deleteResume);

module.exports = resumeRoutes;