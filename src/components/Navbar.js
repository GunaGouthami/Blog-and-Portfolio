import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const navStyle = {
    background: "#1e293b",
    padding: "15px",
    display: "flex",
    justifyContent: "center",
    gap: "25px"
  };

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    fontSize: "18px",
    fontWeight: "bold"
  };

  return (
    <nav style={navStyle}>
      <Link to="/" style={linkStyle}>Home</Link>
      <Link to="/about" style={linkStyle}>About</Link>
      <Link to="/projects" style={linkStyle}>Projects</Link>
      <Link to="/blog" style={linkStyle}>Blog</Link>
      <Link to="/contact" style={linkStyle}>Contact</Link>
    </nav>
  );
}

export default Navbar;