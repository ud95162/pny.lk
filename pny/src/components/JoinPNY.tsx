import React from 'react'
const JoinPNY = () => {
  return (
    <section className="relative w-full min-h-[500px] bg-black overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/Mask group.png"
          alt="World Network Map"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/10" />
      </div>
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 py-24 min-h-[500px] flex flex-col justify-center">
        <div className="max-w-3xl text-center md:text-left">
          <h2 className="text-white text-4xl md:text-5xl font-bold mb-6 font-['Roboto',sans-serif]">
            JOIN THE PNY FAMILY
          </h2>
          <p className="text-gray-200 text-lg mb-10 leading-relaxed max-w-2xl mx-auto md:mx-0">
            PNY delivers solutions in over 50 countries. Our professional,
            enterprise and OEM products are available from leading system
            builders, B2B providers, DMRs, e-tailers, resellers and
            distributors.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-sm hover:bg-white hover:text-black transition-all duration-200 font-medium text-sm uppercase tracking-wider"
              onClick={() => window.location.href = '/contact-us'}
            >
              CONTACT WITH US
            </button>
            <button
              className="bg-white text-black px-8 py-3 rounded-sm hover:bg-gray-200 transition-colors duration-200 font-medium text-sm uppercase tracking-wider"
              onClick={() => window.location.href = '/become-dealer'}
            >
              Become a Dealer
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
export default JoinPNY
