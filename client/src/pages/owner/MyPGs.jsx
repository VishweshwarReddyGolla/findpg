import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./MyPGs.css";

function MyPGs() {

  const navigate = useNavigate();

  const [pgs, setPgs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this PG?"
    );

    if (!confirmDelete) return;

    try {

      const token = localStorage.getItem("token");

      const response = await axios.delete(
        `https://findpg-vub8.onrender.com/api/pgs/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(response.data.message);

      setPgs((prevPgs) =>
        prevPgs.filter((pg) => pg._id !== id)
      );

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Unable to delete PG."
      );

    }
  };

  useEffect(() => {

    const fetchMyPGs = async () => {

      try {

        const token = localStorage.getItem("token");

        const response = await axios.get(
          "https://findpg-vub8.onrender.com/api/pgs/my-pgs",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setPgs(response.data.pgs);

      } catch (error) {

        console.log(error);

        setError("Unable to fetch your PGs.");

      } finally {

        setLoading(false);

      }

    };

    fetchMyPGs();

  }, []);

  if (loading) {
    return (
      <div className="mypgs-message">
        <div className="spinner"></div>
        <p>Loading your PGs...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mypgs-message error-message">
        <p>{error}</p>
      </div>
    );
  }

  return (

    <div className="mypgs-container">

      {/* Back Button */}

      <button
        className="back-dashboard-btn"
        onClick={() => navigate("/owner/dashboard")}
      >
        ← Back to Dashboard
      </button>


      {/* Header */}

      <div className="mypgs-header">

        <div>
          <h1>My PGs</h1>

          <p>
            Manage your PG properties, rooms and listings.
          </p>
        </div>

        <div className="pg-count">
          {pgs.length} PG{pgs.length !== 1 ? "s" : ""}
        </div>

      </div>


      {/* PG List */}

      {pgs.length === 0 ? (

        <div className="empty-pgs">

          <div className="empty-icon">
            🏠
          </div>

          <h2>No PGs Found</h2>

          <p>
            You haven't added any PG properties yet.
          </p>

          <Link
            to="/owner/add-pg"
            className="add-first-pg"
          >
            + Add Your First PG
          </Link>

        </div>

      ) : (

        <div className="mypgs-grid">

          {pgs.map((pg) => (

            <div
              className="mypg-card"
              key={pg._id}
            >

              {/* Image */}

              <div className="mypg-image-wrapper">

                <img
                  src={
                    pg.images?.length > 0
                      ? `https://findpg-vub8.onrender.com/${pg.images[0]}`
                      : "https://via.placeholder.com/500x300?text=No+Image"
                  }
                  alt={pg.name}
                />

                <span className="gender-badge">
                  {pg.gender}
                </span>

              </div>


              {/* Details */}

              <div className="mypg-details">

                <h3>{pg.name}</h3>

                <p className="location">
                  📍 {pg.location}
                </p>


                <div className="pg-info">

                  <div>
                    <span>Monthly Rent</span>
                    <strong>
                      ₹{pg.rent}
                    </strong>
                  </div>

                  <div>
                    <span>Available Rooms</span>
                    <strong>
                      {pg.availableRooms}
                    </strong>
                  </div>

                </div>


                <div className="rating">
                  ⭐ {pg.rating || 0}
                </div>


                {/* Buttons */}

                <div className="btn-group">

                  <Link
                    to={`/pgs/${pg._id}`}
                    className="view-btn"
                  >
                    👁 View
                  </Link>

                  <Link
                    to={`/owner/edit-pg/${pg._id}`}
                    className="edit-btn"
                  >
                    ✏️ Edit
                  </Link>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      handleDelete(pg._id)
                    }
                  >
                    🗑 Delete
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default MyPGs;