import {useState,useEffect} from 'react';
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Profile.css";

function Profile() {

  const navigate = useNavigate();

  // const user = JSON.parse(localStorage.getItem("user"));

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {

  fetchProfile();

}, []);

const fetchProfile = async () => {

  try {

    const token = localStorage.getItem("token");

    const response = await axios.get(

      "https://findpg-vub8.onrender.com/api/user/profile",

      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }

    );

    setUser(response.data.user);

  } catch (error) {

    console.log(error);

  } finally {

    setLoading(false);

  }

};

  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");

  };

  return (

    <div className="profile-container">

      <div className="profile-card">

        <div className="profile-header">

          <div className="profile-avatar">

            {user?.name?.charAt(0).toUpperCase()}

          </div>

          <h2>{user?.name}</h2>

          <p>{user?.email}</p>

        </div>

        <div className="profile-info">

          <div className="info-item">
            <span>Name</span>
            <strong>{user?.name}</strong>
          </div>

          <div className="info-item">
            <span>Email</span>
            <strong>{user?.email}</strong>
          </div>

          <div className="info-item">
            <span>Role</span>
            <strong>{user?.role}</strong>
          </div>

        </div>

        <div className="profile-menu">

          <Link
            to="/user/my-bookings"
            className="menu-item"
          >
            📖 My Bookings
          </Link>

          <Link
            to="/user/favorites"
            className="menu-item"
          >
            ❤️ My Favorites
          </Link>

          <Link
            to="/user/edit-profile"
            className="menu-item"
          >
            ✏️ Edit Profile
          </Link>

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            🚪 Logout
          </button>

        </div>

      </div>

    </div>

  );

}

export default Profile;