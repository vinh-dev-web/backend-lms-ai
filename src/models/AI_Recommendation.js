"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class AI_Recommendation extends Model {
    static associate(models) {
      AI_Recommendation.belongsTo(models.User, {
        foreignKey: "student_id",
        as: "student",
      });

      AI_Recommendation.belongsTo(models.Lesson, {
        foreignKey: "related_lesson_id",
        as: "relatedLesson",
      });

      AI_Recommendation.belongsTo(models.Exercise, {
        foreignKey: "related_exercise_id",
        as: "relatedExercise",
      });
    }

    // Static methods
    static async createRecommendation(studentId, type, content, options = {}) {
      return await this.create({
        student_id: studentId,
        recommendation_type: type,
        content,
        reason: options.reason,
        related_lesson_id: options.lessonId,
        related_exercise_id: options.exerciseId,
        priority: options.priority || "medium",
        ai_model_used: options.modelUsed,
        confidence_score: options.confidence,
        expires_at:
          options.expiresAt || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      });
    }
  }

  AI_Recommendation.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      student_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      recommendation_type: {
        type: DataTypes.ENUM(
          "review_lesson",
          "practice_more",
          "next_topic",
          "weak_area"
        ),
        allowNull: false,
      },
      content: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      reason: DataTypes.TEXT,
      related_lesson_id: DataTypes.UUID,
      related_exercise_id: DataTypes.UUID,
      priority: {
        type: DataTypes.ENUM("low", "medium", "high"),
        defaultValue: "medium",
      },
      status: {
        type: DataTypes.ENUM("pending", "accepted", "dismissed"),
        defaultValue: "pending",
      },
      ai_model_used: DataTypes.STRING(50),
      confidence_score: DataTypes.DECIMAL(3, 2),
      expires_at: DataTypes.DATE,
    },
    {
      sequelize,
      modelName: "AI_Recommendation",
      tableName: "AI_Recommendations",
      underscored: true,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: false,
    }
  );

  return AI_Recommendation;
};
