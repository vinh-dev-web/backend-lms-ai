// migrations/20240101000013-create-exercises.js
"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("exercises", {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      lesson_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "lessons",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      created_by: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "RESTRICT",
      },
      title: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      exercise_type: {
        type: Sequelize.ENUM(
          "multiple_choice",
          "fill_blank",
          "essay",
          "coding",
          "mixed"
        ),
        allowNull: false,
        defaultValue: "multiple_choice",
      },
      difficulty_level: {
        type: Sequelize.ENUM("easy", "medium", "hard"),
        allowNull: false,
        defaultValue: "medium",
      },
      time_limit_minutes: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      total_points: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: false,
        defaultValue: 100.0,
      },
      pass_score: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: false,
        defaultValue: 50.0,
      },
      is_ai_generated: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      ai_prompt: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      deadline: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      is_published: {
        type: Sequelize.BOOLEAN,
        defaultValue: true,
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

    await queryInterface.addIndex("exercises", ["lesson_id"]);
    await queryInterface.addIndex("exercises", ["created_by"]);
    await queryInterface.addIndex("exercises", ["exercise_type"]);
    await queryInterface.addIndex("exercises", ["difficulty_level"]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("exercises");
  },
};
