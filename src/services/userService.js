const db = require("../models/index.js");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { Op, where } = require("sequelize");
const fs = require("fs");
const path = require("path");
const { log } = require("console");
const saltRounds = 10;

const saveImageBase64 = async (base64String, filename) => {
  try {
    // Tạo thư mục upload avatars
    const uploadDir = path.join(__dirname, "../../uploads/avatars");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const uniqueFileName = `${Date.now()}-${filename}`;
    const filePath = path.join(uploadDir, uniqueFileName);

    // Xử lý base64 string
    const base64Data = base64String.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(base64Data, "base64");
    fs.writeFileSync(filePath, buffer);

    return `/uploads/avatars/${uniqueFileName}`;
  } catch (error) {
    console.error("Error saving avatar image:", error);
    throw error;
  }
};

// Hàm xóa ảnh cũ khi cập nhật avatar
const deleteOldAvatar = (avatarPath) => {
  try {
    if (avatarPath && avatarPath.startsWith("/uploads/avatars/")) {
      const fullPath = path.join(__dirname, "../..", avatarPath);
      if (fs.existsSync(fullPath)) {
        fs.unlinkSync(fullPath);
        console.log("Deleted old avatar:", avatarPath);
      }
    }
  } catch (error) {
    console.error("Error deleting old avatar:", error);
  }
};

const getAllUserService = async (query = {}) => {
  try {
    const { page, limit, search, role, schoolId, isActive } = query;

    const offset = (page - 1) * limit;

    const whereCondition = {};
    if (role) whereCondition.role = role;
    if (schoolId) whereCondition.school_id = schoolId;
    if (isActive !== undefined) whereCondition.is_active;
    if (search) {
      where[Op.or] = [
        { full_name: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
        { student_code: { [Op.like]: `%${search}%` } },
        { teacher_code: { [Op.like]: `%${search}%` } },
      ];
    }

    const { count, rows } = await db.User.findAndCountAll({
      whereCondition,
      limit: parseInt(limit),
      offset,
      attributes: { exclude: ["password", "deleted_at"] },
      include: [
        {
          model: db.School,
          as: "school",
          attributes: ["id", "name", "code"],
        },
      ],
      order: [["created_at", "DESC"]],
    });
    return {
      code: 0,
      message: "Lấy danh sách người dùng thành công",
      data: {
        users: rows,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(count / limit),
          totalItems: count,
          itemsPerPage: parseInt(limit),
        },
      },
    };
  } catch (error) {
    console.error("Error getting users:", error);
    return {
      code: -1,
      message: "Lỗi khi lấy danh sách người dùng",
    };
  }
};

const getUserByIDService = async (userId) => {
  try {
    const user = await db.User.findByPk(userId, {
      attributes: {
        exclude: ["password", "deleted_at"],
      },
      include: [
        {
          model: db.School,
          as: "school",
          attributes: ["id", "name", "type", "code"],
        },
        {
          model: db.ClassStudent,
          as: "classes",
          where: { status: "active" },
          require: false,
          include: [
            {
              model: db.Class,
              as: "class",
              attributes: ["id", "name", "grade"],
            },
          ],
        },
      ],
    });
    if (!user) {
      return { code: -1, message: "Không tìm thấy người dùng" };
    }
    return {
      code: 0,
      message: "Lấy thông tin người dùng thành công",
      data: { user },
    };
  } catch (error) {
    console.log("Error get user by id service:", error);
    return {
      code: -1,
      message: "Lỗi khi lấy thông tin người dùng",
    };
  }
};
const createUserService = async (data) => {
  try {
    const existingUser = await db.User.findOne({
      where: { email: data.email },
    });
    if (existingUser) {
      return {
        code: -1,
        message: "Email đã tồn tại, vui lòng sử dụng email khác",
      };
    }
    if (data.studentCode) {
      const existingStudentCode = await db.User.findOne({
        where: { student_code: data.studentCode },
      });
      if (!existingStudentCode) {
        return {
          code: -1,
          message: "Mã học sinh đã tồn tại",
        };
      }
    }
    if (data.teacherCode) {
      const existingTeacherCode = await db.User.findOne({
        where: { teacher_code: data.teacherCode },
      });
      if (existingTeacherCode) {
        return {
          code: -1,
          message: "Mã giáo viên đã tồn tại",
        };
      }
    }
    const hashedPassword = await bcrypt.hash(data.password, saltRounds);

    const newUser = await db.User.create({
      email: data.email,
      password: hashedPassword,
      full_name: data.fullName,
      role: data.role,
      school_id: data.schoolId,
      student_code: data.studentCode,
      teacher_code: data.teacherCode,
      phone_number: data.phoneNumber,
      date_of_birth: data.dateOfBirth,
      address: data.address,
      city: data.city,
      district: data.district,
      parent_name: data.parentName,
      parent_phone: data.parentPhone,
      is_active: true,
    });
    const responseUser = newUser.toJSON();
    delete responseUser.password;
    return {
      code: 0,
      message: "Tạo người dùng thành công",
      data: { user: responseUser },
    };
  } catch (error) {
    console.log("Error create user service:", error);
    return {
      code: -1,
      message: "Lỗi khi tạo người dùng",
    };
  }
};

