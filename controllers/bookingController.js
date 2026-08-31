const Booking = require("../models/Booking");
const PG = require("../models/PG");

const createBooking = async (req, res) => {
  try {
    const { pgId, message } = req.body;

    // Step 1: Check if PG exists
    const pg = await PG.findById(pgId);

    if (!pg) {
      return res.status(404).json({
        success: false,
        message: "PG not found.",
      });
    }

    // Step 2: Check if user is active or not
    
    const existingBooking = await Booking.findOne({
    user: req.user.id,
    pg: pgId,
    status: {
        $in: ["pending", "approved"]
    }
});

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: "You have already booked this PG.",
      });
    }

    // Step 3: Create booking
    const booking = await Booking.create({
      user: req.user.id,
      pg: pgId,
      message,
    });

    res.status(201).json({
      success: true,
      message: "Booking request sent successfully.",
      booking,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user")
      .populate("pg");

    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
const getOwnerBookings = async (req, res) => {
  try {
    // Find all PGs owned by the logged-in owner
    const ownerPGs = await PG.find({
      owner: req.user.id,
    });

    // Extract PG IDs
    const pgIds = ownerPGs.map((pg) => pg._id);

    // Find bookings for those PGs
    const bookings = await Booking.find({
      pg: { $in: pgIds },
    })
      .populate("user", "name email phone")
      .populate("pg", "name location rent");

    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    // Allow only these statuses
    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status.",
      });
    }

    // Find booking
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    // Find PG
    const pg = await PG.findById(booking.pg);

    // Verify owner
    if (pg.owner.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized.",
      });
    }

    booking.status = status;

    await booking.save();

    res.status(200).json({
      success: true,
      message: `Booking ${status} successfully.`,
      booking,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
const cancelBooking = async (req, res) => {
  try {
    // Find the booking
    const booking = await Booking.findById(req.params.id);

    // Check if booking exists
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    // Check ownership
    if (booking.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to cancel this booking.",
      });
    }

    // Allow cancellation only for pending or approved bookings
    if (!["pending", "approved"].includes(booking.status)) {
      return res.status(400).json({
        success: false,
        message: "This booking cannot be cancelled.",
      });
    }

    // Update status
    booking.status = "cancelled";

    await booking.save();

    res.status(200).json({
      success: true,
      message: "Booking cancelled successfully.",
      booking,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
const getMyBookings = async (req, res) => {
  try {

    const bookings = await Booking.find({
      user: req.user.id,
    })
      .populate("pg")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalBookings: bookings.length,
      bookings,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });

  }
};

module.exports = {
  createBooking,
  getAllBookings,
  getOwnerBookings,
  getMyBookings,
  updateBookingStatus,
  cancelBooking,
};