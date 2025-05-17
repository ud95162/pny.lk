import React, { useEffect, useState } from "react";
import { Link as ScrollLink } from "react-scroll";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-black/80 shadow-md backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-16 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center space-x-2">
          <img src="/logo1.png" alt="PNY.lk Logo" className="h-8 w-auto" />
        </a>

        {/* Navigation */}
        <nav className="hidden md:flex space-x-8 text-white font-medium text-sm">
          <ScrollLink
            to="solutions"
            smooth={true}
            duration={600}
            className="hover:text-gray-300 transition cursor-pointer"
          >
            Solutions
          </ScrollLink>
          <a href="#shop" className="hover:text-gray-300 transition">
            Shop
          </a>
          <a href="#support" className="hover:text-gray-300 transition">
            Support
          </a>
          <a href="#contact" className="hover:text-gray-300 transition">
            Contact
          </a>
        </nav>

        {/* Button */}
        <div>
          <a
            href="#become-dealer"
            className="bg-white text-black font-medium text-sm px-4 py-2 rounded shadow hover:bg-gray-200 transition"
          >
            Become Dealer
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
