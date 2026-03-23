import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css'; // Import the CSS file for custom styles
import './Marquee.css'; // Import the CSS file for the marquee


export default function Navbar() {
  const navigate = useNavigate(); // useNavigate hook for programmatic navigation
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth', // Optional: adds smooth scrolling animation
    });
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated'); // Clear authentication flag
    navigate('/login'); // Redirect to login page
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg custom-navbar">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">NAVJEEVAN HOSPITAL</a>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/" onClick={scrollToTop}>Home</Link>
              </li>
              
            </ul>
            {/* Container for right-aligned buttons */}
            {isAuthenticated && (
              <div className="d-flex ms-auto">
                <Link className="btn btn-outline-secondary ms-2" to="/adduser">Add Patient</Link>
                <Link className="btn btn-outline-secondary mx-2" to="/viewusers">View Patients</Link>
                <button className="btn btn-outline-danger mx-2 logout-button" onClick={handleLogout}></button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Marquee Line */}
      <div className="marquee-container">
        <div className="marquee">
          <p>Welcome to Navjeevan Hospital - Your health, our priority!</p>
        </div>
      </div>
    </>
  );
}
