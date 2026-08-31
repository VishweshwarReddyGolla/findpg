import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./PGDetails.css";

function PGDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [pgs, setPg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPG = async () => {
      try {
        const response = await axios.get(
          `https://findpg-vub8.onrender.com/api/pgs/${id}`
        );

        setPg(response.data.pg);
      } catch (err) {
        console.log(err);
        setError("Unable to fetch PG details.");
      } finally {
        setLoading(false);
      }
    };

    fetchPG();
  }, [id]);


  // ==============================
  // ADD TO FAVORITES
  // ==============================

  const handleFavorite = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first.");
      navigate("/login");
      return;
    }

    try {
      const response = await axios.post(
        "https://findpg-vub8.onrender.com/api/favorites/add",
        {
          pgId: pgs._id,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(response.data.message);

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Unable to add PG to favorites."
      );
    }
  };


  // ==============================
  // BOOK PG
  // ==============================

  const handleBooking = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first.");
      navigate("/login");
      return;
    }

    try {
      const response = await axios.post(
        "https://findpg-vub8.onrender.com/api/booking/create",
        {
          pgId: pgs._id,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(response.data.message);

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Booking failed."
      );
    }
  };


  // ==============================
  // LOADING
  // ==============================

  if (loading) {
    return (
      <div className="pg-details-loading">
        <div className="details-spinner"></div>
        <p>Loading PG details...</p>
      </div>
    );
  }


  // ==============================
  // ERROR
  // ==============================

  if (error) {
    return (
      <div className="pg-details-error">
        <div className="error-icon">⚠️</div>

        <h2>Unable to load PG</h2>

        <p>{error}</p>

        <button
          onClick={() => navigate("/")}
        >
          Go Home
        </button>
      </div>
    );
  }


  return (
    <div className="pg-details-page">

      {/* ==========================
          IMAGE SECTION
      =========================== */}

      <div className="pg-gallery">

        <div className="main-image-wrapper">

          <img
            src={
              pgs.images?.length > 0
                ? `https://findpg-vub8.onrender.com/${pgs.images[0]}`
                : "https://via.placeholder.com/800x550?text=No+Image"
            }
            alt={pgs.name}
            className="main-pg-image"
          />

          {/* Rating */}

          <div className="details-rating">
            <span>★</span>

            {pgs.rating || "New"}
          </div>

        </div>


        {/* Additional Images */}

        {pgs.images?.length > 1 && (

          <div className="thumbnail-grid">

            {pgs.images.map((image, index) => (

              <img
                key={index}
                src={`https://findpg-vub8.onrender.com/${image}`}
                alt={`${pgs.name} ${index + 1}`}
                className="thumbnail-image"
              />

            ))}

          </div>

        )}

      </div>


      {/* ==========================
          DETAILS SECTION
      =========================== */}

      <div className="pg-info-card">

        <div className="details-heading">

          <span className="verified-label">
            ✓ VERIFIED PG
          </span>

          <h1>{pgs.name}</h1>

          <p className="details-location">
            📍 {pgs.location}
          </p>

        </div>


        {/* Price */}

        <div className="details-price">

          <span>
            Starting from
          </span>

          <strong>
            ₹{pgs.rent}
          </strong>

          <small>
            / month
          </small>

        </div>


        {/* Description */}

        <div className="details-section">

          <h3>About this PG</h3>

          <p className="description">
            {pgs.description ||
              "Comfortable and affordable PG accommodation with convenient facilities."}
          </p>

        </div>


        {/* Amenities */}

        <div className="details-section">

          <h3>Amenities</h3>

          <div className="amenities-list">

            {pgs.amenities?.map(
              (item, index) => (

                <span
                  className="amenity-chip"
                  key={index}
                >
                  ✓ {item}
                </span>

              )
            )}

          </div>

        </div>


        {/* Information */}

        <div className="details-info">

          <div className="info-box">

            <span className="info-icon">
              🛏️
            </span>

            <div>
              <span>
                Available Rooms
              </span>

              <strong>
                {pgs.availableRooms}
              </strong>
            </div>

          </div>


          <div className="info-box">

            <span className="info-icon">
              📞
            </span>

            <div>
              <span>
                Contact
              </span>

              <strong>
                {pgs.contactNumber}
              </strong>
            </div>

          </div>

        </div>


        {/* Actions */}

        <div className="pg-actions">

          <button
            className="book-btn"
            onClick={handleBooking}
          >
            Book Now

            <span>→</span>
          </button>


          <button
            className="favorite-btn"
            onClick={handleFavorite}
          >
            ♡

            <span>
              Add to Favorites
            </span>
          </button>

        </div>


        <p className="booking-note">
          🔒 Your booking request is securely
          sent to the PG owner for approval.
        </p>

      </div>

    </div>
  );
}

export default PGDetails;