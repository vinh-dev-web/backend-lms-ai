// migrations/20240101000014-create-questions.js
"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("questions", {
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
      question_text: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      question_type: {
        type: Sequelize.ENUM(
          "multiple_choice",
          "true_false",
          "fill_blank",
          "essay"
        ),
        allowNull: false,
      },
      options: {
        type: Sequelize.JSON,
        allowNull: true,
        comment: "Array of answer options for MCQ",
      },
      correct_answer: {
        type: Sequelize.JSON,
        allowNull: true,
      },
      points: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: false,
        defaultValue: 1.0,
      },
      explanation: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      order_index: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      difficulty_level: {
        type: Sequelize.ENUM("easy", "medium", "hard"),
        allowNull: false,
        defaultValue: "medium",
      },
      is_ai_generated: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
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

    await queryInterface.addIndex("questions", ["exercise_id"]);
    await queryInterface.addIndex("questions", ["question_type"]);
    await queryInterface.addIndex("questions", ["order_index"]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("questions");
  },
};
