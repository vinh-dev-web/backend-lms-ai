const db = require("../models");
const { Op } = require("sequelize");

const getAllSchoolsService = async (filters = {}) => {
  try {
    const { page = 1, limit = 10, type, search, isActive } = filters;
    const offset = (page - 1) * limit;

    const where = {};
    if (type) where.type = type;
    if (isActive !== undefined) where.is_active = isActive;
    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { code: { [Op.like]: `%${search}%` } },
      ];
    }

    const { count, rows } = await db.School.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset,
      order: [["created_at", "DESC"]],
    });

    return {
      code: 0,
      message: "Lấy danh sách trường thành công",
      data: {
        schools: rows,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(count / limit),
          totalItems: count,
        },
      },
    };
  } catch (error) {
    console.log("Error get all schools service:", error);
    return {
      code: -1,
      message: "Lỗi khi lấy danh sách trường",
    };
  }
};

const getSchoolByIdService = async (schoolId) => {
  try {
    const school = await db.School.findByPk(schoolId, {
      include: [
        {
          model: db.AcademicYear,
          as: "academicYears",
          order: [["start_date", "DESC"]],
          limit: 3,
        },
      ],
    });

    if (!school) {
      return {
        code: -1,
        message: "Không tìm thấy trường học",
      };
    }

    // Get statistics
    const [totalStudents, totalTeachers, totalClasses] = await Promise.all([
      db.User.count({
        where: { school_id: schoolId, role: "student", is_active: true },
      }),
      db.User.count({
        where: { school_id: schoolId, role: "teacher", is_active: true },
      }),
      db.Class.count({
        where: { school_id: schoolId, is_active: true },
      }),
    ]);

    const schoolData = school.toJSON();
    schoolData.statistics = {
      totalStudents,
      totalTeachers,
      totalClasses,
    };

    return {
      code: 0,
      message: "Lấy thông tin trường thành công",
      data: { school: schoolData },
    };
  } catch (error) {
    console.log("Error get school by id service:", error);
    return {
      code: -1,
      message: "Lỗi khi lấy thông tin trường",
    };
  }
};

const createSchoolService = async (data) => {
  try {
    const { name, code, type, address, phone, email, principal, logo } = data;

    // Check code exists
    const existing = await db.School.findOne({ where: { code } });
    if (existing) {
      return {
        code: -1,
        message: "Mã trường đã tồn tại",
      };
    }

    const school = await db.School.create({
      name,
      code,
      type,
      address,
      phone,
      email,
      principal,
      logo,
      is_active: true,
    });

    return {
      code: 0,
      message: "Tạo trường thành công",
      data: { school },
    };
  } catch (error) {
    console.log("Error create school service:", error);
    return {
      code: -1,
      message: "Lỗi khi tạo trường",
    };
  }
};

const updateSchoolService = async (schoolId, data) => {
  try {
    const school = await db.School.findByPk(schoolId);

    if (!school) {
      return {
        code: -1,
        message: "Không tìm thấy trường học",
      };
    }

    // Check code if changed
    if (data.code && data.code !== school.code) {
      const existing = await db.School.findOne({ where: { code: data.code } });
      if (existing) {
        return {
          code: -1,
          message: "Mã trường đã tồn tại",
        };
      }
    }

    await school.update(data);

    return {
      code: 0,
      message: "Cập nhật trường thành công",
      data: { school },
    };
  } catch (error) {
    console.log("Error update school service:", error);
    return {
      code: -1,
      message: "Lỗi khi cập nhật trường",
    };
  }
};

const deleteSchoolService = async (schoolId) => {
  try {
    const school = await db.School.findByPk(schoolId);

    if (!school) {
      return {
        code: -1,
        message: "Không tìm thấy trường học",
      };
    }

    // Check if has users
    const userCount = await db.User.count({ where: { school_id: schoolId } });
    if (userCount > 0) {
      return {
        code: -1,
        message: "Không thể xóa trường đang có người dùng",
      };
    }

    await school.destroy();

    return {
      code: 0,
      message: "Xóa trường thành công",
    };
  } catch (error) {
    console.log("Error delete school service:", error);
    return {
      code: -1,
      message: "Lỗi khi xóa trường",
    };
  }
};

module.exports = {
  getAllSchoolsService,
  getSchoolByIdService,
  createSchoolService,
  updateSchoolService,
  deleteSchoolService,
};
