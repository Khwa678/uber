import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path ? "active" : "";

  return (
    <div className="navbar">
      <div className="navbar-logo">ZYRO</div>

      <div className="navbar-links">
        <Link to="/home" className={isActive("/home")}>Home</Link>
        <Link to="/ride/bike" className={isActive("/ride/bike")}>🚲 Bike</Link>
        <Link to="/ride/car" className={isActive("/ride/car")}>🚗 Car</Link>
        <Link to="/trips" className={isActive("/trips")}>Trips</Link>
        <Link to="/about" className={isActive("/about")}>About</Link>
        <Link to="/profile" className={isActive("/profile")}>Profile</Link>
      </div>
    </div>
  );
}
