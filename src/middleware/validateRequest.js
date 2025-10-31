const { validationResult, body, param, query } = require("express-validator");

const validateRequest = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty) {
    return res.status(400).json({
      code: -1,
      message: "Dữ liệu đầu vào không hợp lệ!",
      errors: errors.array().map((error) => ({
        field: error.path || error.param,
        message: error.msg,
        value: error.value,
        location: error.location,
      })),
    });
  }
  next();
};

const validateRegister = [
  body("fullName")
    .trim()
    .notEmpty()
    .withMessage("Họ tên không được để trống!")
    .isLength({ min: 2, max: 50 })
    .withMessage("Họ tên phải từ 2 đến 50 kí tự !")
    .matches(/^[a-zA-ZÀ-ỹ\s]+$/)
    .withMessage("Họ tên chỉ được chữ cái và khoảng trắng"),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email không được để trống")
    .isEmail()
    .withMessage("Email không hợp lệ")
    .normalizeEmail()
    .isLength({ max: 100 })
    .withMessage("Email không được quá 100 kí tự"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Mật khẩu phải có ít nhất 6 ký tự")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage("Mật khẩu phải chứa ít nhất 1 chữ hoa, 1 chữ thường và 1 số"),

  body("confirmPassword").custom((value, { req }) => {
    if (value !== req.body.password) {
      throw new Error("Xác nhận mật khẩu không khớp !");
    }
    return true;
  }),
  body("phone_number")
    .optional()
    .isMobilePhone("vi-VN")
    .withMessage("Số điện thoại không hợp lệ"),

  validateRequest,
];
const validateLogin = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email không được để trống")
    .isEmail()
    .withMessage("Email không hợp lệ")
    .normalizeEmail(),

  body("password").notEmpty().withMessage("Mật khẩu không được để trống"),

  validateRequest,
];
const validateId = [
  param("id").isInt({ min: 1 }).withMessage("ID phải là số nguyên dương"),

  validateRequest,
];
const validateAddProduct = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Tên sản phẩm không được để trống")
    .isLength({ min: 2, max: 255 })
    .withMessage("Tên sản phẩm phải từ 2 đến 255 ký tự"),

  body("price")
    .isFloat({ min: 0 })
    .withMessage("Giá sản phẩm phải là số không âm"),

  body("brand")
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage("Thương hiệu không được vượt quá 100 ký tự"),

  body("description")
    .optional()
    .trim()
    .isLength({ max: 100000 })
    .withMessage("Mô tả không được vượt quá 100000 ký tự"),

  body("category_id")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Category ID phải là số nguyên dương"),

  body("stock_quantity")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Số lượng tồn kho phải là số nguyên không âm"),

  body("weight")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Trọng lượng phải là số không âm"),

  body("images").optional().isArray().withMessage("Hình ảnh phải là mảng URL"),

  body("images.*")
    .optional()
    .isURL()
    .withMessage("Mỗi hình ảnh phải là URL hợp lệ"),

  validateRequest,
];
const validateUpdateProduct = [
  body("id")
    .isInt({ min: 1 })
    .withMessage("ID sản phẩm phải là số nguyên dương"),

  body("name")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Tên sản phẩm không được để trống")
    .isLength({ min: 2, max: 255 })
    .withMessage("Tên sản phẩm phải từ 2 đến 255 ký tự"),

  body("price")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Giá sản phẩm phải là số không âm"),

  body("brand")
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage("Thương hiệu không được vượt quá 100 ký tự"),

  body("description")
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage("Mô tả không được vượt quá 1000 ký tự"),

  body("category_id")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Category ID phải là số nguyên dương"),

  body("stock_quantity")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Số lượng tồn kho phải là số nguyên không âm"),

  validateRequest,
];

//validate pagination
const validatePagination = [
  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Số trang phải là số nguyên dương"),

  query("limit")
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage("Giới hạn phải từ 1 đến 100"),

  query("sortBy")
    .optional()
    .isIn(["id", "name", "price", "created_at", "updated_at"])
    .withMessage("Sắp xếp theo: id, name, price, created_at, updated_at"),

  query("sortOrder")
    .optional()
    .isIn(["ASC", "DESC", "asc", "desc"])
    .withMessage("Thứ tự sắp xếp: ASC hoặc DESC"),

  query("search")
    .optional()
    .trim()
    .isLength({ max: 255 })
    .withMessage("Từ khóa tìm kiếm không được vượt quá 255 ký tự"),

  validateRequest,
];
const validateUserUpdate = [
  body("fullName")
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage("Họ tên phải từ 2 đến 50 ký tự"),

  body("phone_number")
    .optional()
    .isMobilePhone("vi-VN")
    .withMessage("Số điện thoại không hợp lệ"),

  body("avatar").optional().isURL().withMessage("Avatar phải là URL hợp lệ"),

  validateRequest,
];
const validateChangePassword = [
  body("currentPassword")
    .notEmpty()
    .withMessage("Mật khẩu hiện tại không được để trống"),

  body("newPassword")
    .isLength({ min: 6 })
    .withMessage("Mật khẩu mới phải có ít nhất 6 ký tự")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage(
      "Mật khẩu mới phải chứa ít nhất 1 chữ hoa, 1 chữ thường và 1 số"
    ),

  body("confirmNewPassword").custom((value, { req }) => {
    if (value !== req.body.newPassword) {
      throw new Error("Xác nhận mật khẩu mới không khớp");
    }
    return true;
  }),

  validateRequest,
];
module.exports = {
  validateRequest,

  validateRegister,
  validateLogin,
  validateId,
  validateAddProduct,
  validateUpdateProduct,
  validatePagination,

  validateUserUpdate,
  validateChangePassword,
};
