import React from "react";
import "../styles/Navbar.css";

function Navbar({ loggedIn, onLogout, onShowSignup, onShowLogin }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <span role="img" aria-label="logo" className="navbar-icon">🌤️</span>
        <span className="navbar-title">Weather Update</span>
      </div>
      <ul className="navbar-links">
        {!loggedIn ? (
          <>
            <li>
              <button onClick={onShowSignup} className="link-button">
                SignUp
              </button>
            </li>
            <li>
              <button onClick={onShowLogin} className="link-button">
                Login
              </button>
            </li>
          </>
        ) : (
          <li>
            <button onClick={onLogout} className="logout-button">
              Logout
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
