// import "./PGCard.css";
// import { Link } from "react-router-dom";

// function PGCard({
//   id,
//   image,
//   name,
//   location,
//   rent,
//   rating
// }) {

//   return (

//     <div className="pg-card">

//       <img
//         src={image}
//         alt={name}
//         className="pg-image"
//       />

//       <div className="pg-details">

//         <h3>{name}</h3>

//         <p>📍 {location}</p>

//         <p>💰 ₹{rent} / month</p>

//         <p>⭐ {rating}</p>

//         <Link to={`/pgs/${id}`}>
//           <button>View Details</button>
//         </Link>

//       </div>

//     </div>

//   );
// }

// export default PGCard;

import "./PGCard.css";
import { Link } from "react-router-dom";

function PGCard({
  id,
  image,
  name,
  location,
  rent,
  rating,
}) {
  return (
    <div className="pg-card">

      {/* Image Section */}
      <div className="pg-image-container">

        <img
          src={image}
          alt={name}
          className="pg-image"
          onError={(e) => {
            e.target.src = "/placeholder-pg.jpg";
          }}
        />

        {/* Rating */}
        <div className="pg-rating">
          <span>★</span>
          {rating || "New"}
        </div>

      </div>


      {/* Details */}
      <div className="pg-details">

        <h3 className="pg-name">
          {name}
        </h3>


        {/* Location */}
        <p className="pg-location">
          <span className="location-icon">📍</span>

          <span>
            {location}
          </span>
        </p>


        {/* Price */}
        <div className="pg-price-section">

          <div>
            <span className="price-label">
              Starting from
            </span>

            <div className="pg-price">
              ₹{rent}

              <span>
                / month
              </span>
            </div>
          </div>

        </div>


        {/* Button */}
        <Link
          to={`/pgs/${id}`}
          className="view-details-link"
        >
          <button className="view-details-btn">
            View Details

            <span className="button-arrow">
              →
            </span>
          </button>
        </Link>

      </div>

    </div>
  );
}

export default PGCard;