const express = require("express");

const router = express.Router();

const { getDashboard,getAllUsers,deleteUser,approvePG,getAllPGs,getAllBookings,updateBookingStatus,getAllReviews,deleteReview } = require("../controllers/adminController");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.get(
    "/dashboard",
    authMiddleware,
    authorizeRoles("admin"),
    getDashboard
);
router.get(
  "/users",
  authMiddleware,
  authorizeRoles("admin"),
  getAllUsers
);
router.delete(
  "/users/:id",
  authMiddleware,
  authorizeRoles("admin"),
  deleteUser
);

router.put(
  "/pg/:id/status",
  authMiddleware,
  authorizeRoles("admin"),
  approvePG
);
router.get(
  "/pgs",
  authMiddleware,
  authorizeRoles("admin"),
  getAllPGs
);

router.get(
  "/bookings",
  authMiddleware,
  authorizeRoles("admin"),
  getAllBookings
);

router.put(
  "/bookings/:id/status",
  authMiddleware,
  authorizeRoles("admin"),
  updateBookingStatus
);

router.get(
    "/reviews",
    authMiddleware,
    authorizeRoles("admin"),
    getAllReviews
);
router.delete(
    "/reviews/:id",
    authMiddleware,
    authorizeRoles("admin"),
    deleteReview
);
module.exports = router;