import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { site } from "../siteConfig.js";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="brand">
          {site.name}<span>.</span>
        </Link>
        <nav className="nav-links">
          <NavLink to="/" end>Work</NavLink>
          <a href="/#about">About</a>
          <a href="/#contact">Contact</a>
          {user ? (
            <>
              <NavLink to="/admin">Dashboard</NavLink>
              <button className="btn btn-ghost btn-sm" onClick={handleLogout}>
                Log out
              </button>
            </>
          ) : (
            <NavLink to="/login" className="nav-login">Admin</NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
