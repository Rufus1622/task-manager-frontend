import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <Link to="/dashboard" className="brand">
        Task Manager
      </Link>

      <button onClick={handleLogout} className="logout-btn">
        Logout
      </button>
    </nav>
  );
}