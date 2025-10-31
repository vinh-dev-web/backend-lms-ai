const userService = require("../services/userService.js");

const getAllUser = async (req, res) => {
  try {
    console.log("req.query", req.query);

    let data = await userService.getAllUserService(req.query);
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({
      code: -1,
      message: "Error from server!",
    });
  }
};
const getUserById = async (req, res) => {
  try {
    let data = await userService.getUserByIDService(req.params);
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({
      code: -1,
      message: "Error from server!",
    });
  }
};
const getUserSoftDeleted = async (req, res) => {
  try {
    let data = await userService.getUserSoftDeletedService(req.query);
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({
      code: -1,
      message: "Error from server!",
    });
  }
};
const addNewUser = async (req, res) => {
  try {
    let data = await userService.addNewUserService(req.body);
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({
      code: -1,
      message: "Error from server!",
    });
  }
};
const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const userData = req.body;
    console.log("id", id);
    console.log("userDataa", userData);

    let data = await userService.updateUserService(id, userData);
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({
      code: -1,
      message: "Error from server!",
    });
  }
};
const softDeleteUser = async (req, res) => {
  try {
    const { id } = req.body;
    let data = await userService.softDeleteUserService(id);
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({
      code: -1,
      message: "Error from server!",
    });
  }
};

const hardDeleteUser = async (req, res) => {
  try {
    const { id } = req.body;
    let data = await userService.hardDeleteUserService(id);
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({
      code: -1,
      message: "Error from server!",
    });
  }
};
const restoreUser = async (req, res) => {
  try {
    const { id } = req.body;

    let data = await userService.restoreUserService(id);
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({
      code: -1,
      message: "Error from server!",
    });
  }
};
const bulkHardDeleteUser = async (req, res) => {
  try {
    const { id } = req.body;

    let data = await userService.bulkHardDeleteUserService(id);
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({
      code: -1,
      message: "Error from server!",
    });
  }
};
module.exports = {
  addNewUser,
  getAllUser,
  getUserById,
  updateUser,
  softDeleteUser,
  hardDeleteUser,
  restoreUser,
  getUserSoftDeleted,
  bulkHardDeleteUser,
};
