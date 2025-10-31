const express = require("express");
const router = express.Router();
const chatbotController = require("../controllers/chatbotController");
const { verifyToken } = require("../middleware/authMiddleware");

/**
 * @route   POST /api/v1/chatbot/session/create
 * @desc    Tạo session chat mới
 * @access  Private
 */
router.post("/session/create", verifyToken, chatbotController.createSession);

/**
 * @route   POST /api/v1/chatbot/message
 * @desc    Gửi tin nhắn và nhận phản hồi từ chatbot
 * @access  Private
 */
router.post("/message", verifyToken, chatbotController.sendMessage);

/**
 * @route   GET /api/v1/chatbot/history
 * @desc    Lấy lịch sử chat
 * @access  Private
 */
router.get("/history", verifyToken, chatbotController.getHistory);

/**
 * @route   DELETE /api/v1/chatbot/clear/:session_id
 * @desc    Xóa lịch sử chat của session
 * @access  Private
 */
router.delete("/clear/:session_id", verifyToken, chatbotController.clearChat);

/**
 * @route   GET /api/v1/chatbot/sessions
 * @desc    Lấy danh sách tất cả sessions của user
 * @access  Private
 */
// router.get("/sessions", verifyToken, chatbotController.getUserSessions);

/**
 * @route   POST /api/v1/chatbot/feedback
 * @desc    Gửi feedback về câu trả lời của chatbot
 * @access  Private
 */
// router.post("/feedback", verifyToken, chatbotController.submitFeedback);

module.exports = router;
