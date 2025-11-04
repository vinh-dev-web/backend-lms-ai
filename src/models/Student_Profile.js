"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Student_Profile extends Model {
    static associate(models) {
      Student_Profile.belongsTo(models.User, {
        foreignKey: "user_id",
        as: "user",
      });
    }
  }

  Student_Profile.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      user_id: {
        type: DataTypes.UUID,
        allowNull: false,
        unique: true,
      },
      student_code: {
        type: DataTypes.STRING(50),
        allowNull: true,
        unique: true,
      },
      grade_level: {
        type: DataTypes.ENUM("6", "7", "8", "9", "10", "11", "12"),
        allowNull: true,
      },
      school_name: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      parent_name: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      parent_phone: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      parent_email: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      learning_style: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      gpa: {
        type: DataTypes.DECIMAL(3, 2),
        allowNull: true,
        defaultValue: 0.0,
      },
    },
    {
      sequelize,
      modelName: "Student_Profile",
      tableName: "student_profiles",
      underscored: true,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  return Student_Profile;
};
