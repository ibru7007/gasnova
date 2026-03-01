import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ role }) => {
  const { user } = useAuth();

  // Not logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Role-based protection
  if (role && user.role !== role) {

    // If admin trying to access user page
    if (user.role === "admin") {
      return <Navigate to="/admin-dashboard" replace />;
    }

    // If normal user trying to access admin page
    if (user.role === "user") {
      return <Navigate to="/user-dashboard" replace />;
    }
  }

  return <Outlet />;
};

export default ProtectedRoute;
