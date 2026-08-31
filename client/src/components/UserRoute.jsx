import { Navigate } from "react-router-dom";

function UserRoute({ children }) {

  const token = localStorage.getItem("token");

  const user = JSON.parse(localStorage.getItem("user"));

  // User not logged in
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  // Logged in but not a user
  if (user.role !== "user") {
    return <Navigate to="/" replace />;
  }

  // Logged in as user
  return children;
}

export default UserRoute;