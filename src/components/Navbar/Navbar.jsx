import { useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

// ✅ VERY IMPORTANT: Make sure this path is correct for your folder structure.
// This is the most common source of errors.
import logo from "../Assets/sambhav-logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleRef = useRef(null);
  // This function closes the mobile menu when a link is clicked
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar" aria-label="Main navigation" onKeyDown={event => { if (event.key === "Escape" && isOpen) { closeMenu(); toggleRef.current?.focus(); } }}>
      {/* Logo */}
      <Link to="/" className="nav-logo" onClick={closeMenu}>
        <img src={logo} alt="Sambhav Logo" />
      </Link>

      {/* Hamburger Button */}
      <button
        className={`hamburger ${isOpen ? "active" : ""}`}
        type="button" ref={toggleRef} aria-label={isOpen ? "Close navigation" : "Open navigation"} aria-controls="main-navigation" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}
      >
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
      </button>

      {/* Navigation Links */}
      <ul id="main-navigation" className={`nav-links ${isOpen ? "open" : ""}`}>
        <li><NavLink end to="/" onClick={closeMenu}>Home</NavLink></li>
        <li><NavLink to="/about" onClick={closeMenu}>About</NavLink></li>
        <li><NavLink to="/events" onClick={closeMenu}>Events</NavLink></li>
        <li><NavLink to="/leaderboard" onClick={closeMenu}>Leaderboard</NavLink></li>
        <li><NavLink to="/faq" onClick={closeMenu}>FAQ</NavLink></li>
        <li><NavLink to="/contact" onClick={closeMenu}>Contact</NavLink></li>
      </ul>
    </nav>
  );
}
