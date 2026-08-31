import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./OwnerDashboard.css";

function OwnerDashboard() {

  const [dashboard, setDashboard] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {

    const fetchDashboard = async () => {

      try {

        const token = localStorage.getItem("token");

        const response = await axios.get(
          "https://findpg-vub8.onrender.com/api/dashboard/owner",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setDashboard(response.data.dashboard);

      } catch (error) {

        setError("Unable to load dashboard.");

      } finally {

        setLoading(false);

      }

    };

    fetchDashboard();

  }, []);

  if (loading) {
    return <h2 className="loading">Loading Dashboard...</h2>;
  }

  if (error) {
    return <h2 className="error">{error}</h2>;
  }

  return (

    <div className="owner-dashboard">

      <h1>Owner Dashboard</h1>

      <p className="welcome">
        Welcome, <strong>{user?.name}</strong> 👋
      </p>

      <div className="stats-container">

        <div className="card">
          <h2>{dashboard.totalPGs}</h2>
          <p>Total PGs</p>
        </div>

        <div className="card">
          <h2>{dashboard.totalBookings}</h2>
          <p>Total Bookings</p>
        </div>

        <div className="card">
          <h2>{dashboard.pendingBookings}</h2>
          <p>Pending Bookings</p>
        </div>

        <div className="card">
          <h2>{dashboard.approvedBookings}</h2>
          <p>Approved</p>
        </div>

        <div className="card">
          <h2>{dashboard.rejectedBookings}</h2>
          <p>Rejected</p>
        </div>

        <div className="card">
          <h2>{dashboard.completedBookings}</h2>
          <p>Completed</p>
        </div>

      </div>

      <div className="dashboard-buttons">

            <Link to="/owner/add-pg" className="dashboard-btn add-pg-btn">
              ➕ Add New PG
            </Link>

            <Link to="/owner/my-pgs" className="dashboard-btn my-pgs-btn">
              🏠 My PGs
            </Link>

            <Link to="/owner/bookings" className="dashboard-btn booking-request-btn">
              📋 Booking Requests
              {dashboard.pendingBookings > 0 && (
                <span className="booking-badge">
                  {dashboard.pendingBookings}
                </span>
              )}
            </Link>

      </div>

    </div>

  );
}

export default OwnerDashboard;