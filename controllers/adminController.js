const User = require("../models/User");
const PG = require("../models/PG");
const Booking = require("../models/Booking");
const Review = require("../models/Review");

const getDashboard = async (req, res) => {
  try {

    const totalUsers = await User.countDocuments({ role: "user" });

    const totalOwners = await User.countDocuments({ role: "owner" });

    const totalPGs = await PG.countDocuments();

    const approvedPGs = await PG.countDocuments({
      isApproved: true,
    });

    const pendingPGs = await PG.countDocuments({
      isApproved: false,
    });

    const totalBookings = await Booking.countDocuments();

    const pendingBookings = await Booking.countDocuments({
      status: "pending",
    });

    const approvedBookings = await Booking.countDocuments({
      status: "approved",
    });

    const cancelledBookings = await Booking.countDocuments({
      status: "cancelled",
    });

    const totalReviews = await Review.countDocuments();

    res.status(200).json({
      success: true,
      statistics: {
        totalUsers,
        totalOwners,
        totalPGs,
        approvedPGs,
        pendingPGs,
        totalBookings,
        pendingBookings,
        approvedBookings,
        cancelledBookings,
        totalReviews,
      },
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });

  }
};

const getAllUsers = async (req, res) => {
  try {

    const users = await User.find()
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalUsers: users.length,
      users,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });

  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    // Prevent deleting yourself
    if (user._id.toString() === req.user.id) {
      return res.status(400).json({
        success: false,
        message: "You cannot delete your own account.",
      });
    }

    // Prevent deleting another admin
    if (user.role === "admin") {
      return res.status(400).json({
        success: false,
        message: "Admin accounts cannot be deleted.",
      });
    }

    await user.deleteOne();

    res.status(200).json({
      success: true,
      message: "User deleted successfully.",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const approvePG = async (req, res) => {
  try {

    const { id } = req.params;

    const pg = await PG.findById(id);

    if (!pg) {
      return res.status(404).json({
        success: false,
        message: "PG not found.",
      });
    }

    if (pg.isApproved) {
      return res.status(400).json({
        success: false,
        message: "PG is already approved.",
      });
    }

    pg.isApproved = true;

    await pg.save();

    res.status(200).json({
      success: true,
      message: "PG approved successfully.",
      pg,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });

  }
};

const getAllPGs = async (req, res) => {
  try {

    const pgs = await PG.find()
      .populate("owner", "name email phone")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalPGs: pgs.length,
      pgs,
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
      .populate("user", "name email phone")
      .populate("pg", "name location rent")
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

const updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = [
      "pending",
      "approved",
      "rejected",
      "cancelled",
    ];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking status.",
      });
    }

    const booking = await Booking.findById(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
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

const getAllReviews = async (req, res) => {
  try {

    const reviews = await Review.find()
      .populate("user", "name email")
      .populate("pg", "name location")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalReviews: reviews.length,
      reviews,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });

  }
};

const deleteReview = async (req, res) => {

    try{

        const {id}=req.params;

        const review=await Review.findById(id);

        if(!review){
            return res.status(404).json({
                success:false,
                message:"Review not found."
            })
        }

        await review.deleteOne();

        res.status(200).json({
            success:true,
            message:"Review deleted successfully."
        })

    }catch(error){

        console.log(error);

        res.status(500).json({
            success:false,
            message:"Internal Server Error"
        })

    }

}
module.exports = {
  getDashboard,
  getAllUsers,
  deleteUser,
  approvePG,
  getAllPGs,
  getAllBookings,
  updateBookingStatus,
  getAllReviews,
  deleteReview
};