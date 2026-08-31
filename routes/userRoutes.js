const express = require("express");

const router = express.Router();

const { getProfile,getMyReviews,updateProfile,changePassword } = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");


// Get Logged-in User Profile
router.get("/profile", authMiddleware, getProfile);

// Get User's Bookings
// router.get("/bookings", authMiddleware, getMyBookings);



//get user's reviews
router.get(
  "/reviews",
  authMiddleware,
  getMyReviews
);
//update user's profile
router.put(
  "/profile",
  authMiddleware,
  updateProfile
);
router.put(
  "/change-password",
  authMiddleware,
  changePassword
);
module.exports = router;