"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Class extends Model {
    static associate(models) {
      Class.belongsTo(models.User, {
        foreignKey: "homeroom_teacher_id",
        as: "homeroomTeacher",
      });

      Class.hasMany(models.Course, {
        foreignKey: "class_id",
        as: "courses",
      });

      Class.belongsToMany(models.User, {
        through: models.Class_Student,
        foreignKey: "class_id",
        otherKey: "student_id",
        as: "students",
      });
    }
  }

  Class.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      code: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true,
      },
      grade_level: {
        type: DataTypes.ENUM("6", "7", "8", "9", "10", "11", "12"),
        allowNull: false,
      },
      school_year: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      homeroom_teacher_id: {
        type: DataTypes.UUID,
        allowNull: true,
      },
      total_students: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      status: {
        type: DataTypes.ENUM("active", "archived"),
        defaultValue: "active",
      },
    },
    {
      sequelize,
      modelName: "Class",
      tableName: "classes",
      underscored: true,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  return Class;
};
