import { Navigate, Route, Routes } from "react-router-dom";
import { homePathFor, useAuth } from "./auth";
import RequireRole from "./components/RequireRole";
import AdminHome from "./pages/AdminHome";
import EmployeeHome from "./pages/EmployeeHome";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function Landing() {
  const { user, loading } = useAuth();
  if (loading) return <p className="center-note">Loading…</p>;
  return <Navigate to={user ? homePathFor(user) : "/login"} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/employee" element={<RequireRole role="employee"><EmployeeHome /></RequireRole>} />
      <Route path="/admin" element={<RequireRole role="admin"><AdminHome /></RequireRole>} />
      <Route path="*" element={<Landing />} />
    </Routes>
  );
}
