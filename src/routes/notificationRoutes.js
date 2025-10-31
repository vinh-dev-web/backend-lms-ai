// routes/notificationRoutes.js
const express = require("express");
const router = express.Router();
const notificationController = require("../controllers/notificationController");
const { verifyToken, requireAdmin } = require("../middleware/authMiddleware");

// Tất cả routes đều cần authentication
router.use(verifyToken);

/**
 * @route   GET /api/v1/notifications
 * @desc    Lấy danh sách thông báo của user
 * @access  Private
 */
router.get("/get-notification", notificationController.getNotifications);

/**
 * @route   GET /api/v1/notifications/unread-count
 * @desc    Lấy số lượng thông báo chưa đọc
 * @access  Private
 */
router.get("/unread-count", notificationController.getUnreadCount);

/**
 * @route   PUT /api/v1/notifications/mark-all-read
 * @desc    Đánh dấu tất cả thông báo là đã đọc
 * @access  Private
 */
router.put("/mark-all-read", notificationController.markAllAsRead);

/**
 * @route   DELETE /api/v1/notifications/read/all
 * @desc    Xóa tất cả thông báo đã đọc
 * @access  Private
 */
router.delete("/read/all", notificationController.deleteAllRead);

/**
 * @route   PUT /api/v1/notifications/:id/read
 * @desc    Đánh dấu một thông báo là đã đọc
 * @access  Private
 */
router.put("/:id/read", notificationController.markAsRead);

/**
 * @route   DELETE /api/v1/notifications/:id
 * @desc    Xóa một thông báo
 * @access  Private
 */
router.delete("/:id", notificationController.deleteNotification);

/**
 * @route   POST /api/v1/notifications
 * @desc    Tạo thông báo mới (chỉ admin)
 * @access  Private/Admin
 */
router.post("/", requireAdmin, notificationController.createNotification);

/**
 * @route   GET /api/v1/notifications/types
 * @desc    Lấy danh sách các loại thông báo
 * @access  Private/Admin
 */
// router.get("/types", requireAdmin, notificationController.getNotificationTypes);

/**
 * @route   POST /api/v1/notifications/broadcast
 * @desc    Gửi thông báo cho tất cả admin
 * @access  Private/Admin
 */
// router.post("/broadcast", requireAdmin, notificationController.broadcastNotification);

module.exports = router;
