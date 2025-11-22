import { useState } from "react";
import "./Navbar.css";
import { FaShoppingCart} from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Navbar() {
 
  return (
    <nav className="navbar">

      <div className="logo">ICONIQUE</div>

      {/* Hamburger Icon */}
      <div className="hamburger" >
        <span></span>
       
      </div>

      {/* Menu Links */}
      <ul className={`nav-links `}>
        <li><Link to="/home">Home</Link></li>
        <li><Link to="/mens">Mens</Link></li>
        <li><Link to="/women">Women</Link></li>
        <li><Link to="/jewellery">Jewellery</Link></li>
        <li><Link to="/electronics">Electronic</Link></li>
        <li><Link to="/cart"> <FaShoppingCart /></Link></li>
        <li><Link to="/">Logout</Link></li>
      </ul>

    </nav>
  );
}
