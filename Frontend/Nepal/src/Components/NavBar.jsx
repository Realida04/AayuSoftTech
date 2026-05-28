import React from "react";
import "./NavBar.css";
import logo from "../Images/Nepalflag.png";
import { Link } from "react-router-dom";

function NavBar() {
  return (
    <nav className="navBar">
      {/* Logo */}
      <div className="logo">
        <img src={logo} alt="Logo" />
      </div>

      {/* Links */}
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/festival">Festivals</Link></li>
        <li><Link to="/heritage">Gallery</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        
      </ul>
    </nav>
  );
}

export default NavBar;