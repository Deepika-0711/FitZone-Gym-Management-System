import { Navigate } from "react-router-dom";
import { toast } from "react-toastify";

function ProtectedRoute({ children, adminOnly = false }) {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!token || !user) {
    toast.error("Please login to access this page");
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && user.role !== "admin") {
    toast.error("Access denied. Admin access only.");
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
