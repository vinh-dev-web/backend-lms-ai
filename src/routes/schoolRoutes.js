const express = require("express");
const router = express.Router();
const schoolController = require("../controllers/schoolController");
const { verifyToken, requireAdmin } = require("../middleware/authMiddleware");

router.use(verifyToken);

router.get("/", schoolController.getAllSchools);
router.get("/:id", schoolController.getSchoolById);

// Admin only
router.post("/", requireAdmin, schoolController.createSchool);
router.put("/:id", requireAdmin, schoolController.updateSchool);
router.delete("/:id", requireAdmin, schoolController.deleteSchool);

module.exports = router;
