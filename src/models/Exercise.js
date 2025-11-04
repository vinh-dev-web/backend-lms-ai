"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Exercise extends Model {
    static associate(models) {
      Exercise.belongsTo(models.Lesson, {
        foreignKey: "lesson_id",
        as: "lesson",
      });

      Exercise.belongsTo(models.User, {
        foreignKey: "created_by",
        as: "creator",
      });

      Exercise.hasMany(models.Question, {
        foreignKey: "exercise_id",
        as: "questions",
      });

      Exercise.hasMany(models.Submission, {
        foreignKey: "exercise_id",
        as: "submissions",
      });

      Exercise.hasMany(models.AI_Recommendation, {
        foreignKey: "related_exercise_id",
        as: "recommendations",
      });
    }
  }

  Exercise.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      lesson_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      created_by: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      title: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      description: DataTypes.TEXT,
      exercise_type: {
        type: DataTypes.ENUM(
          "multiple_choice",
          "fill_blank",
          "essay",
          "coding",
          "mixed"
        ),
        defaultValue: "multiple_choice",
      },
      difficulty_level: {
        type: DataTypes.ENUM("easy", "medium", "hard"),
        defaultValue: "medium",
      },
      time_limit_minutes: DataTypes.INTEGER,
      total_points: {
        type: DataTypes.DECIMAL(5, 2),
        defaultValue: 100.0,
      },
      pass_score: {
        type: DataTypes.DECIMAL(5, 2),
        defaultValue: 50.0,
      },
      is_ai_generated: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      ai_prompt: DataTypes.TEXT,
      deadline: DataTypes.DATE,
      is_published: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
    },
    {
      sequelize,
      modelName: "Exercise",
      tableName: "Exercises",
      underscored: true,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  return Exercise;
};
