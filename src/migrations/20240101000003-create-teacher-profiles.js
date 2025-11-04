"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("teacher_profiles", {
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
      teacher_code: {
        type: Sequelize.STRING(50),
        allowNull: true,
        unique: true,
      },
      specialization: {
        type: Sequelize.JSON,
        allowNull: true,
        comment: "Array of subjects",
      },
      education_level: {
        type: Sequelize.STRING(100),
        allowNull: true,
      },
      years_experience: {
        type: Sequelize.INTEGER,
        allowNull: true,
        defaultValue: 0,
      },
      bio: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      rating: {
        type: Sequelize.DECIMAL(2, 1),
        allowNull: true,
        defaultValue: 0.0,
      },
      total_students: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0,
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

    await queryInterface.addIndex("teacher_profiles", ["user_id"]);
    await queryInterface.addIndex("teacher_profiles", ["teacher_code"]);
    await queryInterface.addIndex("teacher_profiles", ["rating"]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("teacher_profiles");
  },
};
