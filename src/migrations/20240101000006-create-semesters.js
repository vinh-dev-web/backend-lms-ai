"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("semesters", {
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
      school_year: {
        type: Sequelize.STRING(20),
        allowNull: false,
      },
      semester_number: {
        type: Sequelize.INTEGER,
        allowNull: false,
        comment: "1 or 2",
      },
      start_date: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      end_date: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      is_current: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      status: {
        type: Sequelize.ENUM("upcoming", "active", "completed"),
        defaultValue: "upcoming",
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

    await queryInterface.addIndex("semesters", ["code"], { unique: true });
    await queryInterface.addIndex("semesters", ["school_year"]);
    await queryInterface.addIndex("semesters", ["is_current"]);
    await queryInterface.addIndex("semesters", ["status"]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("semesters");
  },
};
