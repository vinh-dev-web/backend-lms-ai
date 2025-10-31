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
    const {
      page,
      limit,
      search = "",
      role = "",
      sortBy = "created_at",
      sortOrder = "DESC",
    } = query;

    const offset = (page - 1) * limit;

    const whereCondition = {};

    if (search) {
      whereCondition[Op.or] = [
        {
          fullName: { [Op.like]: `%${search}%` },
        },
        {
          email: { [Op.like]: `%${search}%` },
        },
        {
          phone_number: { [Op.like]: `%${search}%` },
        },
      ];
    }
    if (role) {
      whereCondition.role = role;
    }

    const { count, rows } = await db.User.findAndCountAll({
      where: whereCondition,
      include: [
        {
          model: db.UserAddress,
          as: "addresses",
          where: { is_default: true },
          required: false,
        },
      ],
      order: [[sortBy, sortOrder.toUpperCase()]],
      limit: parseInt(limit),
      offset: parseInt(offset),
      attributes: { exclude: ["password"] },
    });

    return {
      code: 0,
      message: "Lấy danh sách khách hàng thành công",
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
      message: "Lỗi server khi lấy danh sách khách hàng",
    };
  }
};

const getUserByIDService = async (id) => {
  try {
    const user = await db.User.findByPk(id, {
      include: [
        {
          model: db.UserAddress,
          as: "addresses",
          order: [
            ["is_default", "DESC"],
            ["created_at", "DESC"],
          ],
        },
      ],
      attributes: { exclude: ["password"] },
    });
    if (!user) {
      return {
        code: -1,
        message: "Không tìm thấy khách hàng",
      };
    }

    return {
      code: 0,
      message: "Lấy thông tin khách hàng thành công",
      data: user,
    };
  } catch (error) {
    console.log("Error get user by id", error);
    return {
      code: -1,
      message: "Lỗi server khi lấy thông tin chi tiết khách hàng",
    };
  }
};
const addNewUserService = async (userData) => {
  try {
    const { fullName, email, password, phone_number, role, avatar } = userData;
    console.log("userData", userData);

    if (!fullName || !email || !password) {
      return {
        code: -1,
        message: "Vui lòng cung cấp các thông tin quan trọng",
      };
    }

    //Check email đã tồn tại chưa
    const existingUser = await db.User.findOne({
      where: { email },
    });
    if (existingUser) {
      return {
        code: -2,
        message: "Email đã tồn tại, vui lòng sử dụng email khác",
      };
    }
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    let avatarPath = null;
    if (avatar && avatar.startsWith("data:image")) {
      try {
        // Tạo tên file từ email hoặc fullName
        const sanitizedName = (email || fullName)
          .toLowerCase()
          .replace(/[^a-z0-9]/g, "-")
          .substring(0, 20);
        avatarPath = await saveImageBase64(
          avatar,
          `avatar-${sanitizedName}.jpg`
        );
      } catch (error) {
        console.error("Error saving avatar:", error);
        // Tiếp tục tạo user mà không có avatar
      }
    }

    const newUser = await db.User.create({
      fullName,
      email,
      password: hashedPassword,
      phone_number,
      role,
      avatar: avatarPath,
    });

    const userResponse = {
      id: newUser.id,
      fullName: newUser.fullName,
      email: newUser.email,
      phone_number: newUser.phone_number,
      role: newUser.role,
      avatar: newUser.avatar,
      created_at: newUser.created_at,
      updated_at: newUser.updated_at,
    };

    return {
      code: 0,
      message: "Tạo khách hàng thành công",
      data: userResponse,
    };
  } catch (error) {
    console.log("Error create user", error);
    return {
      code: -1,
      message: "Lỗi server khi tạo khách hàng khách hàng",
    };
  }
};

