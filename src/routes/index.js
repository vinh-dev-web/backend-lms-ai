const express = require("express");
const router = express.Router();

const { generalLimiter } = require("../middleware/rateLimitingMiddleware");
const {
  preventNoSQLInjection,
  preventSQLInjection,
} = require("../middleware/securityMiddleware");

const authRoutes = require("./authRoutes");
const userRoutes = require("./userRoutes");

const initApiRoutes = (app) => {
  router.use(generalLimiter);
  router.use(preventNoSQLInjection);
  router.use(preventSQLInjection);

  router.use("/auth", authRoutes);
  router.use("/users", userRoutes);

  return app.use("/api/v1", router);
};

module.exports = initApiRoutes;
