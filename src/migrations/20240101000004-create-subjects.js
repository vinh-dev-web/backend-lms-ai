"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("subjects", {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      name: {
        type: Sequelize.STRING(100),
        allowNull: false,
        unique: true,
      },
      code: {
        type: Sequelize.STRING(20),
        allowNull: false,
        unique: true,
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      icon_url: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      color: {
        type: Sequelize.STRING(7),
        allowNull: true,
      },
      is_active: {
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

    await queryInterface.addIndex("subjects", ["code"], { unique: true });
    await queryInterface.addIndex("subjects", ["is_active"]);

    // Seed default subjects
    await queryInterface.bulkInsert("subjects", [
      {
        id: Sequelize.literal("uuid_generate_v4()"),
        name: "Toán học",
        code: "MATH",
        description: "Môn Toán học THCS & THPT",
        color: "#FF5733",
        is_active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: Sequelize.literal("uuid_generate_v4()"),
        name: "Vật lý",
        code: "PHYS",
        description: "Môn Vật lý THCS & THPT",
        color: "#3498DB",
        is_active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: Sequelize.literal("uuid_generate_v4()"),
        name: "Hóa học",
        code: "CHEM",
        description: "Môn Hóa học THCS & THPT",
        color: "#2ECC71",
        is_active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: Sequelize.literal("uuid_generate_v4()"),
        name: "Tin học",
        code: "INFO",
        description: "Môn Tin học & Lập trình",
        color: "#9B59B6",
        is_active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: Sequelize.literal("uuid_generate_v4()"),
        name: "Tiếng Anh",
        code: "ENG",
        description: "Môn Tiếng Anh",
        color: "#E74C3C",
        is_active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("subjects");
  },
};
