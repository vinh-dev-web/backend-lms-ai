const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      code: -1,
      message: "No token provided",
    });
  }
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({
        code: -2,
        message: "Invalid token!",
      });
    }
    req.user = decoded;
    next();
  });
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
module.exports = { verifyToken, requireAdmin };
