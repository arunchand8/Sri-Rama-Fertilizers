import React, { useState } from "react";
import { Link } from "react-router-dom"; 
import logo from "../assets/logo.webp";
import "./Navbar.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isProductOpen, setIsProductOpen] = useState(false);

  const closeMenu = () => {
    setIsOpen(false);
    setIsProductOpen(false);
  };

  const toggleMenu = () => setIsOpen(!isOpen);

  // 💡 ఫిక్స్: క్లిక్ యాక్షన్ కేవలం మొబైల్ స్క్రీన్స్ లో మాత్రమే పని చేస్తుంది
  const handleProductClick = () => {
    if (window.innerWidth < 992) {
      setIsProductOpen(!isProductOpen);
    }
  };

  // 💡 ఫిక్స్: కీబోర్డ్ యూజర్లు Enter లేదా Space నొక్కినప్పుడు మెనూ ఓపెన్ అవుతుంది
  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleProductClick();
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-brand-green shadow-sm sticky-top">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to="/" onClick={closeMenu}>
          <img
            src={logo}
            alt="Sri Rama Agri Store Logo"
            width="140"
            height="60"
            className="d-inline-block align-top p-1"
          />
        </Link>

        {/* Hamburger Menu Button */}
        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={toggleMenu}
          aria-controls="navbarNav"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`} id="navbarNav">
          <ul className="navbar-nav ms-auto text-center text-lg-start align-items-center gap-2">
            <li className="nav-item">
              <Link className="nav-link fw-medium" to="/" onClick={closeMenu}>
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-medium" to="/about" onClick={closeMenu}>
                About
              </Link>
            </li>

            {/* 💡 ప్రొడక్ట్స్ ట్యాబ్ - యాక్సెసిబిలిటీ మరియు మొబైల్ క్లిక్ సేఫ్ లాజిక్ తో */}
            <li className="nav-item dropdown custom-hover-dropdown">
              <span
                className="nav-link fw-medium dropdown-toggle"
                role="button"
                tabIndex="0"
                style={{ cursor: "pointer", userSelect: "none" }}
                onClick={handleProductClick}
                onKeyDown={handleKeyDown}
                aria-expanded={isProductOpen}
              >
                Products
              </span>

              <ul className={`dropdown-menu text-center text-lg-start border-0 shadow-sm smooth-menu ${isProductOpen ? "show" : ""}`}>
                <li>
                  <Link className="dropdown-item py-2 fw-medium" to="/seeds" onClick={closeMenu}>
                    Seeds
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item py-2 fw-medium" to="/pesticides" onClick={closeMenu}>
                    Pesticides
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item py-2 fw-medium" to="/fertilizers" onClick={closeMenu}>
                    Fertilizers
                  </Link>
                </li>
              </ul>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-medium" to="/contact" onClick={closeMenu}>
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}