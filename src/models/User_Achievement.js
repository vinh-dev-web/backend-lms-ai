"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class User_Achievement extends Model {
    static associate(models) {
      User_Achievement.belongsTo(models.User, {
        foreignKey: "user_id",
        as: "user",
      });

      User_Achievement.belongsTo(models.Achievement, {
        foreignKey: "achievement_id",
        as: "achievement",
      });
    }
  }

  User_Achievement.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      user_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      achievement_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      earned_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      sequelize,
      modelName: "User_Achievement",
      tableName: "user_achievements",
      underscored: true,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: false,
    }
  );

  return User_Achievement;
};
