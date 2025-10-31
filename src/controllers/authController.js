const authService = require("../services/authService.js");
const jwt = require("jsonwebtoken");
const loginUser = async (req, res) => {
  try {
    console.log(req.body);

    if (!req.body.email || !req.body.password) {
      return res.json({
        code: -1,
        message: "Missing require parameter!",
      });
    }
    let data = await authService.loginUserService(req.body);
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({
      code: -1,
      message: "Error from server!",
    });
  }
};
const registerUser = async (req, res) => {
  try {
    if (!req.body.email || !req.body.password || !req.body.fullName) {
      return res.json({
        code: -1,
        message: "Missing require parameter!",
      });
    }

    let data = await authService.registerUserService(req.body);
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({
      code: -1,
      message: "Error from server!",
    });
  }
};

const googleOAuthCallback = (req, res) => {
  try {
    console.log("Calllllll");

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
    console.log("Token generated successfully");
    console.log("Redirecting to:", process.env.CLIENT_URL);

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

    // Redirect to frontend with token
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
  facebookCallback,
  googleOAuthCallback,
};
