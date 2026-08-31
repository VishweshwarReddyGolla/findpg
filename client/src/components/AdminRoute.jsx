import { Navigate } from "react-router-dom";

function AdminRoute({ children }) {

  const token = localStorage.getItem("token");

  const user = JSON.parse(localStorage.getItem("user"));

  // User is not logged in
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // User is not admin
  if (!user || user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  // User is admin
  return children;
}

export default AdminRoute;