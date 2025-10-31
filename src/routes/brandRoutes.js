const express = require("express");
const router = express.Router();
const brandController = require("../controllers/brandController");
const { verifyToken, requireAdmin } = require("../middleware/authMiddleware");

/**
 * @route   GET /api/v1/brands
 * @desc    Lấy danh sách tất cả thương hiệu
 * @access  Public
 */
router.get("/get-all", brandController.getAllBrand);

/**
 * @route   GET /api/v1/brands/:id
 * @desc    Lấy thông tin thương hiệu theo ID
 * @access  Public
 */
router.get("/get-brand-by-id", brandController.getBrandById);

/**
 * @route   POST /api/v1/brands
 * @desc    Tạo thương hiệu mới
 * @access  Private/Admin
 */
router.post("/create", verifyToken, requireAdmin, brandController.addNewBrand);

/**
 * @route   PUT /api/v1/brands/:id
 * @desc    Cập nhật thương hiệu
 * @access  Private/Admin
 */
router.put(
  "/update-brand/:id",
  verifyToken,
  requireAdmin,
  brandController.updateBrand
);

/**
 * @route   DELETE /api/v1/brands/:id
 * @desc    Xóa thương hiệu
 * @access  Private/Admin
 */
router.delete(
  "/delete-brand/:id",
  verifyToken,
  requireAdmin,
  brandController.deleteBrand
);

module.exports = router;
