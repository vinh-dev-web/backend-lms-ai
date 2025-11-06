const userService = require("../services/userService");

const getAllUsers = async (req, res) => {
  try {
    const filters = {
      page: req.query.page,
      limit: req.query.limit,
      role: req.query.role,
      schoolId: req.query.schoolId,
      search: req.query.search,
      isActive: req.query.isActive,
    };

    const data = await userService.getAllUsersService(filters);
    return res.status(data.code === 0 ? 200 : 400).json(data);
  } catch (error) {
    console.log("Error get all users controller:", error);
    return res.status(500).json({
      code: -1,
      message: "Lỗi server",
    });
  }
};

const getUserById = async (req, res) => {
  try {
    const data = await userService.getUserByIdService(req.params.id);
    return res.status(data.code === 0 ? 200 : 404).json(data);
  } catch (error) {
    console.log("Error get user by id controller:", error);
    return res.status(500).json({
      code: -1,
      message: "Lỗi server",
    });
  }
};

const createUser = async (req, res) => {
  try {
    if (!req.body.email || !req.body.password || !req.body.fullName) {
      return res.status(400).json({
        code: -1,
        message: "Email, mật khẩu và họ tên không được để trống",
      });
    }

    const data = await userService.createUserService(req.body);
    return res.status(data.code === 0 ? 201 : 400).json(data);
  } catch (error) {
    console.log("Error create user controller:", error);
    return res.status(500).json({
      code: -1,
      message: "Lỗi server",
    });
  }
};

const updateUser = async (req, res) => {
  try {
    const data = await userService.updateUserService(req.params.id, req.body);
    return res.status(data.code === 0 ? 200 : 400).json(data);
  } catch (error) {
    console.log("Error update user controller:", error);
    return res.status(500).json({
      code: -1,
      message: "Lỗi server",
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const data = await userService.deleteUserService(req.params.id);
    return res.status(data.code === 0 ? 200 : 404).json(data);
  } catch (error) {
    console.log("Error delete user controller:", error);
    return res.status(500).json({
      code: -1,
      message: "Lỗi server",
    });
  }
};

const toggleUserStatus = async (req, res) => {
  try {
    const { isActive } = req.body;

    if (isActive === undefined) {
      return res.status(400).json({
        code: -1,
        message: "isActive không được để trống",
      });
    }

    const data = await userService.toggleUserStatusService(
      req.params.id,
      isActive
    );
    return res.status(data.code === 0 ? 200 : 400).json(data);
  } catch (error) {
    console.log("Error toggle user status controller:", error);
    return res.status(500).json({
      code: -1,
      message: "Lỗi server",
    });
  }
};

const getStudentsByClass = async (req, res) => {
  try {
    const data = await userService.getStudentsByClassService(
      req.params.classId
    );
    return res.status(data.code === 0 ? 200 : 400).json(data);
  } catch (error) {
    console.log("Error get students by class controller:", error);
    return res.status(500).json({
      code: -1,
      message: "Lỗi server",
    });
  }
};

const getTeachersBySchool = async (req, res) => {
  try {
    const data = await userService.getTeachersBySchoolService(
      req.params.schoolId
    );
    return res.status(data.code === 0 ? 200 : 400).json(data);
  } catch (error) {
    console.log("Error get teachers by school controller:", error);
    return res.status(500).json({
      code: -1,
      message: "Lỗi server",
    });
  }
};

const assignStudentToClass = async (req, res) => {
  try {
    const { studentId, classId, rollNumber } = req.body;

    if (!studentId || !classId) {
      return res.status(400).json({
        code: -1,
        message: "studentId và classId không được để trống",
      });
    }

    const data = await userService.assignStudentToClassService(
      studentId,
      classId,
      rollNumber
    );
    return res.status(data.code === 0 ? 200 : 400).json(data);
  } catch (error) {
    console.log("Error assign student to class controller:", error);
    return res.status(500).json({
      code: -1,
      message: "Lỗi server",
    });
  }
};

const removeStudentFromClass = async (req, res) => {
  try {
    const { studentId, classId } = req.params;

    const data = await userService.removeStudentFromClassService(
      studentId,
      classId
    );
    return res.status(data.code === 0 ? 200 : 404).json(data);
  } catch (error) {
    console.log("Error remove student from class controller:", error);
    return res.status(500).json({
      code: -1,
      message: "Lỗi server",
    });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  toggleUserStatus,
  getStudentsByClass,
  getTeachersBySchool,
  assignStudentToClass,
  removeStudentFromClass,
};
