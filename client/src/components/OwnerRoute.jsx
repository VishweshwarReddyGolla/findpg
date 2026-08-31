import { Navigate } from "react-router-dom";

function OwnerRoute({ children }) {

  const token = localStorage.getItem("token");

  const user = JSON.parse(localStorage.getItem("user"));

  // User is not logged in
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // User is logged in but not an owner
  if (!user || user.role !== "owner") {
  return <Navigate to="/" replace />;
}

  // Logged in as owner
  return children;
}

export default OwnerRoute;