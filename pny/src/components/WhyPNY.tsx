import React from 'react'
const WhyPNY = () => {
  return (
    <section id="whypny"  className="relative w-full min-h-[300px] overflow-hidden ">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0 h-[500px]">
        <img
          src="/Image2.png"
          alt="PNY Products Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 py-24 min-h-[500px] flex flex-col justify-center">
        <div className="max-w-2xl text-center md:text-center lg:text-left">
          <h2 className="text-white text-4xl md:text-5xl font-bold mb-4 font-['Roboto',sans-serif]">
            WHY PNY?
          </h2>
          <h3 className="text-white text-xl md:text-2xl mb-6 font-['Helvetica',sans-serif]">
            WE ARE A MULTI-PRODUCT SOLUTION
          </h3>
          <p className="text-gray-300 text-lg mb-8 leading-relaxed">
            PNY delivers solutions in over 50 countries. Our professional,
            enterprise and OEM products are available from leading system
            builders, B2B providers, DMRs, e-tailers, resellers and
            distributors.
          </p>
            <button
            className="font-['Roboto'] font-semibold text-[16px] bg-white text-black px-[20px] py-[11px] rounded-sm transform transition-transform duration-300 ease-in-out hover:scale-105"
            onClick={() => window.location.href = '/about-us'}
            >
            Learn More
            </button>
        </div>
      </div>
    </section>
  )
}
export default WhyPNY
