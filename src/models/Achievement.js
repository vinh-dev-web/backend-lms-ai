"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Achievement extends Model {
    static associate(models) {
      Achievement.belongsToMany(models.User, {
        through: models.User_Achievement,
        foreignKey: "achievement_id",
        otherKey: "user_id",
        as: "users",
      });
    }
  }

  Achievement.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      icon_url: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      criteria: {
        type: DataTypes.JSON,
        allowNull: false,
      },
      points: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 10,
      },
      rarity: {
        type: DataTypes.ENUM("common", "rare", "epic", "legendary"),
        allowNull: false,
        defaultValue: "common",
      },
    },
    {
      sequelize,
      modelName: "Achievement",
      tableName: "achievements",
      underscored: true,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: false,
    }
  );

  return Achievement;
};
