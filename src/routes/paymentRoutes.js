const express = require("express");
const router = express.Router();
const VNPaymentController = require("../controllers/VNPayController");
const { verifyToken } = require("../middleware/authMiddleware");

/**
 * VNPay Payment Routes
 */

/**
 * @route   POST /api/v1/payment/vnpay/create-payment-url
 * @desc    Tạo URL thanh toán VNPay
 * @access  Private
 */
router.post(
  "/vnpay/create-payment-url",
  verifyToken,
  VNPaymentController.createPaymentUrl
);

/**
 * @route   GET /api/v1/payment/vnpay/return
 * @desc    Xử lý callback từ VNPay sau thanh toán
 * @access  Public
 */
router.get("/vnpay/return", VNPaymentController.handlePaymentReturn);

/**
 * @route   GET /api/v1/payment/vnpay/ipn
 * @desc    Xử lý IPN từ VNPay
 * @access  Public
 */
router.get("/vnpay/ipn", VNPaymentController.handlePaymentIPN);

/**
 * @route   GET /api/v1/payment/vnpay/order-status/:order_id
 * @desc    Kiểm tra trạng thái thanh toán đơn hàng
 * @access  Private
 */
router.get(
  "/vnpay/order-status/:order_id",
  verifyToken,
  VNPaymentController.checkOrderPaymentStatus
);

/**
 * @route   POST /api/v1/payment/vnpay/query-transaction
 * @desc    Truy vấn giao dịch VNPay
 * @access  Private/Admin
 */
router.post(
  "/vnpay/query-transaction",
  verifyToken,
  VNPaymentController.queryTransaction
);

/**
 * @route   POST /api/v1/payment/vnpay/refund
 * @desc    Hoàn tiền qua VNPay
 * @access  Private/Admin
 */
router.post(
  "/vnpay/refund",
  verifyToken,
  VNPaymentController.refundTransaction
);

/**
 * @route   POST /api/v1/payment/vnpay/config
 * @desc    Lấy cấu hình thanh toán VNPay
 * @access  Public
 */
router.post("/vnpay/config", VNPaymentController.getPaymentConfig);

module.exports = router;
