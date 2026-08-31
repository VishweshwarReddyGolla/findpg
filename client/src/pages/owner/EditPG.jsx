import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "./EditPG.css";

function EditPG() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    address: "",
    rent: "",
    availableRooms: "",
    gender: "boys",
    amenities: "",
    description: "",
    contactNumber: "",
  });

  useEffect(() => {

    const fetchPG = async () => {

      try {

        const token = localStorage.getItem("token");

        const response = await axios.get(
          `https://findpg-vub8.onrender.com/api/pgs/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const pg = response.data.pg;

        setFormData({
          name: pg.name,
          location: pg.location,
          address: pg.address,
          rent: pg.rent,
          availableRooms: pg.availableRooms,
          gender: pg.gender,
          amenities: pg.amenities.join(", "),
          description: pg.description,
          contactNumber: pg.contactNumber,
        });

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }

    };

    fetchPG();

  }, [id]);


  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setSaving(true);

      const token = localStorage.getItem("token");

      await axios.put(
        `https://findpg-vub8.onrender.com/api/pgs/${id}`,
        {
          ...formData,

          amenities: formData.amenities
            .split(",")
            .map(item => item.trim())
            .filter(item => item !== ""),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("PG Updated Successfully");

      navigate("/owner/my-pgs");

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Unable to update PG"
      );

    } finally {

      setSaving(false);

    }

  };


  if (loading) {

    return (
      <div className="editpg-loading">

        <div className="editpg-spinner"></div>

        <p>Loading PG details...</p>

      </div>
    );

  }


  return (

    <div className="editpg-container">

      {/* Back Button */}

      <button
        className="editpg-back-btn"
        onClick={() => navigate("/owner/my-pgs")}
      >
        ← Back to My PGs
      </button>


      {/* Header */}

      <div className="editpg-header">

        <div>

          <span className="editpg-label">
            PROPERTY MANAGEMENT
          </span>

          <h1>Edit PG</h1>

          <p>
            Update your PG information and property details.
          </p>

        </div>

      </div>


      {/* Form Card */}

      <div className="editpg-card">

        <form onSubmit={handleSubmit}>

          {/* Basic Information */}

          <div className="form-section">

            <div className="section-title">

              <span className="section-icon">
                🏠
              </span>

              <div>
                <h2>Basic Information</h2>
                <p>Update your PG's basic details.</p>
              </div>

            </div>


            <div className="form-grid">

              <div className="form-group">

                <label>PG Name</label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter PG name"
                  required
                />

              </div>


              <div className="form-group">

                <label>Location</label>

                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Example: KPHB, Hyderabad"
                  required
                />

              </div>


              <div className="form-group full-width">

                <label>Address</label>

                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter complete address"
                  required
                />

              </div>

            </div>

          </div>


          {/* Property Details */}

          <div className="form-section">

            <div className="section-title">

              <span className="section-icon">
                📋
              </span>

              <div>
                <h2>Property Details</h2>
                <p>Manage rent, rooms and PG type.</p>
              </div>

            </div>


            <div className="form-grid">

              <div className="form-group">

                <label>Monthly Rent</label>

                <div className="input-with-symbol">

                  <span>₹</span>

                  <input
                    type="number"
                    name="rent"
                    value={formData.rent}
                    onChange={handleChange}
                    placeholder="7500"
                    min="1"
                    required
                  />

                </div>

              </div>


              <div className="form-group">

                <label>Available Rooms</label>

                <input
                  type="number"
                  name="availableRooms"
                  value={formData.availableRooms}
                  onChange={handleChange}
                  placeholder="10"
                  min="0"
                  required
                />

              </div>


              <div className="form-group">

                <label>PG Type</label>

                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                >

                  <option value="boys">
                    Boys
                  </option>

                  <option value="girls">
                    Girls
                  </option>

                  <option value="co-living">
                    Co-Living
                  </option>

                </select>

              </div>


              <div className="form-group">

                <label>Contact Number</label>

                <input
                  type="tel"
                  name="contactNumber"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  placeholder="9876543210"
                  required
                />

              </div>

            </div>

          </div>


          {/* Amenities */}

          <div className="form-section">

            <div className="section-title">

              <span className="section-icon">
                ✨
              </span>

              <div>
                <h2>Amenities</h2>
                <p>
                  Separate multiple amenities using commas.
                </p>
              </div>

            </div>


            <div className="form-group">

              <label>Amenities</label>

              <input
                type="text"
                name="amenities"
                value={formData.amenities}
                onChange={handleChange}
                placeholder="WiFi, Food, Parking, Laundry"
              />

            </div>

          </div>


          {/* Description */}

          <div className="form-section">

            <div className="section-title">

              <span className="section-icon">
                📝
              </span>

              <div>
                <h2>Description</h2>
                <p>
                  Tell users about your PG.
                </p>
              </div>

            </div>


            <div className="form-group">

              <label>PG Description</label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="6"
                placeholder="Describe your PG, nearby facilities, rooms, food and other features..."
              />

            </div>

          </div>


          {/* Actions */}

          <div className="editpg-actions">

            <button
              type="button"
              className="cancel-edit-btn"
              onClick={() => navigate("/owner/my-pgs")}
              disabled={saving}
            >
              Cancel
            </button>


            <button
              type="submit"
              className="update-pg-btn"
              disabled={saving}
            >

              {saving ? (
                <>
                  <span className="button-spinner"></span>
                  Updating...
                </>
              ) : (
                <>
                  ✓ Update PG
                </>
              )}

            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default EditPG;