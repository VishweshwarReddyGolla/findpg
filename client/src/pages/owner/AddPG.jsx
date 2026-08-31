import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AddPG.css";

function AddPG() {

  const navigate = useNavigate();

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

  const [images, setImages] = useState([]);

  const [previewImages, setPreviewImages] = useState([]);

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleImageChange = (e) => {

    const files = Array.from(e.target.files);

    if (files.length > 5) {

      alert("Maximum 5 images allowed");

      return;

    }

    setImages(files);

    const previews = files.map((file) =>
      URL.createObjectURL(file)
    );

    setPreviewImages(previews);

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    const token = localStorage.getItem("token");

    const data = new FormData();

    data.append("name", formData.name);
    data.append("location", formData.location);
    data.append("address", formData.address);
    data.append("rent", formData.rent);
    data.append(
      "availableRooms",
      formData.availableRooms
    );
    data.append("gender", formData.gender);

    data.append(
      "amenities",
      formData.amenities
        .split(",")
        .map((item) => item.trim())
    );

    data.append(
      "description",
      formData.description
    );

    data.append(
      "contactNumber",
      formData.contactNumber
    );

    images.forEach((image) => {
      data.append("images", image);
    });

    try {

      setLoading(true);

      const response = await axios.post(

        "https://findpg-vub8.onrender.com/api/pgs/add",

        data,

        {
          headers: {

            Authorization: `Bearer ${token}`,

            "Content-Type": "multipart/form-data",

          },
        }

      );

      alert(response.data.message);

      navigate("/owner/my-pgs");

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Something went wrong."
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="addpg-container">

      <div className="addpg-card">

        <h1>Add New PG</h1>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="PG Name"
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="address"
            placeholder="Address"
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="rent"
            placeholder="Rent"
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="availableRooms"
            placeholder="Available Rooms"
            onChange={handleChange}
            required
          />

          <select
            name="gender"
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

          <input
            type="text"
            name="amenities"
            placeholder="Amenities (comma separated)"
            onChange={handleChange}
          />

          <textarea
            name="description"
            placeholder="Description"
            rows="5"
            onChange={handleChange}
          />

          <input
            type="text"
            name="contactNumber"
            placeholder="Contact Number"
            onChange={handleChange}
            required
          />

          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleImageChange}
          />

          <div className="preview-container">

            {previewImages.map((image, index) => (

              <img
                key={index}
                src={image}
                alt="preview"
              />

            ))}

          </div>

          <button
            type="submit"
            disabled={loading}
          >

            {loading
              ? "Adding PG..."
              : "Add PG"}

          </button>

        </form>

      </div>

    </div>

  );

}

export default AddPG;