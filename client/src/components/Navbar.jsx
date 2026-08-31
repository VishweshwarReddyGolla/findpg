// import { Link, useNavigate } from "react-router-dom";
// import "./Navbar.css";

// function Navbar() {

//   const navigate = useNavigate();

//   const token = localStorage.getItem("token");

//   const user = JSON.parse(localStorage.getItem("user"));

//   const handleLogout = () => {

//     localStorage.removeItem("token");

//     localStorage.removeItem("user");

//     navigate("/login");

//   };

//   return (

//     <nav className="navbar">

//       <div className="navbar-logo">

//         <Link to="/">
//           <h2>PG Finder</h2>
//         </Link>

//       </div>

//       <ul className="navbar-links">

//         <li>
//           <Link to="/">Home</Link>
//         </li>

//         {/* Guest */}

//         {!token && (

//           <>

//             <li>
//               <Link to="/login">Login</Link>
//             </li>

//             <li>
//               <Link to="/register">Register</Link>
//             </li>

//           </>

//         )}

//         {/* User */}

//         {token && user?.role === "user" && (

//           <>

//             <Link to="/user/profile">
//               Profile
//             </Link>
            

//             <li>
//               <button
//                 className="logout-btn"
//                 onClick={handleLogout}
//               >
//                 Logout
//               </button>
//             </li>

//           </>

//         )}

//         {/* Owner */}

//         {token && user?.role === "owner" && (

//           <>

//             <li>
//               <Link to="/owner/dashboard">
//                 Dashboard
//               </Link>
//             </li>

//             <li>
//               <Link to="/owner/add-pg">
//                 Add PG
//               </Link>
//             </li>

//             <li>
//               <button
//                 className="logout-btn"
//                 onClick={handleLogout}
//               >
//                 Logout
//               </button>
//             </li>

//           </>

//         )}

//         {/* Admin */}

//         {token && user?.role === "admin" && (

//           <>

//             <li>
//               <Link to="/admin/dashboard">
//                 Admin Dashboard
//               </Link>
//             </li>

//             <li>
//               <button
//                 className="logout-btn"
//                 onClick={handleLogout}
//               >
//                 Logout
//               </button>
//             </li>

//           </>

//         )}

//       </ul>

//     </nav>

//   );
// }

// export default Navbar;


import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  const isActive = (path) => {
    return location.pathname === path ? "active" : "";
  };

  return (
    <nav className="navbar">

      {/* Logo */}

      <div className="navbar-logo">
        <Link to="/">
          <h2>PG Finder</h2>
        </Link>
      </div>


      {/* Navigation */}

      <ul className="navbar-links">

        {/* Home */}

        <li>
          <Link
            to="/"
            className={isActive("/")}
          >
            Home
          </Link>
        </li>


        {/* Guest */}

        {!token && (
          <>
            <li>
              <Link
                to="/login"
                className={isActive("/login")}
              >
                Login
              </Link>
            </li>

            <li>
              <Link
                to="/register"
                className={isActive("/register")}
              >
                Register
              </Link>
            </li>
          </>
        )}


        {/* User */}

        {token && user?.role === "user" && (
          <>
            <li>
              <Link
                to="/user/profile"
                className={isActive("/user/profile")}
              >
                Profile
              </Link>
            </li>

            <li>
              <button
                className="logout-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </li>
          </>
        )}


        {/* Owner */}

        {token && user?.role === "owner" && (
          <>
            <li>
              <Link
                to="/owner/dashboard"
                className={isActive("/owner/dashboard")}
              >
                Dashboard
              </Link>
            </li>

            <li>
              <Link
                to="/owner/add-pg"
                className={isActive("/owner/add-pg")}
              >
                Add PG
              </Link>
            </li>

            <li>
              <Link
                to="/owner/bookings"
                className={isActive("/owner/bookings")}
              >
                Bookings
              </Link>
            </li>

            <li>
              <button
                className="logout-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </li>
          </>
        )}


        {/* Admin */}

        {token && user?.role === "admin" && (
          <>
            <li>
              <Link
                to="/admin/dashboard"
                className={isActive("/admin/dashboard")}
              >
                Admin Dashboard
              </Link>
            </li>

            <li>
              <button
                className="logout-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </li>
          </>
        )}

      </ul>

    </nav>
  );
}

export default Navbar;