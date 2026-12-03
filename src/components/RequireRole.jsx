import { Navigate } from "react-router-dom";
import { homePathFor, useAuth } from "../auth";

export default function RequireRole({ role, children }) {
  const { user, loading } = useAuth();
  if (loading) return <p className="center-note">Loading…</p>;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role) return <Navigate to={homePathFor(user)} replace />;
  return children;
}
