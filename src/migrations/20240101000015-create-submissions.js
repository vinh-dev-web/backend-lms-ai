// migrations/20240101000015-create-submissions.js
"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("submissions", {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      exercise_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "exercises",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      student_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      answers: {
        type: Sequelize.JSON,
        allowNull: false,
      },
      score: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true,
      },
      max_score: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: false,
      },
      percentage: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true,
      },
      status: {
        type: Sequelize.ENUM("submitted", "graded", "pending_review"),
        allowNull: false,
        defaultValue: "submitted",
      },
      submitted_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
      graded_at: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      graded_by: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "SET NULL",
      },
      is_auto_graded: {
        type: Sequelize.BOOLEAN,
        defaultValue: true,
      },
      feedback: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      ai_feedback: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      time_spent_minutes: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      attempt_number: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 1,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
    });

    await queryInterface.addIndex("submissions", ["exercise_id"]);
    await queryInterface.addIndex("submissions", ["student_id"]);
    await queryInterface.addIndex("submissions", ["status"]);
    await queryInterface.addIndex("submissions", ["graded_by"]);
    await queryInterface.addIndex(
      "submissions",
      ["exercise_id", "student_id", "attempt_number"],
      {
        unique: true,
        name: "unique_submission_attempt",
      }
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("submissions");
  },
};
