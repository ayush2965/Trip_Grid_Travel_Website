import "./Navbar.css";
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  const handleSignUpClick = () => {
    navigate("/signup");
  };

  const handlePlanClick = () => {
    navigate("/plan");
  };

  
  const handleServicesClick = (e) => {
    e.preventDefault();
    if (location.pathname !== "/") {
      
      navigate("/", { state: { scrollToServices: true } });
    } else {
      
      const section = document.getElementById("services-section");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        TRIP GRID
        <img
          src="https://img.icons8.com/?size=100&id=25055&format=png&color=000000"
          alt="Logo"
          className="logo-img"
        />
      </div>

      <div className="navbar-links">
        <a href="/">Home</a>
        <a href="#services" onClick={handleServicesClick}>Services</a>
        <a href="/plan">Plan</a>
        <a href="/about">About Us</a>
        <a href="#contact">Contact Us</a>

        {!user ? (
          <a href="#signup">
            <button className="signup-button" onClick={handleSignUpClick}>
              Sign Up
            </button>
          </a>
        ) : (
          <div
            className="profile-container"
            onMouseEnter={() => setShowDropdown(true)}
            onMouseLeave={() => setShowDropdown(false)}
          >
            <button className="signup-button">Profile</button>
            {showDropdown && (
              <div className="profile-dropdown">
                <p>Welcome, {user.fullName}!</p>
                <button className="logout-button" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
