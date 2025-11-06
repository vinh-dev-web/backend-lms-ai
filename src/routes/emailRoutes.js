// const express2 = require("express");
// const router = express2.Router();
// const emailController = require("../controllers/emailController");

// /**
//  * @route   POST /api/v1/email/contact
//  * @desc    Gửi email liên hệ/tư vấn
//  * @access  Public
//  */
// router.post("/contact", emailController.sendContactEmail);

// /**
//  * @route   POST /api/v1/email/newsletter
//  * @desc    Đăng ký nhận newsletter
//  * @access  Public
//  */
// router.post("/newsletter", emailController.subscribeNewsletter);

// /**
//  * @route   POST /api/v1/email/order-confirmation
//  * @desc    Gửi email xác nhận đơn hàng
//  * @access  Private
//  */
// // router.post("/order-confirmation", verifyToken, emailController.sendOrderConfirmation);

// /**
//  * @route   POST /api/v1/email/shipping-update
//  * @desc    Gửi email cập nhật vận chuyển
//  * @access  Private/Admin
//  */
// // router.post("/shipping-update", verifyToken, requireAdmin, emailController.sendShippingUpdate);

// module.exports = router;
