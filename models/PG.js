const mongoose = require("mongoose");

const pgSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    address: {
      type: String,
      required: true,
    },

    rent: {
      type: Number,
      required: true,
    },

    availableRooms: {
      type: Number,
      required: true,
      min: 0,
    },

    gender: {
      type: String,
      enum: ["boys", "girls", "co-living"],
      required: true,
    },

    amenities: [
      {
        type: String,
      },
    ],

    description: {
      type: String,
      default: "",
    },

    contactNumber: {
      type: String,
      required: true,
    },

    images: [
      {
        type: String,
      },
    ],

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    images: [
  {
    type: String,
  },
],

    isApproved: {
      type: Boolean,
      default: false,
    },

    rating: {
      type: Number,
      default: 0,
    },

    totalReviews: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("PG", pgSchema);