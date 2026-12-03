import React, { useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";

const Navbar = () => {
  const [showmenu, setShowmenu] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-dark-100/90 backdrop-blur-sm py-4 px-6 md:px-8 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo - Left Side */}
        <div>
          <a href="#home" className="text-2xl md:text-3xl font-bold text-white">
            Shruti
            <span className="text-purple"> Magar</span>
            <span className="inline-block w-3 h-3 bg-purple rounded-full ml-1"></span>
          </a>
        </div>

        {/* Desktop Navigation - Right Side */}
        <div className="hidden md:flex items-center space-x-6 lg:space-x-10">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="relative text-white/80 transition duration-300 hover:text-purple group"
            >
              <span>{link.name}</span>

              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden text-white">
          {showmenu ? (
            <FaXmark
              onClick={() => setShowmenu(false)}
              className="text-2xl cursor-pointer"
            />
          ) : (
            <FaBars
              onClick={() => setShowmenu(true)}
              className="text-2xl cursor-pointer"
            />
          )}
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {showmenu && (
        <div className="md:hidden mt-4 bg-dark-300 rounded-lg p-6 flex flex-col items-center space-y-6 shadow-lg">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              onClick={() => setShowmenu(false)}
              className="relative text-white/80 transition duration-300 hover:text-purple group"
            >
              <span>{link.name}</span>

              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
