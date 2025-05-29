import React from 'react'
import { PhoneIcon, MailIcon, MapPinIcon } from 'lucide-react'
import ContactForm from './form/ContactForm'

const ContactPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 mt-6">
      <div className="text-center mb-9">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-10">
          Contact Us
        </h1> 
      </div>
      
      <div className="grid md:grid-cols-2 mb-4 ml-3 md:ml-15 lg:ml-30 md:mr-15 lg:mr-30 gap-0">
        
        {/* Contact Information */}
        <div className="space-y-8">
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-7 ">
              LET&apos;S GET IN TOUCH
            </h2>
            <p className="text-gray-700 text-base mb-12 md:mr-7 lg:mr-15">
                  We’re here to assist you with all your printing needs! Whether
                  you have questions about our compatible toners, need support
                  with your order, or want to explore partnership opportunities,
                  feel free to reach out. Our team is ready to help.
                </p>
            <div className="space-y-6">
              <div className="flex items-start">
                
                <div className="flex-shrink-0">
                  <PhoneIcon className="w-6 h-6 text-blue-600 mt-1" />
                </div>
                <div className="ml-4">
                  <p className="text-gray-800 font-medium">Phone</p>
                  <a
                    href="tel:+94112690174"
                    className="text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    +94 112 690 174
                  </a>
                  <br />
                  <a
                    href="https://wa.me/94702510483"
                    className="text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    +94 70 251 0483 (WhatsApp)
                  </a>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <MailIcon className="w-6 h-6 text-blue-600 mt-1" />
                </div>
                <div className="ml-4">
                  <p className="text-gray-800 font-medium">Email</p>
                  <a
                    href="mailto:info@amida.lk"
                    className="text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    info@amida.lk
                  </a>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <MapPinIcon className="w-6 h-6 text-blue-600 mt-1" />
                </div>
                <div className="ml-4">
                  <p className="text-gray-800 font-medium">Address</p>
                  <p className="text-gray-600">
                    445A, T.B. Jayah Mawatha,
                    <br />
                    Colombo 10, Sri Lanka
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800 mt-12 mb-4">
              Connect With Us
            </h2>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/Amidasrilanka"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-600 transition-colors"
                aria-label="Facebook"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/amida-toner-srilanka/posts/?feedView=all"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-600 transition-colors"
                aria-label="LinkedIn"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/amida_toner_srilanka/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-600 transition-colors"
                aria-label="Instagram"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 2.163c3.2 0 3.588.012 4.846.07 1.2.057 2.115.245 2.915 1.045.8.8.988 1.715 1.045 2.915.058 1.258.07 1.646.07 4.846s-.012 3.588-.07 4.846c-.057 1.2-.245 2.115-1.045 2.915-.8.8-1.715.988-2.915 1.045-1.258.057-1.646.07-4.846.07s-3.588-.012-4.846-.07c-1.2-.057-2.115-.245-2.915-1.045-.8-.8-.988-1.715-1.045-2.915-.057-1.258-.07-1.646-.07-4.846s.012-3.588.07-4.846c.057-1.2.245-2.115 1.045-2.915.8-.8 1.715-.988 2.915-1.045 1.258-.058 1.646-.07 4.846-.07zm0-2.163c-3.253 0-3.663.012-4.946.072-1.288.062-2.336.29-3.236.79-.886.493-1.625 1.232-2.118 2.118-.5.9-.728 1.948-.79 3.236-.06 1.283-.072 1.693-.072 4.946s.012 3.663.072 4.946c.062 1.288.29 2.336.79 3.236.493.886 1.232 1.625 2.118 2.118.9.5 1.948.728 3.236.79 1.283.06 1.693.072 4.946.072s3.663-.012 4.946-.072c1.288-.062 2.336-.29 3.236-.79.886-.493 1.625-1.232 2.118-2.118.5-.9.728-1.948.79-3.236.06-1.283.072-1.693.072-4.946s-.012-3.663-.072-4.946c-.062-1.288-.29-2.336-.79-3.236-.493-.886-1.232-1.625-2.118-2.118-.9-.5-1.948-.728-3.236-.79-1.283-.06-1.693-.072-4.946-.072zM12 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.324a4.162 4.162 0 1 1 0-8.324 4.162 4.162 0 0 1 0 8.324zm6.406-9.262a1.47 1.47 0 1 1-2.94 0 1.47 1.47 0 0 1 2.94 0z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        {/* Contact Form */}
        <ContactForm />
      </div>
    </div>
  )
}
export default ContactPage
