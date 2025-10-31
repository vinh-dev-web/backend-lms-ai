// routes/profileRoutes.js
const express = require("express");
const router = express.Router();
const profileController = require("../controllers/profileController");
const { verifyToken } = require("../middleware/authMiddleware");

/**
 * Profile Management Routes
 */

/**
 * @route   GET /api/v1/profile
 * @desc    Lấy thông tin profile của user hiện tại
 * @access  Private
 */
router.get("/profile-get", verifyToken, profileController.getUserProfile);

/**
 * @route   PUT /api/v1/profile
 * @desc    Cập nhật thông tin profile
 * @access  Private
 */
router.put("/profile-update", verifyToken, profileController.updateUserProfile);

/**
 * @route   POST /api/v1/profile/avatar
 * @desc    Upload avatar
 * @access  Private
 */
router.post("/avatar", verifyToken, profileController.uploadAvatar);

/**
 * @route   PUT /api/v1/profile/change-password
 * @desc    Đổi mật khẩu
 * @access  Private
 */
router.put("/change-password", verifyToken, profileController.changePassword);

/**
 * Address Management Routes
 */

/**
 * @route   GET /api/v1/profile/addresses
 * @desc    Lấy danh sách địa chỉ của user
 * @access  Private
 */
router.get("/get-addresses", verifyToken, profileController.getUserAddresses);

/**
 * @route   POST /api/v1/profile/addresses
 * @desc    Thêm địa chỉ mới
 * @access  Private
 */
router.post(
  "/create-addresses",
  verifyToken,
  profileController.createUserAddress
);

/**
 * @route   PUT /api/v1/profile/addresses/:addressId
 * @desc    Cập nhật địa chỉ
 * @access  Private
 */
router.put(
  "/addresses/:addressId",
  verifyToken,
  profileController.updateUserAddress
);

/**
 * @route   DELETE /api/v1/profile/addresses/:addressId
 * @desc    Xóa địa chỉ
 * @access  Private
 */
router.delete(
  "/delete-addresses/:addressId",
  verifyToken,
  profileController.deleteUserAddress
);

/**
 * @route   PATCH /api/v1/profile/addresses/:addressId/set-default
 * @desc    Đặt địa chỉ làm mặc định
 * @access  Private
 */
router.patch(
  "/addresses/:addressId/set-default",
  verifyToken,
  profileController.setDefaultAddress
);

module.exports = router;
