import React from 'react';
import './Footer.css'; // Import the CSS file for the footer

// Replace with your image paths
import instagramImage from '../Assets/Instagram_icon.png';
import youtubeImage from '../Assets/YouTube_icon.png';
import facebookImage from '../Assets/facebook-logo-2428.png';
import twitterImage from '../Assets/Twitter.png';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-columns">
        {/* First Column: Hospital Name and Address */}
        <div className="footer-col">
          <h2>Navjeevan Hospital</h2>
          <p>123 Health Street, City Name, State, Country</p>
        </div>

        {/* Second Column: Stay in Touch and Social Media Icons */}
        <div className="footer-col">
          <h3>Stay in Touch</h3>
          <div className="social-icons">
            <a href="https://www.instagram.com/_navjeevan_hospital_/" target="_blank" rel="noreferrer">
              <button className="social-button instagram">
                <img src={instagramImage} alt="Instagram" />
              </button>
            </a>
            <a href="https://www.youtube.com/@navjeevanhospital5505" target="_blank" rel="noreferrer">
              <button className="social-button youtube">
                <img src={youtubeImage} alt="YouTube" />
              </button>
            </a>
            <a href="https://www.facebook.com/pages/Navjeevan%20Hospital%20and%20Iccu/210452902304812/" target="_blank" rel="noreferrer">
              <button className="social-button facebook">
                <img src={facebookImage} alt="Facebook" />
              </button>
            </a>
            <a href="https://x.com/narayanahealth" target="_blank" rel="noreferrer">
              <button className="social-button twitter">
                <img src={twitterImage} alt="Twitter" />
              </button>
            </a>
          </div>
        </div>

        {/* Third Column: Copyright */}
        <div className="footer-col">
          <p>© 2024 Navjeevan Hospital. All rights reserved.</p>
          <ul className="footer-bottom-links">
            <li><a href="/privacy-policy">Privacy Policy</a></li>
            <li><a href="/terms-of-use">Terms of Use</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