const updateUserService = async (id, userData) => {
  try {
    const { fullName, email, phone_number, role, avatar, password } = userData;

    const user = await db.User.findByPk(id);
    if (!user) {
      return {
        code: -1,
        message: "Không tìm thấy khách hàng",
      };
    }

    //Check email trùng lặp

    if (email && email !== user.email) {
      const existingUser = await db.User.findOne({
        where: { email, id: { [Op.ne]: id } },
      });

      if (existingUser) {
        return {
          code: -2,
          message: "Email đã được sử dụng bởi người khác",
        };
      }
    }

    const updateData = {};
    if (fullName !== undefined) updateData.fullName = fullName;
    if (email !== undefined) updateData.email = email;
    if (phone_number !== undefined) updateData.phone_number = phone_number;
    if (role !== undefined) updateData.role = role;
    if (avatar !== undefined) {
      if (avatar && avatar.startsWith("data:image")) {
        try {
          // Xóa avatar cũ nếu có
          if (user.avatar) {
            deleteOldAvatar(user.avatar);
          }

          // Lưu avatar mới
          const sanitizedName = (
            email ||
            user.email ||
            fullName ||
            user.fullName
          )
            .toLowerCase()
            .replace(/[^a-z0-9]/g, "-")
            .substring(0, 20);

          const newAvatarPath = await saveImageBase64(
            avatar,
            `avatar-${sanitizedName}.jpg`
          );
          updateData.avatar = newAvatarPath;
        } catch (error) {
          console.error("Error updating avatar:", error);
          // Không cập nhật avatar nếu có lỗi
        }
      } else if (avatar === null || avatar === "") {
        // Xóa avatar nếu được set thành null hoặc empty
        if (user.avatar) {
          deleteOldAvatar(user.avatar);
        }
        updateData.avatar = null;
      } else {
        // Giữ nguyên nếu avatar là đường dẫn hiện tại
        updateData.avatar = avatar;
      }
    }

    if (password) {
      updateData.password = await bcrypt.hash(password, saltRounds);
    }
    await db.User.update(updateData, {
      where: { id },
    });

    //Lấy tt user

    const updatedUser = await db.User.findByPk(id, {
      attributes: { exclude: ["password"] },
    });

    return {
      code: 0,
      message: "Cập nhật khách hàng thành công",
      data: updatedUser,
    };
  } catch (error) {
    console.log("Error server update user service", error);
    return {
      code: -1,
      message: "Lỗi server khi cập nhật khách hàng",
    };
  }
};

const softDeleteUserService = async (id) => {
  try {
    const user = await db.User.findByPk(id);
    if (!user) {
      return {
        code: -1,
        message: "Không tìm thấy khách hàng để xoá",
      };
    }
    await user.destroy();

    return {
      code: 0,
      message: "Xoá khách hàng thành công",
    };
  } catch (error) {
    console.log("Error server soft delete user service", error);
    return {
      code: -1,
      message: "Lỗi server khi xoá khách hàng",
    };
  }
};
const hardDeleteUserService = async (id) => {
  try {
    const user = await db.User.findByPk(id, { paranoid: false });
    if (!user) {
      return {
        code: -1,
        message: "Không tìm thấy khách hàng để xoá",
      };
    }
    if (user.avatar) {
      deleteOldAvatar(user.avatar);
    }
    await user.destroy({ force: true });

    return {
      code: 0,
      message: "Xoá vĩnh viễn khách hàng thành công",
    };
  } catch (error) {
    console.log("Error server hard delete user service", error);
    return {
      code: -1,
      message: "Lỗi server khi xoá vĩnh viễn khách hàng",
    };
  }
};
const restoreUserService = async (id) => {
  try {
    console.log("id", id);
    const user = await db.User.findByPk(id, { paranoid: false });
    console.log("user to restore", user);

    if (!user) {
      return {
        code: -1,
        message: "Không tìm thấy khách hàng để khôi phục",
      };
    }
    if (!user.deleted_at) {
      return {
        code: -2,
        message: "Khách hàng này chưa bị xoá",
      };
    }
    await user.restore();

    return {
      code: 0,
      message: "Khôi phục khách hàng thành công",
      data: await db.User.findByPk(id, {
        attributes: { exclude: ["password"] },
      }),
    };
  } catch (error) {
    console.log("Error server restore user service", error);
    return {
      code: -1,
      message: "Lỗi server khi khôi phục khách hàng",
    };
  }
};

