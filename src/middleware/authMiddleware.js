const jwt = require("jsonwebtoken");
const db = require("../models");
const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        code: -1,
        message: "Không tìm thấy token xác thực",
      });
    }
    jwt.verify(token, process.env.JWT_SECRET, async (err, decoded) => {
      if (err) {
        if (err.name === "TokenExpiredError") {
          return res.status(401).json({
            code: -2,
            message: "Token đã hết hạn",
          });
        }
        return res.status(403).json({
          code: -2,
          message: "Token không hợp lệ!",
        });
      }
      const user = await db.User.findByPk(decoded.id, {
        attributes: { exclude: ["password", "deleted_at"] },
        include: [
          {
            model: db.School,
            as: "school",
            attributes: ["id", "name", "code"],
          },
        ],
      });
      if (!user || !user.is_active) {
        return res.status(401).json({
          code: -1,
          message: "User không tồn tại hoặc bị khoá",
        });
      }
      req.user = user;
      req.userId = user.id;
      req.userRole = user.role;
      next();
    });
  } catch (error) {
    console.log("Error verify token:", error);
    return res.status(500).json({
      code: -1,
      message: "Lỗi xác thực",
    });
  }
};
const requireAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      code: -1,
      message: "Vui lòng đăng nhập trước",
    });
  }
  if (req.user.role !== "admin") {
    return res.status(403).json({
      code: -1,
      message: "Bạn không có quyền truy cập chức năng này",
    });
  }
  next();
};
const requireTeacher = (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        code: -1,
        message: "Vui lòng đăng nhập trước",
      });
    }
    if (!req.user.role === "admin" && req.user.role === "teacher") {
      return res.status(403).json({
        code: -1,
        message: "Chỉ giáo viên mới có quyền thực hiện",
      });
    }
    next();
  } catch (error) {}
};
const requireStudent = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      code: -1,
      message: "Vui lòng đăng nhập trước",
    });
  }

  if (req.user.role !== "student") {
    return res.status(403).json({
      code: -1,
      message: "Chỉ học sinh mới có quyền thực hiện",
    });
  }

  next();
};
const requireRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        code: -1,
        message: "Vui lòng đăng nhập trước",
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        code: -1,
        message: "Bạn không có quyền truy cập tài nguyên này",
      });
    }

    next();
  };
};
module.exports = {
  verifyToken,
  requireAdmin,
  requireTeacher,
  requireStudent,
  requireRoles,
};
