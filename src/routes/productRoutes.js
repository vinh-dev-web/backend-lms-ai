// routes/productRoutes.js
const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const { verifyToken, requireAdmin } = require("../middleware/authMiddleware");
const {
  validateAddProduct,
  validateUpdateProduct,
  validatePagination,
} = require("../middleware/validateRequest");

/**
 * Public Routes
 */

/**
 * @route   GET /api/v1/products
 * @desc    Lấy danh sách tất cả sản phẩm (có phân trang & filter)
 * @access  Public
 */
router.get("/get-all", validatePagination, productController.getAllProduct);

/**
 * @route   GET /api/v1/products/:id
 * @desc    Lấy chi tiết sản phẩm theo ID
 * @access  Public
 */
router.get("/get-racket-by-id/:id", productController.getRacketById);

/**
 * @route   GET /api/v1/products/brand/:brand
 * @desc    Lấy sản phẩm theo thương hiệu
 * @access  Public
 */
router.get("/get-racket-by-brand/:brand", productController.getRacketByBrand);

/**
 * Admin Routes
 */

/**
 * @route   POST /api/v1/products
 * @desc    Thêm sản phẩm mới
 * @access  Private/Admin
 */
router.post(
  "/add",
  verifyToken,
  requireAdmin,
  validateAddProduct,
  productController.addProduct
);

/**
 * @route   PUT /api/v1/products/:id
 * @desc    Cập nhật sản phẩm
 * @access  Private/Admin
 */
router.put(
  "/update",
  verifyToken,
  requireAdmin,
  validateUpdateProduct,
  productController.updateProduct
);

/**
 * @route   DELETE /api/v1/products/:id/soft
 * @desc    Xóa mềm sản phẩm
 * @access  Private/Admin
 */
router.delete(
  "/soft-delete/:id",
  verifyToken,
  requireAdmin,
  productController.softDeleteProduct
);

/**
 * @route   DELETE /api/v1/products/:id/hard
 * @desc    Xóa vĩnh viễn sản phẩm
 * @access  Private/Admin
 */
router.delete(
  "/hard-delete/:id",
  verifyToken,
  requireAdmin,
  productController.hardDeleteProduct
);

/**
 * @route   DELETE /api/v1/products/bulk-delete
 * @desc    Xóa nhiều sản phẩm cùng lúc
 * @access  Private/Admin
 */
router.delete(
  "/bulk-soft-delete",
  verifyToken,
  requireAdmin,
  productController.bulkSoftDeleteProducts
);

/**
 * @route   GET /api/v1/products/deleted/list
 * @desc    Lấy danh sách sản phẩm đã xóa
 * @access  Private/Admin
 */
router.get(
  "/get-deleted",
  verifyToken,
  requireAdmin,
  validatePagination,
  productController.getDeletedProducts
);

/**
 * @route   PATCH /api/v1/products/:id/restore
 * @desc    Khôi phục sản phẩm đã xóa
 * @access  Private/Admin
 */
router.patch(
  "/restore/:id",
  verifyToken,
  requireAdmin,
  productController.restoreProduct
);

module.exports = router;
