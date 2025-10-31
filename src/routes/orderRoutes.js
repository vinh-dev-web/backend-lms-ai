const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");
const { verifyToken, requireAdmin } = require("../middleware/authMiddleware");

/**
 * @route   POST /api/v1/orders
 * @desc    Tạo đơn hàng mới
 * @access  Private
 */
router.post("/create", verifyToken, orderController.createOrder);

/**
 * @route   GET /api/v1/orders
 * @desc    Lấy danh sách tất cả đơn hàng
 * @access  Private/Admin
 */
router.get("/get-all", verifyToken, requireAdmin, orderController.getAllOrders);

/**
 * @route   GET /api/v1/orders/stats
 * @desc    Lấy thống kê đơn hàng
 * @access  Private/Admin
 */
router.get("/stats", verifyToken, requireAdmin, orderController.getOrderStats);

/**
 * @route   GET /api/v1/orders/user/:user_id
 * @desc    Lấy đơn hàng theo user ID
 * @access  Private
 */
router.get(
  "/get-order-by-user/:user_id",
  verifyToken,
  orderController.getOrdersByUserId
);

/**
 * @route   GET /api/v1/orders/:id
 * @desc    Lấy chi tiết đơn hàng
 * @access  Private
 */
router.get("/get-by-id/:id", verifyToken, orderController.getOrderById);

/**
 * @route   PATCH /api/v1/orders/:id/status
 * @desc    Cập nhật trạng thái đơn hàng
 * @access  Private/Admin
 */
router.patch(
  "/:id/status",
  verifyToken,
  requireAdmin,
  orderController.updateOrderStatus
);

/**
 * @route   PATCH /api/v1/orders/:id/payment-status
 * @desc    Cập nhật trạng thái thanh toán
 * @access  Private/Admin
 */
router.patch(
  "/:id/payment-status",
  verifyToken,
  requireAdmin,
  orderController.updatePaymentStatus
);

/**
 * @route   PATCH /api/v1/orders/:id/cancel
 * @desc    Hủy đơn hàng
 * @access  Private
 */
router.patch("/:id/cancel", verifyToken, orderController.cancelOrder);

/**
 * @route   DELETE /api/v1/orders/:id
 * @desc    Xóa mềm đơn hàng
 * @access  Private/Admin
 */
router.delete(
  "/:id",
  verifyToken,
  requireAdmin,
  orderController.softDeleteOrder
);

/**
 * @route   PATCH /api/v1/orders/:id/restore
 * @desc    Khôi phục đơn hàng đã xóa
 * @access  Private/Admin
 */
router.patch(
  "/:id/restore",
  verifyToken,
  requireAdmin,
  orderController.restoreOrder
);

module.exports = router;
