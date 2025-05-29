import React from "react";
const Solutions = () => {
  return (
    <section
      id="solutions"
      className="w-full bg-gray-100 py-12 sm:py-16 md:py-26 px-4 sm:px-6 md:px-16"
    >
      <div className="mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <p className="font-['Roboto'] font-medium text-lg sm:text-xl md:text-[24px] text-[#919191] tracking-wider mb-2">
            EXPLORE
          </p>
          <h2 className="font-['Roboto'] text-2xl sm:text-3xl md:text-4xl font-bold text-[#606060]">
            OUR SOLUTIONS
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-6 md:mb-8">
          {/* Consumer Card */}
          <div className="bg-white rounded-lg overflow-hidden shadow-lg ">
            <div className="flex flex-col md:flex-row relative group max-h-[240px] sm:min-h-[280px] md:min-h-[280px]">
              <div className="px-4 py-4 sm:px-6 sm:py-6 md:px-8 md:py-8 flex flex-col justify-center flex-1 z-10 w-full md:max-w-[62%] ">
                <div className="group-hover:bg-white rounded-lg duration-700 group-hover:scale-110 py-2 px-2 sm:py-2 sm:px-4 md:py-3 md:px-8 bg-white sm:bg-transparent">
                  <h3 className="font-['Roboto'] font-semibold text-lg md:text-[20px] mb-0 ">
                    Consumer
                  </h3>
                  <p className="font-['Roboto'] font-normal text-xs sm:text-sm md:text-[16px] text-gray-500 uppercase tracking-wider mb-3 md:mb-5">
                    PRODUCTS
                  </p>
                  <p className="text-gray-700 mb-4 md:mb-6 text-xs sm:text-sm leading-relaxed">
                    PNY Consumer Solutions provides you with quality products
                    that are reliable, affordable & geared toward your needs.
                  </p>
                    <button
                    className="bg-black text-white px-3 py-1.5 sm:px-4 sm:py-2 md:px-6 md:py-2 rounded-sm w-fit hover:bg-gray-800 transition-colors duration-200 text-xs sm:text-sm"
                    onClick={() => window.location.href = '/about-us'}
                    >
                    Learn More
                    </button>
                </div>
              </div>
              {/* Background image - hidden on mobile, visible on tablet+ */}
              <div
                className=" absolute inset-0 right-0 z-0 transition-all duration-700 origin-top-right group-hover:scale-125 pointer-events-none rounded-lg  md:opacity-100 sm:opacity-0"
                style={{
                  backgroundImage: "url('/11.png')",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right center",
                  backgroundSize: "contain",
                }}
              />
            </div>
          </div>
          {/* Professional Card */}
          <div className="bg-white rounded-lg overflow-hidden shadow-lg group ">
            <div className="flex flex-col md:flex-row relative group max-h-[240px] sm:min-h-[280px] md:min-h-[280px]">
              <div className="px-4 py-4 sm:px-6 sm:py-6 md:px-8 md:py-8 flex flex-col justify-center flex-1 z-10 w-full md:max-w-[62%]">
                <div className="group-hover:bg-white rounded-lg duration-700 group-hover:scale-110 py-2 px-2 sm:py-2 sm:px-4 md:py-3 md:px-8 bg-white sm:bg-transparent ">
                  <h3 className="font-['Roboto'] font-semibold text-lg md:text-[20px] mb-0">
                    Professional
                  </h3>
                  <p className="font-['Roboto'] font-normal text-xs sm:text-sm md:text-[16px] text-gray-500 uppercase tracking-wider mb-3 md:mb-5">
                    PNY PRO
                  </p>
                  <p className="text-gray-700 mb-4 md:mb-6 text-xs sm:text-sm leading-relaxed">
                    PNY Professional Solutions provides you with powerful tools
                    to manage heavy workloads.reliable & affordable
                  </p>
                    <button
                    className="bg-black text-white px-3 py-1.5 sm:px-4 sm:py-2 md:px-6 md:py-2 rounded-sm w-fit hover:bg-gray-800 transition-colors duration-200 text-xs sm:text-sm"
                    onClick={() => window.location.href = '/about-us'}
                    >
                    Learn More
                    </button>
                </div>
              </div>
           
              {/* Background image - hidden on mobile, visible on tablet+ */}
              <div
                className=" absolute inset-0 right-0 z-0 transition-all duration-700 origin-top-right group-hover:scale-125 pointer-events-none rounded-lg sm:opacity-0 md:opacity-100"
                style={{
                  backgroundImage: "url('/sol11.png')",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right center",
                  backgroundSize: "contain",
                }}
              />
            </div>
          </div>
        </div>
        {/* secret Card */}
        <div className="lg:hidden  bg-white rounded-lg overflow-hidden shadow-lg">
          <div className="flex flex-col md:flex-row relative group max-h-[240px] sm:min-h-[280px] md:min-h-[280px]">
            <div className="px-4 py-4 sm:px-6 sm:py-6 md:px-8 md:py-8 flex flex-col justify-center flex-1 z-10 w-full md:max-w-[62%] ">
              <div className="group-hover:bg-white rounded-lg duration-700 group-hover:scale-110 py-2 px-2 sm:py-2 sm:px-4 md:py-3 md:px-8 bg-white sm:bg-transparent">
                <h3 className="font-['Roboto'] font-semibold text-lg md:text-[20px] mb-0 ">
                  Gaming
                </h3>
                <p className="font-['Roboto'] font-normal text-xs sm:text-sm md:text-[16px] text-gray-500 uppercase tracking-wider mb-3 md:mb-5">
                  UNCOMPROMISING QUALITY
                </p>
                <p className="text-gray-700 mb-4 md:mb-6 text-xs sm:text-sm leading-relaxed">
                  PNY Gaming Solutions provides you the ultimate gaming
                  experience.
                </p>
                <button
                  className="bg-black text-white px-3 py-1.5 sm:px-4 sm:py-2 md:px-6 md:py-2 rounded-sm w-fit hover:bg-gray-800 transition-colors duration-200 text-xs sm:text-sm"
                  onClick={() => window.location.href = '/about-us'}
                >
                  Learn More
                </button>
              </div>
            </div>
            {/* Background image - hidden on mobile, visible on tablet+ */}
            <div
              className=" absolute inset-0 right-0 z-0 transition-all duration-700 origin-top-right group-hover:scale-125 pointer-events-none rounded-lg  md:opacity-100 sm:opacity-0"
              style={{
                backgroundImage: "url('/sol7.png')",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right center",
                backgroundSize: "contain",
              }}
            />
          </div>
        </div>
        {/* Gaming Card - Full Width with improved tablet layout */}
        <div className="hidden lg:block bg-white rounded-lg overflow-hidden shadow-lg group">
          <div className="flex flex-col md:flex-row relative group min-h-[280px] md:min-h-[320px]">
            <div className="md:w-1/2 bg-gradient-to-r to-white">
              {/* Show /33.png on desktop, /tab3.png on tablet, nothing on mobile */}
              {/* Tablet only */}
              <div
                className="lg:hidden absolute inset-0 right-0 z-0 transition-all duration-700 origin-top-left group-hover:scale-125 pointer-events-none rounded-lg "
                style={{
                  backgroundImage: "url('/sol3.png')",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "left center",
                  backgroundSize: "contain",
                }}
              />
              {/* Desktop only */}
              <div
                className="hidden lg:block absolute inset-0 right-0 z-0 transition-all duration-700 origin-top-left group-hover:scale-125 pointer-events-none rounded-lg"
                style={{
                  backgroundImage: "url('/sol2.png')",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "left center",
                  backgroundSize: "contain",
                }}
              />
              {/* Align text to right only on tablet */}
              <div className="hidden md:flex lg:hidden h-full items-center justify-end pr-8">
                <div className="text-right w-full"></div>
              </div>
            </div>
            <div className="p-4 sm:p-6 md:p-8 flex flex-col justify-center flex-1 z-10 ">
              <div className="group-hover:bg-white rounded-lg duration-700 group-hover:scale-110 py-2 md:py-3 px-4 md:px-8 bg-white sm:bg-transparent text-left md:text-left">
                <h3 className="font-['Roboto'] font-semibold text-xl md:text-[24px] mb-2 ">
                  Gaming
                </h3>
                <p className="font-['Roboto'] font-normal text-sm md:text-[16px] text-gray-500 uppercase tracking-wider mb-3 md:mb-4">
                  UNCOMPROMISING QUALITY
                </p>
                <p className="text-gray-700 mb-4 md:mb-6 ">
                  PNY Gaming Solutions provides you the ultimate gaming
                  experience.
                </p>
                <button
                  className="bg-black text-white px-4 md:px-6 py-2 rounded-sm w-fit hover:bg-gray-800 transition-colors duration-200 text-sm"
                  onClick={() => window.location.href = '/about-us'}
                >
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Solutions;
