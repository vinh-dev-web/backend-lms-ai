"use strict";
const { Model } = require("sequelize");
const bcrypt = require("bcryptjs");

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      // 1-1 với Student_Profile
      User.hasOne(models.Student_Profile, {
        foreignKey: "user_id",
        as: "studentProfile",
      });

      // 1-1 với Teacher_Profile
      User.hasOne(models.Teacher_Profile, {
        foreignKey: "user_id",
        as: "teacherProfile",
      });

      // 1-n: Teacher tạo nhiều Course
      User.hasMany(models.Course, {
        foreignKey: "teacher_id",
        as: "createdCourses",
      });

      // 1-n: Student có nhiều Enrollment
      User.hasMany(models.Enrollment, {
        foreignKey: "student_id",
        as: "enrollments",
      });

      // 1-n: User có nhiều Submission
      User.hasMany(models.Submission, {
        foreignKey: "student_id",
        as: "submissions",
      });

      // 1-n: User có nhiều Comment
      User.hasMany(models.Comment, {
        foreignKey: "user_id",
        as: "comments",
      });

      // 1-n: User có nhiều AI_Recommendation
      User.hasMany(models.AI_Recommendation, {
        foreignKey: "student_id",
        as: "recommendations",
      });

      // 1-n: User có nhiều AI_Log
      User.hasMany(models.AI_Log, {
        foreignKey: "user_id",
        as: "aiLogs",
      });

      // 1-n: User có nhiều Notification
      User.hasMany(models.Notification, {
        foreignKey: "user_id",
        as: "notifications",
      });

      // n-n: User <-> Achievement qua User_Achievement
      User.belongsToMany(models.Achievement, {
        through: models.User_Achievement,
        foreignKey: "user_id",
        otherKey: "achievement_id",
        as: "achievements",
      });

      // 1-n: User có nhiều Progress_Tracking
      User.hasMany(models.Progress_Tracking, {
        foreignKey: "student_id",
        as: "progressRecords",
      });
    }

    // Instance methods
    async validatePassword(password) {
      return await bcrypt.compare(password, this.password_hash);
    }

    toSafeObject() {
      const { password_hash, ...safeUser } = this.toJSON();
      return safeUser;
    }
  }

  User.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      email: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true,
        },
      },
      password_hash: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      full_name: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      role: {
        type: DataTypes.ENUM("student", "teacher", "admin"),
        allowNull: false,
        defaultValue: "student",
      },
      avatar_url: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      phone: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      date_of_birth: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      gender: {
        type: DataTypes.ENUM("male", "female", "other"),
        allowNull: true,
      },
      address: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM("active", "inactive", "banned"),
        defaultValue: "active",
      },
    },
    {
      sequelize,
      modelName: "User",
      tableName: "users",
      underscored: true,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
      hooks: {
        beforeCreate: async (user) => {
          if (user.password_hash && !user.password_hash.startsWith("$2b$")) {
            user.password_hash = await bcrypt.hash(user.password_hash, 10);
          }
        },
        beforeUpdate: async (user) => {
          if (
            user.changed("password_hash") &&
            !user.password_hash.startsWith("$2b$")
          ) {
            user.password_hash = await bcrypt.hash(user.password_hash, 10);
          }
        },
      },
    }
  );

  return User;
};
