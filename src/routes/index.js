const express = require("express");
const router = express.Router();

const { generalLimiter } = require("../middleware/rateLimitingMiddleware");
const {
  preventNoSQLInjection,
  preventSQLInjection,
} = require("../middleware/securityMiddleware");

// Import routes
const authRoutes = require("./authRoutes");
const userRoutes = require("./userRoutes");
const schoolRoutes = require("./schoolRoutes");
// const classRoutes = require("./classRoutes");
// const courseRoutes = require("./courseRoutes");
// const lessonRoutes = require("./lessonRoutes");

const initApiRoutes = (app) => {
  // Apply middlewares
  if (generalLimiter) router.use(generalLimiter);
  if (preventNoSQLInjection) router.use(preventNoSQLInjection);
  if (preventSQLInjection) router.use(preventSQLInjection);

  // Routes
  router.use("/auth", authRoutes);
  router.use("/users", userRoutes);
  router.use("/schools", schoolRoutes);
  // router.use("/classes", classRoutes);
  // router.use("/courses", courseRoutes);
  // router.use("/lessons", lessonRoutes);

  router.get("/health", (req, res) => {
    res.json({
      code: 0,
      message: "API is running",
      data: {
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || "development",
      },
    });
  });

  return app.use("/api/v1", router);
};

module.exports = initApiRoutes;
