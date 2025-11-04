"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Comment extends Model {
    static associate(models) {
      Comment.belongsTo(models.Lesson, {
        foreignKey: "lesson_id",
        as: "lesson",
      });

      Comment.belongsTo(models.User, {
        foreignKey: "user_id",
        as: "user",
      });

      Comment.belongsTo(models.Comment, {
        foreignKey: "parent_id",
        as: "parentComment",
      });

      Comment.hasMany(models.Comment, {
        foreignKey: "parent_id",
        as: "replies",
      });
    }
  }

  Comment.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      lesson_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      user_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      parent_id: {
        type: DataTypes.UUID,
        allowNull: true,
      },
      content: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      is_ai_response: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      ai_confidence: {
        type: DataTypes.DECIMAL(3, 2),
        allowNull: true,
      },
      likes_count: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      is_pinned: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      is_edited: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
    },
    {
      sequelize,
      modelName: "Comment",
      tableName: "comments",
      underscored: true,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  return Comment;
};
