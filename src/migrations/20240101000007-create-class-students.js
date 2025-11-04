("use strict");

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("class_students", {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      class_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "classes",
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
      joined_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
      status: {
        type: Sequelize.ENUM("active", "transferred", "graduated"),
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

    await queryInterface.addIndex("class_students", ["class_id"]);
    await queryInterface.addIndex("class_students", ["student_id"]);
    await queryInterface.addIndex("class_students", ["status"]);
    await queryInterface.addIndex(
      "class_students",
      ["class_id", "student_id"],
      {
        unique: true,
        name: "unique_class_student",
      }
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("class_students");
  },
};
