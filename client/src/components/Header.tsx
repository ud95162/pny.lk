import React, { useEffect, useState } from 'react'
import { Link as ScrollLink } from 'react-scroll'
import { MenuIcon, XIcon } from 'lucide-react'

const Header = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isHomePage, setIsHomePage] = useState(false)

  useEffect(() => {
    // Check if current page is home page
    const checkHomePage = () => {
      const currentPath = window.location.pathname
      setIsHomePage(currentPath === '/' || currentPath === '/home')
    }
    
    checkHomePage()
    
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
  }

  // Dynamic background logic
  const getHeaderBackground = () => {
    if (isHomePage) {
      return scrolled ? 'bg-black/80 shadow-md backdrop-blur' : 'bg-transparent'
    } else {
      // For other pages, always show background
      return scrolled ? 'bg-black/90 shadow-lg backdrop-blur' : 'bg-black/70 backdrop-blur'
    }
  }

  // Dynamic text color logic
  const getTextColor = () => {
    if (isHomePage) {
      return 'text-white'
    } else {
      return 'text-white'
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${getHeaderBackground()}`}
    >
      <div className="max-w-20xl mx-auto px-6 md:px-[40px] mt-[20px] mb-[10px] flex items-center justify-between">
        {/* Left section: Logo */}
        <a href="/" className="flex items-center space-x-2">
          <img src="/logo1.png" alt="PNY.lk Logo" className="h-8 w-auto" />
        </a>
        
        {/* Middle section: Navigation - Desktop */}
        <nav className={`hidden md:flex flex-1 justify-center space-x-10 ${getTextColor()} font-medium text-sm`}>
          <ScrollLink
            to="solutions"
            smooth={true}
            duration={600}
            className="font-['Roboto'] font-semibold text-[16px] hover:text-gray-300 transition cursor-pointer"
          >
            Solutions
          </ScrollLink>
          <ScrollLink
            to="shop"
            smooth={true}
            duration={600}
            className="font-['Roboto'] font-semibold text-[16px] hover:text-gray-300 transition"
          >
            Shop
          </ScrollLink>
          <a
            href="#support"
            className="font-['Roboto'] font-semibold text-[16px] hover:text-gray-300 transition"
          >
            Support
          </a>
          <a
            href="/contact-us"
            className="font-['Roboto'] font-semibold text-[16px] hover:text-gray-300 transition"
          >
            Contact
          </a>
        </nav>
        
        {/* Right section: Button - Desktop */}
        <div className="hidden md:block">
          <a
            href="#become-dealer"
            className="inline-block z-10 font-['Roboto'] font-semibold text-[16px] bg-white text-black px-[20px] py-[11px] rounded-[6px] shadow transform transition-transform duration-300 ease-in-out hover:scale-105"
          >
            Become Dealer
          </a>
        </div>
        
        {/* Mobile menu button */}
        <button
          onClick={toggleMobileMenu}
          className={`md:hidden ${getTextColor()} p-2 hover:bg-white/10 rounded-md transition-colors`}
          aria-label="Toggle mobile menu"
        >
          {mobileMenuOpen ? (
            <XIcon className="h-6 w-6" />
          ) : (
            <MenuIcon className="h-6 w-6" />
          )}
        </button>
      </div>
      
      {/* Mobile Navigation Menu */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out ${
          mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
        } ${
          isHomePage 
            ? (scrolled ? 'bg-black/90' : 'bg-black/80') 
            : 'bg-black/90'
        } backdrop-blur`}
      >
        <nav className="px-6 py-4 space-y-4">
          <ScrollLink
            to="solutions"
            smooth={true}
            duration={600}
            onClick={closeMobileMenu}
            className="block font-['Roboto'] font-semibold text-[16px] text-white hover:text-gray-300 transition cursor-pointer py-2"
          >
            Solutions
          </ScrollLink>
          <a
            href="#shop"
            onClick={closeMobileMenu}
            className="block font-['Roboto'] font-semibold text-[16px] text-white hover:text-gray-300 transition py-2"
          >
            Shop
          </a>
          <a
            href="#support"
            onClick={closeMobileMenu}
            className="block font-['Roboto'] font-semibold text-[16px] text-white hover:text-gray-300 transition py-2"
          >
            Support
          </a>
          <a
            href="#contact"
            onClick={closeMobileMenu}
            className="block font-['Roboto'] font-semibold text-[16px] text-white hover:text-gray-300 transition py-2"
          >
            Contact
          </a>
          <div className="pt-4 border-t border-white/20">
            <a
              href="#become-dealer"
              onClick={closeMobileMenu}
              className="block w-full text-center font-['Roboto'] font-semibold text-[16px] bg-white text-black px-[20px] py-[11px] rounded-[6px] shadow transform transition-transform duration-300 ease-in-out hover:scale-105"
            >
              Become Dealer
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Header