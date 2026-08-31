
// import "./Home.css";
// import PGCard from "../components/PGCard";
// import { useEffect, useState } from "react";
// import axios from "axios";

// function Home() {
//   const [pgs, setPgs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [searchLocation, setSearchLocation] = useState("");

// useEffect(() => {
//   const fetchPGs = async () => {
//     try {
//       const response = await axios.get(
//         "https://findpg-vub8.onrender.com/api/pgs"
//       );

//       const allPGs = response.data.pgs;

//       // Shuffle the array
//       const shuffled = [...allPGs].sort(() => Math.random() - 0.5);

//       // Take only first 5 PGs
//       const featuredPGs = shuffled.slice(0, 5);

//       setPgs(featuredPGs);

//     } catch (err) {
//       setError("Unable to fetch PGs.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   fetchPGs();
// }, []);

//   const filteredPGs = pgs.filter((pg) =>
//     pg.location
//       .toLowerCase()
//       .includes(searchLocation.toLowerCase())
//   );

//   return (
//     <main className="home">

//       {/* Hero Section */}

//       <section className="hero">

//         <h1>Find Your Perfect PG</h1>

//         <p>
//           Discover verified, comfortable and affordable Paying Guest
//           accommodations near your preferred location.
//         </p>

//         <button className="hero-btn">
//           Explore PGs
//         </button>

//       </section>

//       {/* Search Section */}

//       <section className="search-section">

//         <h2>Search PGs</h2>

//         <p>
//           Search PGs by entering your preferred location.
//         </p>

//         <div className="search-container">

//           <input
//             type="text"
//             placeholder="Enter location..."
//             value={searchLocation}
//             onChange={(e) =>
//               setSearchLocation(e.target.value)
//             }
//           />

//           <button>
//             Search
//           </button>

//         </div>

//       </section>

//       {/* Featured PGs */}

//       <section className="featured">

//         <h2>Featured PGs</h2>

//         {loading && (
//           <h2 className="loading">
//             Loading PGs...
//           </h2>
//         )}

//         {error && (
//           <h2 className="error">
//             {error}
//           </h2>
//         )}

//         {!loading && !error && filteredPGs.length === 0 && (
//           <h3>No PGs Found.</h3>
//         )}

//         {!loading && !error && (

//           <div className="pg-container">

//             {filteredPGs.map((pg) => (

//               <PGCard
//                 key={pg._id}
//                 id={pg._id}
//                 image={`https://findpg-vub8.onrender.com/${pg.images[0]}`}
//                 name={pg.name}
//                 location={pg.location}
//                 rent={pg.rent}
//                 rating={pg.rating}
//               />

//             ))}

//           </div>

//         )}

//       </section>

//     </main>
//   );
// }

// export default Home;
import API_URL from "../api";
import "./Home.css";
import PGCard from "../components/PGCard";
import { useEffect, useRef, useState } from "react";
import axios from "axios";

function Home() {
  const [pgs, setPgs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchLocation, setSearchLocation] = useState("");

  // Reference for Featured PG section
  const featuredRef = useRef(null);

  useEffect(() => {
    const fetchPGs = async () => {
      try {
        const response = await axios.get(
          `${API_URL}/api/pgs`
        );
        

        const allPGs = response.data.pgs;

        // Shuffle PGs
        const shuffled = [...allPGs].sort(
          () => Math.random() - 0.5
        );

        // Show only 5 featured PGs
        const featuredPGs = shuffled.slice(0, 5);

        setPgs(featuredPGs);

      } catch (err) {
        console.error(err);
        setError("Unable to fetch PGs.");
      } finally {
        setLoading(false);
      }
    };

    fetchPGs();
  }, []);


  // Filter PGs by location
  const filteredPGs = pgs.filter((pg) =>
    pg.location
      ?.toLowerCase()
      .includes(searchLocation.toLowerCase())
  );


  // Scroll to Featured PGs
  const handleExplore = () => {
    featuredRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };


  // Search button
  const handleSearch = () => {
    featuredRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };


  return (
    <main className="home-page">

      {/* ======================================
          HERO SECTION
      ====================================== */}

      <section className="hero">

        <div className="hero-overlay"></div>

        <div className="hero-content">

          <span className="hero-small-text">
            FIND YOUR NEXT HOME
          </span>

          <h1>
            Find Your
            <br />
            Perfect PG
          </h1>

          <p>
            Discover verified, comfortable and affordable
            Paying Guest accommodations near your
            preferred location.
          </p>

          <button
            className="hero-btn"
            onClick={handleExplore}
          >
            <span className="search-icon">⌕</span>

            Explore PGs

            <span className="arrow-icon">→</span>
          </button>

        </div>


        {/* Scroll indicator */}

        <button
          className="hero-scroll"
          onClick={handleExplore}
          aria-label="Explore PGs"
        >
          ↓
        </button>

      </section>


      {/* ======================================
          SEARCH SECTION
      ====================================== */}

      <section className="search-section">

        <div className="search-decoration decoration-left"></div>

        <div className="search-decoration decoration-right"></div>

        <div className="search-content">

          <span className="section-label">
            FIND YOUR STAY
          </span>

          <h2>
            Search PGs
          </h2>

          <p>
            Search PGs by entering your preferred location.
          </p>


          <div className="search-container">

            <div className="location-input">

              <span className="location-icon">
                ♧
              </span>

              <input
                type="text"
                placeholder="Enter location (e.g., KPHB, Hyderabad)"
                value={searchLocation}
                onChange={(e) =>
                  setSearchLocation(e.target.value)
                }
              />

            </div>


            <button
              className="search-btn"
              onClick={handleSearch}
            >
              <span>⌕</span>
              Search
            </button>

          </div>

        </div>

      </section>


      {/* ======================================
          FEATURED PG SECTION
      ====================================== */}

      <section
        className="featured"
        ref={featuredRef}
        id="featured-pgs"
      >

        <div className="featured-header">

          <span className="section-label">
            EXPLORE OUR PROPERTIES
          </span>

          <h2>
            Featured PGs
          </h2>

          <div className="heading-line"></div>

          <p>
            Discover comfortable and affordable
            accommodations in your preferred location.
          </p>

        </div>


        {/* Loading */}

        {loading && (
          <div className="state-box loading-box">
            <div className="loading-spinner"></div>

            <span>
              Loading PGs...
            </span>
          </div>
        )}


        {/* Error */}

        {error && (
          <div className="state-box error-box">
            <span className="state-icon">!</span>

            <span>
              {error}
            </span>
          </div>
        )}


        {/* No PGs */}

        {!loading &&
          !error &&
          filteredPGs.length === 0 && (
            <div className="no-pgs">

              <div className="no-pg-icon">
                🏢
              </div>

              <h3>
                No PGs Found
              </h3>

              <p>
                Try searching for another location.
              </p>

            </div>
          )}


        {/* PG Cards */}

        {!loading &&
          !error &&
          filteredPGs.length > 0 && (

            <div className="pg-container">

              {filteredPGs.map((pg) => (

                <PGCard
                  key={pg._id}
                  id={pg._id}
                  image={
                    pg.images?.length > 0
                      ? `${API_URL}/${pg.images[0]}`
                      : "/placeholder-pg.jpg"
                  }
                  name={pg.name}
                  location={pg.location}
                  rent={pg.rent}
                  rating={pg.rating}
                />

              ))}

            </div>

          )}

      </section>

    </main>
  );
}

export default Home;