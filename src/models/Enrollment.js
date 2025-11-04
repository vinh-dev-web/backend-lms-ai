"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Enrollment extends Model {
    static associate(models) {
      Enrollment.belongsTo(models.Course, {
        foreignKey: "course_id",
        as: "course",
      });

      Enrollment.belongsTo(models.User, {
        foreignKey: "student_id",
        as: "student",
      });
    }

    // Instance methods
    async updateProgress() {
      const totalLessons = await sequelize.models.Lesson.count({
        where: { course_id: this.course_id },
      });

      const completedLessons = await sequelize.models.Progress_Tracking.count({
        where: {
          student_id: this.student_id,
          course_id: this.course_id,
          status: "completed",
        },
      });

      this.progress_percentage =
        totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;

      if (this.progress_percentage >= 100) {
        this.status = "completed";
        this.completed_at = new Date();
      }

      await this.save();
      return this;
    }
  }

  Enrollment.init(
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
      student_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      enrolled_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      status: {
        type: DataTypes.ENUM("active", "completed", "dropped"),
        defaultValue: "active",
      },
      progress_percentage: {
        type: DataTypes.DECIMAL(5, 2),
        defaultValue: 0.0,
      },
      last_accessed_at: DataTypes.DATE,
      completed_at: DataTypes.DATE,
      certificate_url: DataTypes.TEXT,
    },
    {
      sequelize,
      modelName: "Enrollment",
      tableName: "Enrollments",
      underscored: true,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
      indexes: [
        {
          unique: true,
          fields: ["course_id", "student_id"],
        },
      ],
    }
  );

  return Enrollment;
};
