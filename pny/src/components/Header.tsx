"use client"
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Link as ScrollLink } from 'react-scroll'
import { MenuIcon, XIcon } from 'lucide-react'

const Header = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const isHomePage = pathname === '/' || pathname === '/home'

  useEffect(() => {
    // Handle hash navigation when landing on home page
    const handleHashNavigation = () => {
      if (window.location.hash && isHomePage) {
        const hash = window.location.hash.substring(1) // Remove the #
        const element = document.getElementById(hash)
        if (element) {
          setTimeout(() => {
            element.scrollIntoView({ behavior: 'smooth' })
          }, 100) // Small delay to ensure page is loaded
        }
      }
    }
    
    handleHashNavigation()
    
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isHomePage])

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
      // For other pages, use solid background for better visibility on white backgrounds
      return scrolled ? 'bg-black/80 shadow-lg' : 'bg-black/75 shadow-md'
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
        <Link href="/" className="flex items-center space-x-2">
          <img src="/logo1.png" alt="PNY.lk Logo" className="h-8 w-auto" />
        </Link>
        
        {/* Middle section: Navigation - Desktop */}
        <nav className={`hidden md:flex flex-1 justify-center space-x-10 ${getTextColor()} font-medium text-sm`}>
          {isHomePage ? (
            <ScrollLink
              to="solutions"
              smooth={true}
              duration={600}
              className="font-['Roboto'] font-semibold text-[16px] hover:text-gray-300 transition cursor-pointer"
            >
              Solutions
            </ScrollLink>
          ) : (
            <Link
              href="/#solutions"
              className="font-['Roboto'] font-semibold text-[16px] hover:text-gray-300 transition"
            >
              Solutions
            </Link>
          )}
          
          {isHomePage ? (
            <ScrollLink
              to="shop"
              smooth={true}
              duration={600}
              className="font-['Roboto'] font-semibold text-[16px] hover:text-gray-300 transition cursor-pointer"
            >
              Shop
            </ScrollLink>
          ) : (
            <Link
              href="/products"
              className="font-['Roboto'] font-semibold text-[16px] hover:text-gray-300 transition"
            >
              Shop
            </Link>
          )}
          
          {isHomePage ? (
            <ScrollLink
              to="support"
              smooth={true}
              duration={600}
              className="font-['Roboto'] font-semibold text-[16px] hover:text-gray-300 transition cursor-pointer"
            >
              Support
            </ScrollLink>
          ) : (
            <Link
              href="/#support"
              className="font-['Roboto'] font-semibold text-[16px] hover:text-gray-300 transition"
            >
              Support
            </Link>
          )}
          
          <Link
            href="/contact-us"
            className="font-['Roboto'] font-semibold text-[16px] hover:text-gray-300 transition"
          >
            Contact
          </Link>
        </nav>
        
        {/* Right section: Button - Desktop */}
        <div className="hidden md:block">
          <Link
            href="/become-dealer"
            className="inline-block z-10 font-['Roboto'] font-semibold text-[16px] bg-white text-black px-[20px] py-[11px] rounded-[6px] shadow transform transition-transform duration-300 ease-in-out hover:scale-105"
          >
            Become Dealer
          </Link>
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
            : 'bg-black'
        }`}
      >
        <nav className="px-6 py-4 space-y-4">
          {isHomePage ? (
            <ScrollLink
              to="solutions"
              smooth={true}
              duration={600}
              onClick={closeMobileMenu}
              className="block font-['Roboto'] font-semibold text-[16px] text-white hover:text-gray-300 transition cursor-pointer py-2"
            >
              Solutions
            </ScrollLink>
          ) : (
            <Link
              href="/#solutions"
              onClick={closeMobileMenu}
              className="block font-['Roboto'] font-semibold text-[16px] text-white hover:text-gray-300 transition py-2"
            >
              Solutions
            </Link>
          )}
          
          {isHomePage ? (
            <ScrollLink
              to="shop"
              smooth={true}
              duration={600}
              onClick={closeMobileMenu}
              className="block font-['Roboto'] font-semibold text-[16px] text-white hover:text-gray-300 transition cursor-pointer py-2"
            >
              Shop
            </ScrollLink>
          ) : (
            <Link
              href="/#shop"
              onClick={closeMobileMenu}
              className="block font-['Roboto'] font-semibold text-[16px] text-white hover:text-gray-300 transition py-2"
            >
              Shop
            </Link>
          )}
          
          {isHomePage ? (
            <ScrollLink
              to="support"
              smooth={true}
              duration={600}
              onClick={closeMobileMenu}
              className="block font-['Roboto'] font-semibold text-[16px] text-white hover:text-gray-300 transition cursor-pointer py-2"
            >
              Support
            </ScrollLink>
          ) : (
            <Link
              href="/#support"
              onClick={closeMobileMenu}
              className="block font-['Roboto'] font-semibold text-[16px] text-white hover:text-gray-300 transition py-2"
            >
              Support
            </Link>
          )}
          
          <Link
            href="/contact-us"
            onClick={closeMobileMenu}
            className="block font-['Roboto'] font-semibold text-[16px] text-white hover:text-gray-300 transition py-2"
          >
            Contact
          </Link>
          <div className="pt-4 border-t border-white/20">
            <Link
              href="/become-dealer"
              onClick={closeMobileMenu}
              className="block w-full text-center font-['Roboto'] font-semibold text-[16px] bg-white text-black px-[20px] py-[11px] rounded-[6px] shadow transform transition-transform duration-300 ease-in-out hover:scale-105"
            >
              Become Dealer
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Header