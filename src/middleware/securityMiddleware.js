//Chống SQL injection

const preventSQLInjection = (req, res, next) => {
  const sqlInjectionPattern =
    /\b(SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER|EXEC|UNION|SCRIPT)\b|[';]|\/\*|\*\//gi;

  const skipFields = [
    "avatar",
    "images",
    "file",
    "photo",
    "slug",
    "sku",
    "specifications",
    "variations",
    "logo",
    "banner_image",
  ];

  const checkForSQLInjection = (obj) => {
    for (let key in obj) {
      if (skipFields.includes(key)) continue;
      if (typeof obj[key] === "string") {
        if (sqlInjectionPattern.test(obj[key])) {
          return true;
        }
      } else if (typeof obj[key] === "object" && obj[key] !== null) {
        if (checkForSQLInjection(obj[key])) {
          return true;
        }
      }
    }
    return false;
  };
  if (
    checkForSQLInjection(req.body) ||
    checkForSQLInjection(req.params) ||
    checkForSQLInjection(req.query)
  ) {
    return res.status(400).json({
      code: -1,
      message: "Yêu cầu chứa nội dung không hợp lệ ",
    });
  }
  next();
};
const preventNoSQLInjection = (req, res, next) => {
  const sanitizeNoSQL = (obj) => {
    if (obj && typeof obj === "object") {
      for (const key in obj) {
        if (typeof obj[key] === "object" && obj[key] !== null) {
          if (key.startsWith("$")) {
            delete obj[key];
          } else {
            sanitizeNoSQL(obj[key]);
          }
        }
      }
    }
  };

  sanitizeNoSQL(req.body);
  sanitizeNoSQL(req.query);
  sanitizeNoSQL(req.params);

  next();
};

module.exports = {
  preventNoSQLInjection,
  preventSQLInjection,
};
