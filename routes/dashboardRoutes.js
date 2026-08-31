const express = require("express");

const router = express.Router();

const { getOwnerDashboard } = require("../controllers/dashboardController");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.get(
  "/owner",
  authMiddleware,
  authorizeRoles("owner"),
  getOwnerDashboard
);

module.exports = router;