import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Loader from "./Loader.jsx";

// Wraps a route that requires the visitor to be logged in
export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) return <Loader label="Checking your session" />;
  if (!user) return <Navigate to="/login" replace />;

  return children;
}
