import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import Loader from "../components/Loader.jsx";

// Requirement 8: dashboard access is restricted to sessions authenticated by the backend.
export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <Loader label="Checking your session..." fullScreen />;
  return user ? (children || <Outlet />) : <Navigate to="/login" replace />;
}
