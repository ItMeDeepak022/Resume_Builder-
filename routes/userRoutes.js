const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

const userRoutes = express.Router();

userRoutes.get("/profile", authMiddleware, (req, res) => {
  res.json({
    success: true,
    message: "Profile accessed successfully",
    user: req.user,
  });
});

module.exports = userRoutes;