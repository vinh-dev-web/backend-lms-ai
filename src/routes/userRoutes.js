// routes/userRoutes.js
const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const { verifyToken, requireAdmin } = require("../middleware/authMiddleware");

/**
 * @route   GET /api/v1/users
 * @desc    Lấy danh sách tất cả users
 * @access  Private/Admin
 */
router.get(
  "/get-all-users",
  verifyToken,
  requireAdmin,
  userController.getAllUser
);

/**
 * @route   GET /api/v1/users/deleted
 * @desc    Lấy danh sách users đã xóa (soft delete)
 * @access  Private/Admin
 */
router.get(
  "/get-user-soft-deleted",
  verifyToken,
  requireAdmin,
  userController.getUserSoftDeleted
);

/**
 * @route   GET /api/v1/users/:id
 * @desc    Lấy thông tin user theo ID
 * @access  Private/Admin
 */
router.get(
  "/get-user-by-id",
  verifyToken,
  requireAdmin,
  userController.getUserById
);

/**
 * @route   POST /api/v1/users
 * @desc    Tạo user mới
 * @access  Private/Admin
 */
router.post(
  "/create-user",
  verifyToken,
  requireAdmin,
  userController.addNewUser
);

/**
 * @route   PUT /api/v1/users/:id
 * @desc    Cập nhật thông tin user
 * @access  Private/Admin
 */
router.put(
  "/update-user/:id",
  verifyToken,
  requireAdmin,
  userController.updateUser
);

/**
 * @route   DELETE /api/v1/users/:id/soft
 * @desc    Xóa mềm user
 * @access  Private/Admin
 */
router.delete(
  "/soft-delete-user",
  verifyToken,
  requireAdmin,
  userController.softDeleteUser
);

/**
 * @route   DELETE /api/v1/users/:id/hard
 * @desc    Xóa vĩnh viễn user
 * @access  Private/Admin
 */
router.delete(
  "/hard-delete-user",
  verifyToken,
  requireAdmin,
  userController.hardDeleteUser
);

/**
 * @route   DELETE /api/v1/users/bulk-delete
 * @desc    Xóa nhiều users cùng lúc
 * @access  Private/Admin
 */
router.delete(
  "/bulk-hard-delete",
  verifyToken,
  requireAdmin,
  userController.bulkHardDeleteUser
);

/**
 * @route   PATCH /api/v1/users/:id/restore
 * @desc    Khôi phục user đã xóa
 * @access  Private/Admin
 */
router.patch(
  "/restore-user",
  verifyToken,
  requireAdmin,
  userController.restoreUser
);

module.exports = router;
