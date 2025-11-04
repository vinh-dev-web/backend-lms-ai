"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Semester extends Model {
    static associate(models) {
      Semester.hasMany(models.Course, {
        foreignKey: "semester_id",
        as: "courses",
      });
    }
  }

  Semester.init(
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
      school_year: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      semester_number: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      start_date: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      end_date: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      is_current: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      status: {
        type: DataTypes.ENUM("upcoming", "active", "completed"),
        defaultValue: "upcoming",
      },
    },
    {
      sequelize,
      modelName: "Semester",
      tableName: "semesters",
      underscored: true,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  return Semester;
};
