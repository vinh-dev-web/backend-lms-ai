"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("classes", {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      name: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      code: {
        type: Sequelize.STRING(50),
        allowNull: false,
        unique: true,
      },
      grade_level: {
        type: Sequelize.ENUM("6", "7", "8", "9", "10", "11", "12"),
        allowNull: false,
      },
      school_year: {
        type: Sequelize.STRING(20),
        allowNull: false,
        comment: "e.g., 2024-2025",
      },
      homeroom_teacher_id: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "SET NULL",
      },
      total_students: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      status: {
        type: Sequelize.ENUM("active", "archived"),
        defaultValue: "active",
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

    await queryInterface.addIndex("classes", ["code"], { unique: true });
    await queryInterface.addIndex("classes", ["grade_level"]);
    await queryInterface.addIndex("classes", ["school_year"]);
    await queryInterface.addIndex("classes", ["status"]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("classes");
  },
};
