import "./Footer.css";
import { Link } from "react-router-dom";
import {  FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";


function Footer() {
  return (
    <div className="footer-container">
    <footer className="footer">
      <div className="footer-content">

        {/* Navigation Links */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <Link to="/home">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Policies */}
        <div className="footer-section">
          <h4>Policies</h4>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
        </div>

        {/* Social Media */}
        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-icons">
       
         <FaFacebook color="blue" />
         <FaInstagram color="purple" />
      <FaTwitter color="skyblue" />




          </div>
        </div>
      </div>

      {/* Copyright */}
      <p className="copyright">
        © {new Date().getFullYear()} PetFinder. All rights reserved.
      </p>
    </footer>
    </div>
  );
}

export default Footer;
