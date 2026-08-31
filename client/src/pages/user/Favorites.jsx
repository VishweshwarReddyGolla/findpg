import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Favorites.css";

function Favorites() {

  const navigate = useNavigate();

  const [favorites, setFavorites] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [removeLoading, setRemoveLoading] = useState(null);


  // Fetch favorites
  useEffect(() => {

    fetchFavorites();

  }, []);


  const fetchFavorites = async () => {

    try {

      const token = localStorage.getItem("token");

      if (!token) {

        navigate("/login");

        return;

      }

      const response = await axios.get(
        "https://findpg-vub8.onrender.com/api/favorites",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setFavorites(
        response.data.favorites || []
      );

    } catch (error) {

      console.log(error);

      setError(
        error.response?.data?.message ||
          "Unable to fetch favorites."
      );

    } finally {

      setLoading(false);

    }

  };


  // Remove favorite
  const handleRemoveFavorite = async (
    favoriteId
  ) => {

    const confirmRemove = window.confirm(
      "Remove this PG from favorites?"
    );

    if (!confirmRemove) {
      return;
    }

    try {

      const token =
        localStorage.getItem("token");

      setRemoveLoading(favoriteId);

      const response = await axios.delete(
        `https://findpg-vub8.onrender.com/api/favorites/${favoriteId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(response.data.message);

      // Remove from UI immediately
      setFavorites((prevFavorites) =>
        prevFavorites.filter(
          (favorite) =>
            favorite._id !== favoriteId
        )
      );

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
          "Unable to remove favorite."
      );

    } finally {

      setRemoveLoading(null);

    }

  };


  if (loading) {

    return (
      <h2 className="favorites-loading">
        Loading Favorites...
      </h2>
    );

  }


  if (error) {

    return (
      <h2 className="favorites-error">
        {error}
      </h2>
    );

  }


  return (

    <div className="favorites-page">

      <div className="favorites-header">

        <h1>❤️ My Favorites</h1>

        <p>
          PGs you have saved for later
        </p>

      </div>


      {favorites.length === 0 ? (

        <div className="no-favorites">

          <div className="empty-icon">
            ❤️
          </div>

          <h2>
            No Favorites Yet
          </h2>

          <p>
            Start exploring PGs and save
            your favorite ones.
          </p>

          <button
            onClick={() => navigate("/")}
          >
            Explore PGs
          </button>

        </div>

      ) : (

        <div className="favorites-grid">

          {favorites.map((favorite) => {

            const pg = favorite.pg;

            return (

              <div
                className="favorite-card"
                key={favorite._id}
              >

                {/* PG Image */}

                <img
                  src={
                    pg?.images?.length > 0
                      ? `https://findpg-vub8.onrender.com/${pg.images[0]}`
                      : "https://via.placeholder.com/350x220"
                  }
                  alt={pg?.name || "PG"}
                />


                <div className="favorite-details">

                  <h2>
                    {pg?.name}
                  </h2>

                  <p>
                    📍 {pg?.location}
                  </p>

                  <p>
                    💰 ₹{pg?.rent} / month
                  </p>

                  <p>
                    🛏️ Available Rooms:{" "}
                    {pg?.availableRooms}
                  </p>


                  <div className="favorite-actions">

                    <button
                      className="view-btn"
                      onClick={() =>
                        navigate(
                          `/pgs/${pg._id}`
                        )
                      }
                    >
                      View PG
                    </button>


                    <button
                      className="remove-btn"
                      onClick={() =>
                        handleRemoveFavorite(
                          favorite._id
                        )
                      }
                      disabled={
                        removeLoading ===
                        favorite._id
                      }
                    >

                      {removeLoading ===
                      favorite._id
                        ? "Removing..."
                        : "Remove"}

                    </button>

                  </div>

                </div>

              </div>

            );

          })}

        </div>

      )}

    </div>

  );

}

export default Favorites;