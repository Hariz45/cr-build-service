import React, { useState } from "react";
import logo from "../assets/logo.png";
import menubar from "../assets/menubar.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => {
    setOpen(!open);
  };

  const closeMenu = () => {
    setOpen(false);
  };

  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo">
        <div>
          <img
            className="logo-img"
            src={logo}
            alt="company-logo"
            width={100}
          />
        </div>

        <div className="logo-txt">
          <span className="cr">CR BUILDING</span>
          <span className="build">service</span>
        </div>
      </div>

      {/* Desktop Menu */}
      <ul className="nav-links">
        <li><a href="#service">Services</a></li>
        <li><a href="#about">Why Us</a></li>
        <li><a href="#commercial">Commercial</a></li>
        <li><a href="#process">Process</a></li>
        <li><a className="book-btn" href="#contact">Book Now</a></li>
      </ul>

     
      <div className="menu-icon" onClick={toggleMenu}>
        <img src={menubar} alt="menu" width={35} />
      </div>

      
      <ul className={open ? "mobile-menu active" : "mobile-menu"}>
        <li><a href="#service" onClick={closeMenu}>Services</a></li>
        <li><a href="#about" onClick={closeMenu}>Why Us</a></li>
        <li><a href="#commercial" onClick={closeMenu}>Commercial</a></li>
        <li><a href="#process" onClick={closeMenu}>Process</a></li>
        <li><a href="#contact" onClick={closeMenu}>Book Now</a></li>
      </ul>

    </nav>
  );
};

export default Navbar;