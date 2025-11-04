"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Submission extends Model {
    static associate(models) {
      Submission.belongsTo(models.Exercise, {
        foreignKey: "exercise_id",
        as: "exercise",
      });

      Submission.belongsTo(models.User, {
        foreignKey: "student_id",
        as: "student",
      });

      Submission.belongsTo(models.User, {
        foreignKey: "graded_by",
        as: "grader",
      });
    }

    // Instance methods
    async autoGrade() {
      const questions = await sequelize.models.Question.findAll({
        where: { exercise_id: this.exercise_id },
      });

      let totalScore = 0;
      for (const question of questions) {
        const studentAnswer = this.answers[question.id];
        if (studentAnswer === question.correct_answer) {
          totalScore += parseFloat(question.points);
        }
      }

      this.score = totalScore;
      this.percentage = (totalScore / this.max_score) * 100;
      this.status = "graded";
      this.graded_at = new Date();
      this.is_auto_graded = true;

      await this.save();
      return this;
    }
  }

  Submission.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      exercise_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      student_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      answers: {
        type: DataTypes.JSONB,
        allowNull: false,
      },
      score: DataTypes.DECIMAL(5, 2),
      max_score: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: false,
      },
      percentage: DataTypes.DECIMAL(5, 2),
      status: {
        type: DataTypes.ENUM("submitted", "graded", "pending_review"),
        defaultValue: "submitted",
      },
      submitted_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      graded_at: DataTypes.DATE,
      graded_by: DataTypes.UUID,
      is_auto_graded: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
      feedback: DataTypes.TEXT,
      ai_feedback: DataTypes.TEXT,
      time_spent_minutes: DataTypes.INTEGER,
      attempt_number: {
        type: DataTypes.INTEGER,
        defaultValue: 1,
      },
    },
    {
      sequelize,
      modelName: "Submission",
      tableName: "Submissions",
      underscored: true,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  return Submission;
};
