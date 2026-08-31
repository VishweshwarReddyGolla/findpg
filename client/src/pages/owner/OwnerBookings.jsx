import { useEffect, useState } from "react";
import axios from "axios";
import "./OwnerBookings.css";

function OwnerBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "https://findpg-vub8.onrender.com/api/booking/owner-bookings",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setBookings(response.data.bookings);
    } catch (error) {
      console.log(error);
      setError("Unable to fetch bookings.");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (bookingId, status) => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.patch(
        `https://findpg-vub8.onrender.com/api/booking/${bookingId}/status`,
        {
          status,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(response.data.message);

      setBookings((prevBookings) =>
        prevBookings.map((booking) =>
          booking._id === bookingId
            ? { ...booking, status }
            : booking
        )
      );
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Unable to update booking."
      );
    }
  };

  if (loading) {
    return <h2 className="loading">Loading Bookings...</h2>;
  }

  if (error) {
    return <h2 className="error">{error}</h2>;
  }

  return (
    <div className="owner-bookings">

      <h1>Owner Bookings</h1>

      {bookings.length === 0 ? (
        <h2>No Booking Requests Found.</h2>
      ) : (
        <div className="booking-grid">

          {bookings.map((booking) => (

            <div
              className="booking-card"
              key={booking._id}
            >

              <h2>{booking.pg?.name}</h2>

              <p>
                <strong>Student:</strong>{" "}
                {booking.user?.name}
              </p>

              <p>
                <strong>Email:</strong>{" "}
                {booking.user?.email}
              </p>

              <p>
                <strong>Phone:</strong>{" "}
                {booking.user?.phone}
              </p>

              <p>
                <strong>Booking Date:</strong>{" "}
                {new Date(
                  booking.createdAt
                ).toLocaleDateString()}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span
                  className={`status ${booking.status}`}
                >
                  {booking.status}
                </span>
              </p>

              {booking.status === "pending" && (

                <div className="button-group">

                  <button
                    className="approve-btn"
                    onClick={() =>
                      updateStatus(
                        booking._id,
                        "approved"
                      )
                    }
                  >
                    Approve
                  </button>

                  <button
                    className="reject-btn"
                    onClick={() =>
                      updateStatus(
                        booking._id,
                        "rejected"
                      )
                    }
                  >
                    Reject
                  </button>

                </div>

              )}

            </div>

          ))}

        </div>
      )}

    </div>
  );
}

export default OwnerBookings;