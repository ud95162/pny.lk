import React from 'react'
const WhyPNY = () => {
  return (
    <section className="relative w-full min-h-[600px] overflow-hidden">
      {/* Background Image with Overlay */}
    <div className="absolute inset-0 z-0">
      <img
        src="/BannerImg2.png"
        alt="PNY Products Background"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/70" />
    </div>
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 py-24 min-h-[600px] flex flex-col justify-center">
        <div className="max-w-2xl">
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
          <button className="bg-white text-black px-8 py-3 rounded-sm hover:bg-gray-200 transition-colors duration-200 font-medium">
            Learn More
          </button>
        </div>
      </div>
    </section>
  )
}
export default WhyPNY
