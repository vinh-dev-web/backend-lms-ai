"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("student_profiles", {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      user_id: {
        type: Sequelize.UUID,
        allowNull: false,
        unique: true,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      student_code: {
        type: Sequelize.STRING(50),
        allowNull: true,
        unique: true,
      },
      grade_level: {
        type: Sequelize.ENUM("6", "7", "8", "9", "10", "11", "12"),
        allowNull: true,
      },
      school_name: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      parent_name: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      parent_phone: {
        type: Sequelize.STRING(20),
        allowNull: true,
      },
      parent_email: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      learning_style: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
      gpa: {
        type: Sequelize.DECIMAL(3, 2),
        allowNull: true,
        defaultValue: 0.0,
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

    await queryInterface.addIndex("student_profiles", ["user_id"]);
    await queryInterface.addIndex("student_profiles", ["student_code"]);
    await queryInterface.addIndex("student_profiles", ["grade_level"]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("student_profiles");
  },
};
