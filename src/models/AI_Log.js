"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class AI_Log extends Model {
    static associate(models) {
      AI_Log.belongsTo(models.User, {
        foreignKey: "user_id",
        as: "user",
      });
    }

    // Static methods
    static async logAIAction(
      userId,
      actionType,
      prompt,
      response,
      options = {}
    ) {
      return await this.create({
        user_id: userId,
        action_type: actionType,
        prompt,
        response,
        model_name: options.modelName || "gpt-4",
        tokens_used: options.tokensUsed,
        response_time_ms: options.responseTime,
        status: options.status || "success",
        error_message: options.errorMessage,
        metadata: options.metadata,
      });
    }
  }

  AI_Log.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      user_id: DataTypes.UUID,
      action_type: {
        type: DataTypes.ENUM(
          "generate_question",
          "explain_answer",
          "recommend",
          "feedback",
          "chat"
        ),
        allowNull: false,
      },
      prompt: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      response: DataTypes.TEXT,
      model_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      tokens_used: DataTypes.INTEGER,
      response_time_ms: DataTypes.INTEGER,
      status: {
        type: DataTypes.ENUM("success", "failed", "timeout"),
        defaultValue: "success",
      },
      error_message: DataTypes.TEXT,
      metadata: DataTypes.JSONB,
    },
    {
      sequelize,
      modelName: "AI_Log",
      tableName: "AI_Logs",
      underscored: true,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: false,
    }
  );

  return AI_Log;
};
