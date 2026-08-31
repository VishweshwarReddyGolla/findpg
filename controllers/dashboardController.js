const PG = require("../models/PG");
const Booking = require("../models/Booking");

const getOwnerDashboard = async (req, res) => {
  try {
    // Find all PGs owned by logged-in owner
    const pgs = await PG.find({ owner: req.user.id });

    // Extract PG IDs
    const pgIds = pgs.map((pg) => pg._id);

    // Aggregate booking statistics
    const stats = await Booking.aggregate([
      {
        $match: {
          pg: { $in: pgIds },
        },
      },
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    // Dashboard object
    const dashboard = {
      totalPGs: pgs.length,
      totalBookings: 0,
      pendingBookings: 0,
      approvedBookings: 0,
      rejectedBookings: 0,
      cancelledBookings: 0,
      completedBookings: 0,
    };

    // Fill dashboard values
    stats.forEach((item) => {
      dashboard.totalBookings += item.count;

      if (item._id === "pending") {
        dashboard.pendingBookings = item.count;
      }

      if (item._id === "approved") {
        dashboard.approvedBookings = item.count;
      }

      if (item._id === "rejected") {
        dashboard.rejectedBookings = item.count;
      }

      if (item._id === "cancelled") {
        dashboard.cancelledBookings = item.count;
      }

      if (item._id === "completed") {
        dashboard.completedBookings = item.count;
      }
    });

    res.status(200).json({
      success: true,
      dashboard,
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
  getOwnerDashboard,
};