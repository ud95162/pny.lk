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
      <div className="max-w-20xl mx-auto px-6 md:px-[40px] mt-[20px] mb-[10px] flex items-center justify-between">
        {/* Left section: Logo */}
        <a href="/" className="flex items-center space-x-2">
          <img src="/logo1.png" alt="PNY.lk Logo" className="h-8 w-auto" />
        </a>

        {/* Middle section: Navigation */}
        <nav className="hidden md:flex flex-1 justify-center space-x-10 text-white font-medium text-sm">
          <ScrollLink
            to="solutions"
            smooth={true}
            duration={600}
            className="font-['Roboto'] font-semibold text-[16px] hover:text-gray-300 transition cursor-pointer"
          >
            Solutions
          </ScrollLink>
          <a
            href="#shop"
            className="font-['Roboto'] font-semibold text-[16px] hover:text-gray-300 transition"
          >
            Shop
          </a>
          <a
            href="#support"
            className="font-['Roboto'] font-semibold text-[16px] hover:text-gray-300 transition"
          >
            Support
          </a>
          <a
            href="#contact"
            className="font-['Roboto'] font-semibold text-[16px] hover:text-gray-300 transition"
          >
            Contact
          </a>
        </nav>

        {/* Right section: Button */}
        <div className="hidden md:block">
          <a
            href="#become-dealer"
            className="inline-block z-10 font-['Roboto'] font-semibold text-[16px] bg-white text-black px-[20px] py-[11px] rounded-[6px] shadow transform transition-transform duration-300 ease-in-out hover:scale-105"
          >
            Become Dealer
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
