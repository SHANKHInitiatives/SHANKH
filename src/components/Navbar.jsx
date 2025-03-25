import React, { useState } from "react";
import { Menu, X } from "lucide-react"; // Icons for menu toggle
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-gradient-to-r from-orange-300 to-orange-500 shadow-lg z-50">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo Section */}
        <a href="/" className="flex items-center space-x-3">
          <div className="flex items-center justify-center">
            <img src="logo.png" alt="SHANKH Logo" className="w-14 h-14" />
          </div>
          {/* <span className="text-white text-xl font-bold tracking-wide">SHANKH</span> */}
        </a>
        
        {/* Sanskrit Motto */}
        <div className="text-black font-semibold text-xl lg:text-2xl">
         Shankh Inititatives
        </div>
        
        {/* Desktop Navigation */}
        <ul className="hidden md:flex space-x-8 text-black font-medium text-lg">
          <li>
            <Link to="/" className="hover:text-gray-300 transition">Home</Link>
          </li>
          <li>
            <Link to="/aboutus" className="hover:text-gray-300 transition">About</Link>
          </li>
          <li>
            <Link to="/programs" className="hover:text-gray-300 transition">Programs</Link>
          </li>
          <li>
            <Link to="/galary" className="hover:text-gray-300 transition">Gallery</Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-gray-300 transition">Contact</Link>
          </li>
        </ul>
        
        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white text-3xl focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>
      
      {/* Mobile Menu - Animated with auto height */}
      <div 
        className={`md:hidden w-1/2 bg-orange-800 shadow-xl transform transition-transform duration-300 ease-in-out absolute right-0 z-40 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <ul className="flex flex-col items-center px-4  py-6  space-y-4 text-white font-medium text-xl">
          <li>
            <Link to="/" className="hover:text-gray-300 transition-colors duration-200" onClick={() => setMenuOpen(false)}>Home</Link>
          </li>
          <li>
            <Link to="/aboutus" className="hover:text-gray-300 transition-colors duration-200" onClick={() => setMenuOpen(false)}>About</Link>
          </li>
          <li>
            <Link to="/programs" className="hover:text-gray-300 transition-colors duration-200" onClick={() => setMenuOpen(false)}>Programs</Link>
          </li>
          <li>
            <Link to="/galary" className="hover:text-gray-300 transition-colors duration-200" onClick={() => setMenuOpen(false)}>Gallery</Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-gray-300 transition-colors duration-200" onClick={() => setMenuOpen(false)}>Contact</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;