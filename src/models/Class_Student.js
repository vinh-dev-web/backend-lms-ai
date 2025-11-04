"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Class_Student extends Model {
    static associate(models) {
      Class_Student.belongsTo(models.Class, {
        foreignKey: "class_id",
        as: "class",
      });

      Class_Student.belongsTo(models.User, {
        foreignKey: "student_id",
        as: "student",
      });
    }
  }

  Class_Student.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      class_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      student_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      joined_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
      status: {
        type: DataTypes.ENUM("active", "transferred", "graduated"),
        defaultValue: "active",
      },
    },
    {
      sequelize,
      modelName: "Class_Student",
      tableName: "class_students",
      underscored: true,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  return Class_Student;
};
