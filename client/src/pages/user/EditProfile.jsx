import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./EditProfile.css";

function EditProfile() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Fetch current profile
  useEffect(() => {

    const fetchProfile = async () => {

      try {

        const token = localStorage.getItem("token");

        if (!token) {
          navigate("/login");
          return;
        }

        const response = await axios.get(
          "https://findpg-vub8.onrender.com/api/user/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setFormData({
          name: response.data.user.name || "",
          phone: response.data.user.phone || "",
        });

      } catch (error) {

        console.error(error);

        setError(
          error.response?.data?.message ||
          "Unable to fetch profile."
        );

      } finally {

        setLoading(false);

      }

    };

    fetchProfile();

  }, [navigate]);


  // Handle input changes
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };


  // Submit form
  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");
    setMessage("");

    if (!formData.name.trim() || !formData.phone.trim()) {

      setError("Please fill all fields.");

      return;

    }

    try {

      setSaving(true);

      const token = localStorage.getItem("token");

      const response = await axios.put(
        "https://findpg-vub8.onrender.com/api/user/profile",
        {
          name: formData.name,
          phone: formData.phone,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(response.data.message);

      // Update localStorage user
      const oldUser =
        JSON.parse(localStorage.getItem("user")) || {};

      const updatedUser = {
        ...oldUser,
        ...response.data.user,
      };

      localStorage.setItem(
        "user",
        JSON.stringify(updatedUser)
      );

      // Go back to profile after a short delay
      setTimeout(() => {
        navigate("/user/profile");
      }, 1200);

    } catch (error) {

      console.error(error);

      setError(
        error.response?.data?.message ||
        "Unable to update profile."
      );

    } finally {

      setSaving(false);

    }

  };


  if (loading) {

    return (
      <div className="edit-profile-loading">
        Loading profile...
      </div>
    );

  }


  return (

    <div className="edit-profile-container">

      <div className="edit-profile-card">

        <h1>Edit Profile</h1>

        <p className="edit-subtitle">
          Update your personal information
        </p>


        {error && (
          <div className="error-message">
            {error}
          </div>
        )}


        {message && (
          <div className="success-message">
            {message}
          </div>
        )}


        <form onSubmit={handleSubmit}>

          <div className="form-group">

            <label>Full Name</label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
            />

          </div>


          <div className="form-group">

            <label>Phone Number</label>

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
            />

          </div>


          <div className="form-actions">

            <button
              type="button"
              className="back-btn"
              onClick={() => navigate("/user/profile")}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-btn"
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>

          </div>

        </form>

      </div>

    </div>

  );

}

export default EditProfile;