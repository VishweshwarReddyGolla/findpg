const express = require("express");

const router = express.Router();

const { createReview,getPGReviews,updateReview,deleteReview } = require("../controllers/reviewController");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.post(
  "/create",
  authMiddleware,
  authorizeRoles("user"),
  createReview
);
router.get("/:pgId", getPGReviews);

router.put(
  "/:id",
  authMiddleware,
  authorizeRoles("user"),
  updateReview
);

router.delete(
  "/:id",
  authMiddleware,
  authorizeRoles("user"),
  deleteReview
);

module.exports = router;