const updateUserService = async (id, userData) => {
  try {
    const user = await db.User.findByPk(id);
    if (!user) {
      return {
        code: -1,
        message: "Không tìm thấy người dùng ",
      };
    }

    if (userData.email && userData.email !== user.email) {
      const existingEmail = await db.User.findOne({
        where: { email: userData.email },
      });
      if (existingEmail) {
        return {
          code: -1,
          message: "Email đã tồn tại",
        };
      }
    }
    const allowedFields = [
      "full_name",
      "phone_number",
      "date_of_birth",
      "address",
      "city",
      "district",
      "avatar",
      "bio",
      "parent_name",
      "parent_phone",
    ];
    allowedFields.forEach((field) => {
      if (!userData[field] !== undefined) {
        user[field] = userData[field];
      }
    });
    await user.save();
    const responseUser = user.JSON();
    delete responseUser.password;
    return {
      code: 0,
      message: "Cập nhật người dùng thành công",
      data: { user: responseUser },
    };
  } catch (error) {
    console.log("Error server update user service", error);
    return {
      code: -1,
      message: "Lỗi server khi cập nhật người dùng",
    };
  }
};

const deleteUser = async (userId) => {
  try {
    const user = await db.User.findByPk(userId);
    if (!user) {
      return {
        code: -1,
        message: "Không tìm thấy người dùng để xoá",
      };
    }
    await user.destroy();
    return {
      code: 0,
      message: "Xoá người dùng thành công ",
    };
  } catch (error) {
    console.log("Error service delete user", error);
    return {
      code: -1,
      message: "Lỗi server khi xoá người dùng",
    };
  }
};

const toggleUserStatusService = async (userId, active) => {
  try {
    const user = await db.User.findByPk(userId);
    if (!user) {
      return {
        code: -1,
        message: "Không tìm thấy người dùng",
      };
    }
    user.is_active = active;
    return {
      code: 0,
      message: active
        ? "Kích hoạt người dùng thành công"
        : "Vô hiệu hoá người dùng thành công",
      data: { user },
    };
  } catch (error) {
    console.log("Error toggle user status service", error);
    return {
      code: -1,
      message: "Lỗi server khi thay đổi trạng thái người dùng",
    };
  }
};
const getStudentsByClassIdService = async (classId) => {
  try {
    const studentsClass = await db.ClassStudent.findAll({
      where: { class_id: classId, status: "active" },
      include: [
        {
          model: db.User,
          as: "student",
          attributes: { exclude: ["password", "deleted_at"] },
        },
      ],
      order: [["role_number", "ASC"]],
    });
    const students = studentsClass.map((cs) => cs.student);
    return {
      code: 0,
      message: "Lấy danh sách học sinh theo lớp thành công!",
    };
  } catch (error) {}
};
const getTeachersBySchoolService = async (schoolId) => {
  try {
    const teachers = await db.User.findAll({
      where: {
        school_id: schoolId,
        role: "teacher",
        is_active: true,
      },
      attributes: { exclude: ["password", "deleted_at"] },
      order: [["full_name", "ASC"]],
    });

    return {
      code: 0,
      message: "Lấy danh sách giáo viên thành công",
      data: { teachers },
    };
  } catch (error) {
    console.log("Error get teachers by school service:", error);
    return {
      code: -1,
      message: "Lỗi khi lấy danh sách giáo viên",
    };
  }
};
const assignStudentToClassService = async (studentId, classId, rollNumber) => {
  try {
    const student = await db.User.findByPk(studentId);
    if (!student || student.role !== "student") {
      return {
        code: -1,
        message: "Học sinh không tồn tại",
      };
    }

    const classInfo = await db.Class.findByPk(classId);
    if (!classInfo) {
      return {
        code: -1,
        message: "Lớp học không tồn tại",
      };
    }

    const existing = await db.ClassStudent.findOne({
      where: {
        student_id: studentId,
        class_id: classId,
        status: "active",
      },
    });

    if (existing) {
      return {
        code: -1,
        message: "Học sinh đã có trong lớp này",
      };
    }

    if (classInfo.current_students >= classInfo.max_students) {
      return {
        code: -1,
        message: "Lớp đã đầy",
      };
    }

    const classStudent = await db.ClassStudent.create({
      student_id: studentId,
      class_id: classId,
      roll_number: rollNumber,
      status: "active",
    });

    await classInfo.increment("current_students");

    return {
      code: 0,
      message: "Thêm học sinh vào lớp thành công",
      data: { classStudent },
    };
  } catch (error) {
    console.log("Error assign student to class service:", error);
    return {
      code: -1,
      message: "Lỗi khi thêm học sinh vào lớp",
    };
  }
};

const removeStudentFromClassService = async (studentId, classId) => {
  try {
    const classStudent = await db.ClassStudent.findOne({
      where: {
        student_id: studentId,
        class_id: classId,
        status: "active",
      },
    });

    if (!classStudent) {
      return {
        code: -1,
        message: "Không tìm thấy học sinh trong lớp",
      };
    }

    classStudent.status = "transferred";
    classStudent.left_at = new Date();
    await classStudent.save();

    const classInfo = await db.Class.findByPk(classId);
    await classInfo.decrement("current_students");

    return {
      code: 0,
      message: "Xóa học sinh khỏi lớp thành công",
    };
  } catch (error) {
    console.log("Error remove student from class service:", error);
    return {
      code: -1,
      message: "Lỗi khi xóa học sinh khỏi lớp",
    };
  }
};
module.exports = {
  getAllUserService,
  assignStudentToClassService,
  getUserByIDService,
  updateUserService,
  getTeachersBySchoolService,
  removeStudentFromClassService,
};
