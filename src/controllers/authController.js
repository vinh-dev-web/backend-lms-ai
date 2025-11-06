const authService = require("../services/authService.js");
const jwt = require("jsonwebtoken");
const loginUser = async (req, res) => {
  try {
    if (!req.body.email || !req.body.password) {
      return res.json({
        code: -1,
        message: "Email và mật khẩu không được để trống!",
      });
    }
    let data = await authService.loginUserService(req.body);
    return res.status(data.code === 0 ? 200 : 401).json(data);
  } catch (error) {
    console.log("Error login controller:", error);
    return res.status(500).json({
      code: -1,
      message: "Lỗi server khi đăng nhập!",
    });
  }
};
const registerUser = async (req, res) => {
  try {
    if (!req.body.email || !req.body.password || !req.body.fullName) {
      return res.json({
        code: -1,
        message: "Email mật khẩu họ tên không được để trống!",
      });
    }

    let data = await authService.registerUserService(req.body);
    return res.status(data.code === 0 ? 200 : 401).json(data);
  } catch (error) {
    console.log("Error register controller:", error);
    return res.status(500).json({
      code: -1,
      message: "Lỗi server khi đăng ký!",
    });
  }
};
const refreshToken = async (req, res) => {
  try {
    if (!req.body.requestToken) {
      return res.status(400).json({
        code: -1,
        message: "Refresh token không được cung cấp",
      });
    }
    let data = await authService.refreshTokenService(req.body.refreshToken);
    return res.status(data.code === 0 ? 200 : 401).json(data);
  } catch (error) {
    console.log("Error refresh token controller:", error);
    return res.status(500).json({
      code: -1,
      message: "Lỗi server khi refresh token",
    });
  }
};
const changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
      return res.status(400).json({
        code: -1,
        message: "Mật khẩu cũ và mật khẩu mới không được để trống",
      });
    }

    let data = await authService.changePasswordService(
      req.user.id,
      oldPassword,
      newPassword
    );
    return res.status(data.code === 0 ? 200 : 400).json(data);
  } catch (error) {
    console.log("Error change password controller:", error);
    return res.status(500).json({
      code: -1,
      message: "Lỗi server khi đổi mật khẩu",
    });
  }
};

const requestPasswordReset = async (req, res) => {
  try {
    if (!req.body.email) {
      return res.status(400).json({
        code: -1,
        message: "Email không được để trống",
      });
    }

    let data = await authService.requestPasswordResetService(req.body.email);
    return res.status(200).json(data);
  } catch (error) {
    console.log("Error request password reset controller:", error);
    return res.status(500).json({
      code: -1,
      message: "Lỗi server",
    });
  }
};

const resetPassword = async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    if (!token || !newPassword) {
      return res.status(400).json({
        code: -1,
        message: "Token và mật khẩu mới không được để trống",
      });
    }

    let data = await authService.resetPasswordService(token, newPassword);
    return res.status(data.code === 0 ? 200 : 400).json(data);
  } catch (error) {
    console.log("Error reset password controller:", error);
    return res.status(500).json({
      code: -1,
      message: "Lỗi server",
    });
  }
};

const getProfile = async (req, res) => {
  try {
    return res.status(200).json({
      code: 0,
      message: "Lấy thông tin thành công",
      data: { user: req.user },
    });
  } catch (error) {
    console.log("Error get profile controller:", error);
    return res.status(500).json({
      code: -1,
      message: "Lỗi server",
    });
  }
};

const logout = async (req, res) => {
  try {
    return res.status(200).json({
      code: 0,
      message: "Đăng xuất thành công",
    });
  } catch (error) {
    console.log("Error logout controller:", error);
    return res.status(500).json({
      code: -1,
      message: "Lỗi server",
    });
  }
};

const googleOAuthCallback = (req, res) => {
  try {
    if (!req.user) {
      return res.redirect(
        `${process.env.CLIENT_URL}/auth?error=authentication_failed`
      );
    }
    const token = jwt.sign(
      {
        id: req.user.id,
        email: req.user.email,
        role: req.user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES }
    );
    const userWithoutPassword = req.user.get({ plain: true });
    delete userWithoutPassword.password;

    res.redirect(
      `http://localhost:3000/auth/callback?token=${token}&user=${encodeURIComponent(
        JSON.stringify(userWithoutPassword)
      )}`
    );
  } catch (error) {
    console.error("Google callback error:", error);
    res.redirect(`${process.env.CLIENT_URL}/auth?error=server_error`);
  }
};

const facebookCallback = async (req, res) => {
  try {
    if (!req.user) {
      return res.redirect(
        `${process.env.CLIENT_URL}/auth?error=authentication_failed`
      );
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        id: req.user.id,
        email: req.user.email,
        role: req.user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES,
      }
    );

    const userWithoutPassword = req.user.get({ plain: true });
    delete userWithoutPassword.password;

    res.redirect(
      `http://localhost:3000/auth/callback?token=${token}&user=${encodeURIComponent(
        JSON.stringify(userWithoutPassword)
      )}`
    );
  } catch (error) {
    console.error("Facebook callback error:", error);
    res.redirect(`${process.env.CLIENT_URL}/auth?error=server_error`);
  }
};

module.exports = {
  loginUser,
  registerUser,
  logout,
  facebookCallback,
  resetPassword,
  changePassword,
  getProfile,
  googleOAuthCallback,
  refreshToken,
  requestPasswordReset,
};
