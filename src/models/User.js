"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      // Quan hệ với địa chỉ
      User.hasMany(models.UserAddress, {
        foreignKey: "user_id",
        as: "addresses",
      });

      // Quan hệ với đơn hàng
      User.hasMany(models.Order, {
        foreignKey: "user_id",
        as: "orders",
      });

      // Quan hệ với giỏ hàng
      User.hasOne(models.Cart, {
        foreignKey: "user_id",
        as: "cart",
      });

      // Quan hệ với đánh giá
      User.hasMany(models.ProductReview, {
        foreignKey: "user_id",
        as: "reviews",
      });
    }
  }

  User.init(
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      fullName: {
        type: DataTypes.STRING(50),
        allowNull: false,
        field: "full_name",
      },
      email: {
        type: DataTypes.STRING(100),
        unique: true,
        allowNull: false,
        validate: {
          isEmail: true,
        },
      },
      password: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      phone_number: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      role: {
        type: DataTypes.ENUM("user", "admin"),
        allowNull: false,
        defaultValue: "user",
      },
      avatar: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      updated_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      deleted_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "User",
      tableName: "users",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
      paranoid: true, // Soft delete
      underscored: true, // Snake case
    }
  );

  return User;
};
