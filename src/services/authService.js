// src/services/authService.js
const db = require("../models/index.js");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const saltRounds = 10;

const loginUserService = async (data) => {
  try {
    let user = await db.User.findOne({
      where: {
        email: data.email,
        status: "active",
      },
    });

    if (!user) {
      return {
        code: -1,
        message: "Email không tồn tại hoặc mật khẩu không chính xác",
      };
    }

    let isPasswordValid = await bcrypt.compare(
      data.password,
      user.password_hash
    );
    if (!isPasswordValid) {
      return {
        code: -1,
        message: "Email không tồn tại hoặc mật khẩu không chính xác",
      };
    }

    // Loại bỏ password_hash khỏi response
    const userData = user.get({ plain: true });
    delete userData.password_hash;

    await user.update({ last_login: new Date() });

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES || "24h",
      }
    );

    const refreshToken = jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    const userWithoutPassword = user.get({ plain: true });
    delete userWithoutPassword.password;

    return {
      code: 0,
      message: "Đăng nhập thành công",
      data: { user: userWithoutPassword, token, refreshToken },
    };
  } catch (error) {
    console.log("Error login service:", error);
    return {
      code: -1,
      message: "Lỗi hệ thống khi đăng nhập",
    };
  }
};

const checkEmail = async (email) => {
  let userEmail = await db.User.findOne({
    where: { email: email },
  });
  return !!userEmail;
};

const hashPassword = async (password) => {
  let salt = await bcrypt.genSalt(saltRounds);
  let hash = await bcrypt.hash(password, salt);
  return hash;
};

const registerUserService = async (data) => {
  try {
    let isExist = await checkEmail(data.email);
    if (isExist) {
      return {
        code: -1,
        message: "Email đã tồn tại trong hệ thống",
      };
    }

    let password = await hashPassword(data.password);

    const user = await db.User.create({
      full_name: data.fullName,
      email: data.email,
      password_hash: password,
      phone: data.phoneNumber,
      role: data.role || "student",
      date_of_birth: data.dateOfBirth,
      status: "active",
      gender: data.gender,
      address: data.address,
    });

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES || "24h",
      }
    );

    const userWithoutPassword = user.get({ plain: true });
    delete userWithoutPassword.password;

    return {
      code: 0,
      message: "Đăng ký thành công",
      data: { user: userWithoutPassword, token },
    };
  } catch (error) {
    console.log("Error service register", error);
    return {
      code: -1,
      message: "Đăng ký thất bại",
    };
  }
};

const refreshTokenService = async (refreshToken) => {
  try {
    const decoded = jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET
    );

    const user = await db.User.findByPk(decoded.id);
    if (!user || !user.is_active) {
      return {
        code: -1,
        message: "User không tồn tại hoặc đã bị khóa",
      };
    }

    const newToken = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES || "24h",
      }
    );

    const newRefreshToken = jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    return {
      code: 0,
      message: "Refresh token thành công",
      data: { token: newToken, refreshToken: newRefreshToken },
    };
  } catch (error) {
    console.log("Error refresh token:", error);
    return {
      code: -1,
      message: "Refresh token không hợp lệ hoặc đã hết hạn",
    };
  }
};

const changePasswordService = async (userId, oldPassword, newPassword) => {
  try {
    const user = await db.User.findByPk(userId);

    if (!user) {
      return {
        code: -1,
        message: "User không tồn tại",
      };
    }

    const isValid = await bcrypt.compare(oldPassword, user.password);
    if (!isValid) {
      return {
        code: -1,
        message: "Mật khẩu hiện tại không chính xác",
      };
    }

    const hashedPassword = await hashPassword(newPassword);
    await user.update({ password: hashedPassword });

    return {
      code: 0,
      message: "Đổi mật khẩu thành công",
    };
  } catch (error) {
    console.log("Error change password:", error);
    return {
      code: -1,
      message: "Lỗi khi đổi mật khẩu",
    };
  }
};

const requestPasswordResetService = async (email) => {
  try {
    const user = await db.User.findOne({ where: { email } });

    if (!user) {
      // Don't reveal user existence
      return {
        code: 0,
        message: "Nếu email tồn tại, link reset đã được gửi",
      };
    }

    const resetToken = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    // TODO: Send email with reset link
    // await emailService.sendPasswordResetEmail(user.email, resetToken);

    return {
      code: 0,
      message: "Link reset mật khẩu đã được gửi đến email",
      data: { resetToken }, // Remove in production
    };
  } catch (error) {
    console.log("Error request password reset:", error);
    return {
      code: -1,
      message: "Lỗi khi gửi link reset",
    };
  }
};

const resetPasswordService = async (token, newPassword) => {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await db.User.findByPk(decoded.id);

    if (!user) {
      return {
        code: -1,
        message: "Token không hợp lệ",
      };
    }

    const hashedPassword = await hashPassword(newPassword);
    await user.update({ password: hashedPassword });

    return {
      code: 0,
      message: "Reset mật khẩu thành công",
    };
  } catch (error) {
    console.log("Error reset password:", error);
    return {
      code: -1,
      message: "Token không hợp lệ hoặc đã hết hạn",
    };
  }
};

module.exports = {
  loginUserService,
  registerUserService,
  refreshTokenService,
  changePasswordService,
  requestPasswordResetService,
  resetPasswordService,
};
