const rateLimit = require("express-rate-limit");

const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15000000, // tối đa 150 request
  message: {
    code: -1,
    message: "Quá nhiều yêu cầu từ IP này, vui lòng thử lại sau 15 phút",
    retryAfter: "15 minutes",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5, // Tối đa 5 lần đăng nhập sai mỗi 15 phút
  skipSuccessfulRequests: true, // Không đếm request thành công
  message: {
    code: -1,
    message: "Quá nhiều lần đăng nhập sai, vui lòng thử lại sau 15 phút",
    retryAfter: "15 minutes",
  },
  standardHeaders: true,
  legacyHeaders: false,
});
const registerLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 3, // Tối đa 3 tài khoản mỗi giờ
  message: {
    code: -1,
    message:
      "Quá nhiều tài khoản được tạo từ IP này, vui lòng thử lại sau 1 giờ",
    retryAfter: "1 hour",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = {
  registerLimiter,
  loginLimiter,
  generalLimiter,
};
