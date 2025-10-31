const express = require("express");
const router = express.Router();
const cartController = require("../controllers/cartController");
const { verifyToken } = require("../middleware/authMiddleware");

/**
 * @route   POST /api/v1/cart
 * @desc    Thêm sản phẩm vào giỏ hàng
 * @access  Public/Private
 */
router.post("/add-to-cart", cartController.addToCart);

/**
 * @route   GET /api/v1/cart
 * @desc    Lấy giỏ hàng
 * @access  Public/Private
 */
router.get("/get-cart", cartController.getCart);

/**
 * @route   GET /api/v1/cart/count
 * @desc    Lấy số lượng sản phẩm trong giỏ
 * @access  Public/Private
 */
router.get("/get-count", cartController.getCountCart);

/**
 * @route   POST /api/v1/cart/merge
 * @desc    Merge giỏ hàng session với user
 * @access  Private
 */
router.post("/merge", verifyToken, cartController.mergeCart);

/**
 * @route   PUT /api/v1/cart/items/:itemId
 * @desc    Cập nhật số lượng sản phẩm trong giỏ
 * @access  Public/Private
 */
router.put("/update-cart-item/:itemId", cartController.updateCartItem);

/**
 * @route   DELETE /api/v1/cart/items/:itemId
 * @desc    Xóa sản phẩm khỏi giỏ hàng
 * @access  Public/Private
 */
router.delete("/remove-from-cart/:itemId", cartController.removeFromCart);

/**
 * @route   DELETE /api/v1/cart
 * @desc    Xóa toàn bộ giỏ hàng
 * @access  Public/Private
 */
router.delete("/clear-cart", cartController.clearCart);

module.exports = router;
