const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    pg: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PG",
      required: true,
    },

    status: {
      type: String,
      status: {
    type: String,
    enum: [
        "pending",
        "approved",
        "rejected",
        "completed",
        "cancelled"
    ],
    default: "pending"
},
      default: "pending",
    },
    

    message: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Booking", bookingSchema);