import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth";

export default function Layout({ title, children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="shell">
      <header className="topbar">
        <strong>Expense Claims</strong>
        <span className="topbar-user">
          {user.name} · {user.role}
          <button className="link-button" onClick={handleLogout}>
            Log out
          </button>
        </span>
      </header>
      <main className="content">
        <h1>{title}</h1>
        {children}
      </main>
    </div>
  );
}
