const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const {
  verifyToken,
  requireAdmin,
  requireRoles,
} = require("../middleware/authMiddleware");

// Protect all routes
router.use(verifyToken);

// Get all users (Admin only)
router.get("/", requireAdmin, userController.getAllUsers);

// Get user by ID
router.get("/:id", userController.getUserById);

// Create user (Admin only)
router.post("/", requireAdmin, userController.createUser);

// Update user
router.put("/:id", userController.updateUser);

// Delete user (Admin only)
router.delete("/:id", requireAdmin, userController.deleteUser);

// Toggle user status (Admin only)
router.patch("/:id/status", requireAdmin, userController.toggleUserStatus);

// Get students by class
router.get("/class/:classId/students", userController.getStudentsByClass);

// Get teachers by school
router.get("/school/:schoolId/teachers", userController.getTeachersBySchool);

// Assign student to class (Admin/Teacher)
router.post(
  "/class/assign",
  requireRoles("admin", "teacher"),
  userController.assignStudentToClass
);

// Remove student from class (Admin/Teacher)
router.delete(
  "/class/:classId/student/:studentId",
  requireRoles("admin", "teacher"),
  userController.removeStudentFromClass
);

module.exports = router;
