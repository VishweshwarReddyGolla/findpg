const express = require("express");

const router = express.Router();


const {
  createBooking,
  getOwnerBookings,
  updateBookingStatus,
  cancelBooking,
  getMyBookings,

} = require("../controllers/bookingController");
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// Only logged-in users can create bookings
router.post(
  "/create",
  authMiddleware,
  authorizeRoles("user"),
  createBooking
  
);
router.get(
  "/owner-bookings",
  authMiddleware,
  authorizeRoles("owner"),
  getOwnerBookings
);
router.patch(
  "/:id/status",
  authMiddleware,
  authorizeRoles("owner"),
  updateBookingStatus
);

router.patch(
  "/:id/cancel",
  authMiddleware,
  authorizeRoles("user"),
  cancelBooking
);
router.get(
  "/my-bookings",
  authMiddleware,
  authorizeRoles("user"),
  getMyBookings
);
module.exports = router;