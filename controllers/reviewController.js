const Review = require("../models/Review");
const Booking = require("../models/Booking");
const PG = require("../models/PG");


const updatePGRating = async (pgId) => {
  // Get all reviews of this PG
  const reviews = await Review.find({ pg: pgId });

  // If no reviews exist
  if (reviews.length === 0) {
    await PG.findByIdAndUpdate(pgId, {
      rating: 0,
      totalReviews: 0,
    });

    return;
  }

  // Calculate total rating
  const totalRating = reviews.reduce((sum, review) => {
    return sum + review.rating;
  }, 0);

  // Calculate average
  const averageRating = totalRating / reviews.length;

  // Update PG
  await PG.findByIdAndUpdate(pgId, {
    rating: averageRating,
    totalReviews: reviews.length,
  });
};

const createReview = async (req, res) => {
  try {
    // Get data from request body
    const { pgId, rating, comment } = req.body;

    // Logged-in user ID from JWT
    const userId = req.user.id;

    // -------------------------------
    // 1. Check if PG exists
    // -------------------------------
    const pg = await PG.findById(pgId);

    if (!pg) {
      return res.status(404).json({
        success: false,
        message: "PG not found.",
      });
    }

    // -------------------------------
    // 2. Check completed booking
    // -------------------------------
    const booking = await Booking.findOne({
      user: userId,
      pg: pgId,
      status: "completed",
    });

    if (!booking) {
      return res.status(400).json({
        success: false,
        message: "You can review only after completing your stay.",
      });
    }

    // -------------------------------
    // 3. Check duplicate review
    // -------------------------------
    const existingReview = await Review.findOne({
      user: userId,
      pg: pgId,
    });

    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: "You have already reviewed this PG.",
      });
    }

//validation for required fields and rating range
    if (!pgId || !rating || !comment) {
  return res.status(400).json({
    success: false,
    message: "Please fill all required fields.",
  });
}

if (rating < 1 || rating > 5) {
  return res.status(400).json({
    success: false,
    message: "Rating must be between 1 and 5.",
  });
}

    // -------------------------------
    // 4. Create Review
    // -------------------------------
    const review = await Review.create({
      user: userId,
      pg: pgId,
      rating,
      comment,
    });

    // Update PG Rating
await updatePGRating(pgId);

    // -------------------------------
    // 8. Success Response
    // -------------------------------
    res.status(201).json({
      success: true,
      message: "Review added successfully.",
      review,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
const getPGReviews = async (req, res) => {
  try {
    const { pgId } = req.params;

    const reviews = await Review.find({ pg: pgId })
      .populate("user", "name profileImage")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalReviews: reviews.length,
      reviews,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const updateReview = async (req, res) => {
  try {

    const { id } = req.params;
    const { rating, comment } = req.body;

    const review = await Review.findById(id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found.",
      });
    }

    if (review.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Access Denied.",
      });
    }

    review.rating = rating;
    review.comment = comment;

    await review.save();

    // Recalculate PG Rating
    await updatePGRating(review.pg);

    res.status(200).json({
      success: true,
      message: "Review updated successfully.",
      review,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });

  }
};

const deleteReview = async (req, res) => {
  try {

    const { id } = req.params;

    const review = await Review.findById(id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found.",
      });
    }

    if (review.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Access Denied.",
      });
    }

    // Store PG ID before deleting
    const pgId = review.pg;

    await review.deleteOne();

    // Recalculate PG Rating
    await updatePGRating(pgId);

    res.status(200).json({
      success: true,
      message: "Review deleted successfully.",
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
  createReview,
  getPGReviews,
  updateReview,
  deleteReview,
};