"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Lesson extends Model {
    static associate(models) {
      Lesson.belongsTo(models.Course, {
        foreignKey: "course_id",
        as: "course",
      });

      Lesson.hasMany(models.Lesson_Material, {
        foreignKey: "lesson_id",
        as: "materials",
      });

      Lesson.hasMany(models.Exercise, {
        foreignKey: "lesson_id",
        as: "exercises",
      });

      Lesson.hasMany(models.Comment, {
        foreignKey: "lesson_id",
        as: "comments",
      });

      Lesson.hasMany(models.Progress_Tracking, {
        foreignKey: "lesson_id",
        as: "progressRecords",
      });

      Lesson.hasMany(models.AI_Recommendation, {
        foreignKey: "related_lesson_id",
        as: "recommendations",
      });
    }
  }

  Lesson.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      course_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      title: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      slug: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      order_index: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      content: DataTypes.TEXT,
      video_url: DataTypes.TEXT,
      duration_minutes: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      is_preview: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
    },
    {
      sequelize,
      modelName: "Lesson",
      tableName: "Lessons",
      underscored: true,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  return Lesson;
};
