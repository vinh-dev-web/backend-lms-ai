"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Teacher_Profile extends Model {
    static associate(models) {
      Teacher_Profile.belongsTo(models.User, {
        foreignKey: "user_id",
        as: "user",
      });
    }
  }

  Teacher_Profile.init(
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
      teacher_code: {
        type: DataTypes.STRING(50),
        allowNull: true,
        unique: true,
      },
      specialization: {
        type: DataTypes.JSON,
        allowNull: true,
      },
      education_level: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      years_experience: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
      },
      bio: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      rating: {
        type: DataTypes.DECIMAL(2, 1),
        allowNull: true,
        defaultValue: 0.0,
      },
      total_students: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
    },
    {
      sequelize,
      modelName: "Teacher_Profile",
      tableName: "teacher_profiles",
      underscored: true,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  return Teacher_Profile;
};
