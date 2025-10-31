const express = require("express");
const router = express.Router();

const { generalLimiter } = require("../middleware/rateLimitingMiddleware");
const {
  preventNoSQLInjection,
  preventSQLInjection,
} = require("../middleware/securityMiddleware");

const authRoutes = require("./authRoutes");
const userRoutes = require("./userRoutes");
const profileRoutes = require("./profileRoutes");
const productRoutes = require("./productRoutes");
const brandRoutes = require("./brandRoutes");
const cartRoutes = require("./cartRoutes");
const orderRoutes = require("./orderRoutes");
const paymentRoutes = require("./paymentRoutes");
const emailRoutes = require("./emailRoutes");
const chatbotRoutes = require("./chatbotRoutes");
const notificationRoutes = require("./notificationRoutes");

const initApiRoutes = (app) => {
  router.use(generalLimiter);
  router.use(preventNoSQLInjection);
  router.use(preventSQLInjection);

  router.use("/auth", authRoutes);
  router.use("/users", userRoutes);
  router.use("/profile", profileRoutes);
  router.use("/product", productRoutes);
  router.use("/brand", brandRoutes);
  router.use("/cart", cartRoutes);
  router.use("/order", orderRoutes);
  router.use("/payment", paymentRoutes);
  router.use("/email", emailRoutes);
  router.use("/chatbot", chatbotRoutes);
  router.use("/notifications", notificationRoutes);

  return app.use("/api/v1", router);
};

module.exports = initApiRoutes;
