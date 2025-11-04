"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Course extends Model {
    static associate(models) {
      Course.belongsTo(models.Subject, {
        foreignKey: "subject_id",
        as: "subject",
      });

      Course.belongsTo(models.User, {
        foreignKey: "teacher_id",
        as: "teacher",
      });

      Course.belongsTo(models.Class, {
        foreignKey: "class_id",
        as: "class",
      });

      Course.belongsTo(models.Semester, {
        foreignKey: "semester_id",
        as: "semester",
      });

      Course.hasMany(models.Lesson, {
        foreignKey: "course_id",
        as: "lessons",
      });

      Course.hasMany(models.Enrollment, {
        foreignKey: "course_id",
        as: "enrollments",
      });

      Course.hasMany(models.Progress_Tracking, {
        foreignKey: "course_id",
        as: "progressRecords",
      });
    }

    async updateTotalLessons() {
      const count = await sequelize.models.Lesson.count({
        where: { course_id: this.id },
      });
      this.total_lessons = count;
      await this.save();
    }

    async updateTotalStudents() {
      const count = await sequelize.models.Enrollment.count({
        where: {
          course_id: this.id,
          status: "active",
        },
      });
      this.total_students = count;
      await this.save();
    }
  }

  Course.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      subject_id: {
        type: DataTypes.UUID,
        allowNull: true,
      },
      class_id: {
        type: DataTypes.UUID,
        allowNull: true,
      },
      semester_id: {
        type: DataTypes.UUID,
        allowNull: true,
      },
      teacher_id: {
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
        unique: true,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      thumbnail_url: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM("draft", "published", "archived"),
        allowNull: false,
        defaultValue: "draft",
      },
      difficulty_level: {
        type: DataTypes.ENUM("easy", "medium", "hard"),
        allowNull: false,
        defaultValue: "medium",
      },
      total_lessons: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      total_students: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      is_published: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      published_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "Course",
      tableName: "courses",
      underscored: true,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  return Course;
};
