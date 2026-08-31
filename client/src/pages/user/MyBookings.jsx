

import { useEffect, useState } from "react";
import axios from "axios";
import "./MyBookings.css";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancelLoading, setCancelLoading] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setError("Please login first.");
        setLoading(false);
        return;
      }

      const response = await axios.get(
        "https://findpg-vub8.onrender.com/api/booking/my-bookings",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setBookings(response.data.bookings || []);

    } catch (error) {
      console.log(error);

      setError(
        error.response?.data?.message ||
          "Unable to fetch bookings."
      );

    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      setCancelLoading(bookingId);

      const response = await axios.patch(
        `https://findpg-vub8.onrender.com/api/booking/${bookingId}/cancel`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(response.data.message);

      await fetchBookings();

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Unable to cancel booking."
      );

    } finally {
      setCancelLoading(null);
    }
  };

  if (loading) {
    return (
      <div className="bookings-page">
        <div className="bookings-loading">
          <div className="loading-spinner"></div>
          <p>Loading your bookings...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bookings-page">
        <div className="bookings-error">
          <span>⚠️</span>
          <h2>Something went wrong</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bookings-page">

      {/* Header */}

      <div className="bookings-header">

        <div>
          <p className="page-label">
            MY ACCOUNT
          </p>

          <h1>My Bookings</h1>

          <p className="page-description">
            Manage and track all your PG booking requests.
          </p>
        </div>

        <div className="booking-count">
          <span>{bookings.length}</span>
          <p>
            {bookings.length === 1
              ? "Booking"
              : "Bookings"}
          </p>
        </div>

      </div>


      {/* Empty State */}

      {bookings.length === 0 ? (

        <div className="no-bookings">

          <div className="empty-icon">
            🏠
          </div>

          <h2>No Bookings Yet</h2>

          <p>
            You haven't booked any PG yet.
            Explore available PGs and find
            your perfect stay.
          </p>

        </div>

      ) : (

        /* Booking Grid */

        <div className="booking-grid">

          {bookings.map((booking) => (

            <div
              className="booking-card"
              key={booking._id}
            >

              {/* Image */}

              <div className="booking-image-wrapper">

                <img
                  src={
                    booking.pg?.images?.length > 0
                      ? `https://findpg-vub8.onrender.com/${booking.pg.images[0]}`
                      : "https://via.placeholder.com/350x220"
                  }
                  alt={
                    booking.pg?.name || "PG"
                  }
                  className="booking-image"
                />

                {/* Status Badge */}

                <span
                  className={`status-badge ${booking.status}`}
                >
                  {booking.status}
                </span>

              </div>


              {/* Details */}

              <div className="booking-details">

                <h2>
                  {booking.pg?.name || "PG"}
                </h2>

                <p className="booking-location">
                  <span>📍</span>
                  {booking.pg?.location ||
                    "Location unavailable"}
                </p>


                {/* Price */}

                <div className="booking-price">

                  <span className="price-label">
                    Monthly Rent
                  </span>

                  <strong>
                    ₹{booking.pg?.rent || 0}
                  </strong>

                  <span className="month">
                    / month
                  </span>

                </div>


                {/* Booking Information */}

                <div className="booking-info">

                  <div className="info-item">

                    <span className="info-label">
                      Status
                    </span>

                    <span
                      className={`status-text ${booking.status}`}
                    >
                      {booking.status}
                    </span>

                  </div>


                  <div className="info-item">

                    <span className="info-label">
                      Booked On
                    </span>

                    <span className="info-value">
                      {new Date(
                        booking.createdAt
                      ).toLocaleDateString()}
                    </span>

                  </div>

                </div>


                {/* Pending / Approved */}

                {(booking.status === "pending" ||
                  booking.status === "approved") && (

                  <button
                    className="cancel-btn"
                    onClick={() =>
                      handleCancelBooking(
                        booking._id
                      )
                    }
                    disabled={
                      cancelLoading === booking._id
                    }
                  >

                    {cancelLoading === booking._id
                      ? (
                        <>
                          <span className="button-spinner"></span>
                          Cancelling...
                        </>
                      )
                      : (
                        <>
                          Cancel Booking
                          <span>×</span>
                        </>
                      )}

                  </button>

                )}


                {/* Cancelled */}

                {booking.status === "cancelled" && (

                  <div className="booking-message cancelled">
                    ✓ Booking cancelled
                  </div>

                )}


                {/* Rejected */}

                {booking.status === "rejected" && (

                  <div className="booking-message rejected">
                    ✕ Booking rejected by owner
                  </div>

                )}

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default MyBookings;