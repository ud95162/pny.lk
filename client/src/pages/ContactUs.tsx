import React from 'react'
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  FacebookIcon,
  LinkedinIcon,
  InstagramIcon,
} from 'lucide-react'
export function ContactUs() {
  return (
    <div className="bg-white lg:px-60 p-8 rounded-lg shadow-sm mt-20">
      <h1 className="font-['Roboto'] text-3xl font-bold text-center text-gray-800 mb-12">
        Contact Us
      </h1>
      <div className="grid md:grid-cols-2 gap-12">
        {/* Left Column - Contact Information */}
        <div>
          <h2 className="font-['Roboto'] text-xl font-bold text-gray-800 mb-6">
            LET'S GET IN TOUCH
          </h2>
          <p className="text-gray-700 mb-8">
            We're here to assist you with all your printing needs! Whether you
            have questions about our compatible toners, need support with your
            order, or want to explore partnership opportunities, feel free to
            reach out. Our team is ready to help.
          </p>
          <div className="space-y-1">
            <div className="flex items-start">
              <PhoneIcon className="w-6 h-6 text-blue-600 mt-1 mr-4" />
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Phone</h3>
                <p className="text-gray-600">+94 112 690 174</p>
                <p className="text-gray-600">+94 70 251 0483 (WhatsApp)</p>
              </div>
            </div>
            <div className="flex items-start">
              <MailIcon className="w-6 h-6 text-blue-600 mt-1 mr-4" />
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Email</h3>
                <p className="text-gray-600">info@amida.lk</p>
              </div>
            </div>
            <div className="flex items-start">
              <MapPinIcon className="w-6 h-6 text-blue-600 mt-1 mr-4" />
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Address</h3>
                <p className="text-gray-600">445A, T.B. Jayah Mawatha,</p>
                <p className="text-gray-600">Colombo 10, Sri Lanka</p>
              </div>
            </div>
          </div>
          <div className="mt-9">
            <h3 className="font-bold text-gray-800 mb-4">Connect With Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-600 hover:text-blue-600">
                <FacebookIcon className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-600 hover:text-blue-600">
                <LinkedinIcon className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-600 hover:text-blue-600">
                <InstagramIcon className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
        {/* Right Column - Contact Form */}
        <div>
          <h2 className="font-['Roboto'] text-xl font-bold text-gray-800 mb-6">
            MAKE AN INQUIRY
          </h2>
          <form className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-gray-700 mb-0">
                Name
              </label>
              <input
                type="text"
                id="name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-gray-700 mb-0">
                Email
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-gray-700 mb-0">
                Phone
              </label>
              <input
                type="tel"
                id="phone"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-gray-700 mb-0">
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              ></textarea>
            </div>
            <div className="flex justify-end">
              <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
              Submit Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
