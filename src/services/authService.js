const db = require("../models/index.js");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const saltRounds = 10;
const loginUserService = async (data) => {
  try {
    let user = await db.User.findOne({
      where: { email: data.email },
    });
    if (!user) {
      return {
        code: -1,
        message: "Email không tồn tại hoặc mật khẩu không chính xác",
      };
    }

    let isPasswordValid = await bcrypt.compare(data.password, user.password);
    if (!isPasswordValid) {
      return {
        code: -1,
        message: "Email không tồn tại hoặc mật khẩu không chính xác",
      };
    }
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES,
      }
    );
    const userWithoutPassword = user.get({ plain: true });
    delete userWithoutPassword.password;
    return {
      code: 0,
      message: "Ok",
      data: { user: userWithoutPassword, token },
    };
  } catch (error) {
    console.log(error);

    return {
      code: -1,
      message: "Error login service!",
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
        message: "Email already exists!",
      };
    }
    let password = await hashPassword(data.password);

    await db.User.create({
      fullName: data.fullName,
      email: data.email,
      password: password,
      phone_number: data.phone,
      role: "customer",
    });
    return {
      code: 0,
      message: "Register success",
    };
  } catch (error) {
    console.log("Error service register", error);
    return {
      code: -1,
      message: "Register failed",
    };
  }
};

module.exports = { loginUserService, registerUserService };
