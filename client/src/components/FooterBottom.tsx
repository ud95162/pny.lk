import React from 'react'
const FooterBottom = () => {
  const currentYear = new Date().getFullYear()
  return (
    <div className="bg-[#1A1A1A] text-gray-400 py-8 px-6 md:px-16 border-t border-gray-800">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <div className="text-sm">
          © {currentYear} PNY Technologies Inc. All rights reserved.
          <br />
          100 Jefferson Road, Parsippany, New Jersey 07054 US
        </div>
        <div className="flex items-center space-x-6">
          <a
            href="#"
            className="hover:text-white transition-colors duration-200"
          >
            Terms of Use
          </a>
          <a
            href="#"
            className="hover:text-white transition-colors duration-200"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="hover:text-white transition-colors duration-200"
          >
            Back to Top
          </a>
        </div>
      </div>
    </div>
  )
}
export default FooterBottom