const getUserSoftDeletedService = async (query) => {
  try {
    const {
      page,
      limit,
      search = "",
      role = "",
      sortBy = "deleted_at",
      sortOrder = "DESC",
    } = query;
    console.log("check query", query);

    const offset = (page - 1) * limit;

    const whereCondition = {
      deleted_at: { [Op.not]: null },
    };

    if (search) {
      whereCondition[Op.or] = [
        {
          fullName: { [Op.like]: `%${search}%` },
        },
        {
          email: { [Op.like]: `%${search}%` },
        },
        {
          phone_number: { [Op.like]: `%${search}%` },
        },
      ];
    }
    if (role) {
      whereCondition.role = role;
    }

    const { count, rows } = await db.User.findAndCountAll({
      where: whereCondition,
      include: [
        {
          model: db.UserAddress,
          as: "addresses",
          where: { is_default: true },
          required: false,
        },
      ],
      order: [[sortBy, sortOrder.toUpperCase()]],
      limit: parseInt(limit),
      offset: parseInt(offset),
      attributes: { exclude: ["password"] },
      paranoid: false,
    });

    return {
      code: 0,
      message: "Lấy danh sách khách hàng đã xoá thành công",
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
      message: "Lỗi server khi lấy danh sách khách hàng đã xoá",
    };
  }
};

const bulkHardDeleteUserService = async (userIds) => {
  try {
    if (!userIds || !Array.isArray(userIds) || userIds.length === 0) {
      return {
        code: -1,
        message: "Vui lòng cung cấp danh sách ID người dùng cần xóa",
      };
    }

    const validUserIds = userIds.filter((id) => id && !isNaN(id));

    if (validUserIds.length === 0) {
      return {
        code: -1,
        message: "Không có ID hợp lệ để xóa",
      };
    }

    const usersToDelete = await db.User.findAll({
      where: {
        id: {
          [Op.in]: validUserIds,
        },
      },
      paranoid: false, // Bao gồm cả user đã bị soft delete
      attributes: ["id", "fullName", "email", "avatar"],
    });

    if (usersToDelete.length === 0) {
      return {
        code: -1,
        message: "Không tìm thấy người dùng nào để xóa",
      };
    }

    const deleteResults = {
      successful: [],
      failed: [],
    };

    for (const user of usersToDelete) {
      try {
        if (user.avatar) {
          deleteOldAvatar(user.avatar);
        }

        // Xóa vĩnh viễn user
        await user.destroy({ force: true });

        deleteResults.successful.push({
          id: user.id,
          name: user.fullName,
          email: user.email,
        });
      } catch (error) {
        console.error(`Error deleting user ${user.id}:`, error);
        deleteResults.failed.push({
          id: user.id,
          name: user.fullName,
          email: user.email,
          error: error.message,
        });
      }
    }

    const totalRequested = validUserIds.length;
    const totalFound = usersToDelete.length;
    const totalDeleted = deleteResults.successful.length;
    const totalFailed = deleteResults.failed.length;

    return {
      code: 0,
      message: `Xóa vĩnh viễn thành công ${totalDeleted}/${totalFound} người dùng`,
      data: {
        summary: {
          totalRequested,
          totalFound,
          totalDeleted,
          totalFailed,
          notFound: totalRequested - totalFound,
        },
        results: deleteResults,
      },
    };
  } catch (error) {
    console.error("Error in bulk hard delete user service:", error);
    return {
      code: -1,
      message: "Lỗi server khi xóa vĩnh viễn nhiều người dùng",
    };
  }
};
module.exports = {
  getAllUserService,
  addNewUserService,
  getUserByIDService,
  updateUserService,
  softDeleteUserService,
  hardDeleteUserService,
  restoreUserService,
  getUserSoftDeletedService,
  bulkHardDeleteUserService,
};
