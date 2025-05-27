import React from "react";
const Solutions = () => {
  return (
    <section id="solutions" className="w-full bg-gray-100 py-26 px-6 md:px-16">
      <div className="mx-auto">
        <div className="text-center mb-12">
          <p className="font-['Roboto'] font-medium text-[24px] text-[#919191]  tracking-wider mb-2">
            EXPLORE
          </p>
          <h2 className="font-['Roboto'] text-4xl font-bold text-[#606060]">
            OUR SOLUTIONS
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Consumer Card */}
          <div className="bg-white rounded-lg overflow-hidden shadow-lg ">
            <div className="flex flex-col md:flex-row relative group">
              <div className="px-8 py-8 flex flex-col justify-center flex-1 z-10 max-w-[62%] ">
                                <div className="group-hover:bg-white rounded-lg duration-700 group-hover:scale-110 py-3 px-8 ">
                <h3 className="font-['Roboto'] font-semibold text-[20px]  mb-0">Consumer</h3>
                <p className="font-['Roboto'] font-notmal text-[16px] text-sm text-gray-500 uppercase tracking-wider mb-5">
                  PRODUCTS
                </p>
                <p className="text-gray-700 mb-6 text-sm">
                  PNY Consumer Solutions provides you with quality products that
                  are reliable, affordable & geared toward your needs.
                </p>
                <button className="bg-black text-white px-6 py-2 rounded-sm w-fit hover:bg-gray-800 transition-colors duration-200">
                  Learn More
                </button>
                </div>
              </div>
              {/* Background image that scales up towards the left from top to bottom on hover */}
              <div
                className="absolute inset-0 right-0 z-0 transition-all duration-700 origin-top-right group-hover:scale-125 pointer-events-none rounded-lg"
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
          <div className="bg-white rounded-lg overflow-hidden shadow-lg  group">
            <div className="flex flex-col md:flex-row relative group ">
              <div className="px-8 py-8 flex flex-col justify-center flex-1 z-10 max-w-[62%] ">
                <div className="group-hover:bg-white rounded-lg duration-700 group-hover:scale-110 py-3 px-8 g ">
                <h3 className="font-['Roboto'] font-semibold text-[20px] mb-0">Professional</h3>
                <p className="font-['Roboto'] font-notmal text-[16px] text-sm text-gray-500 uppercase tracking-wider mb-5">
                  PNY PRO
                </p>
                <p className="text-gray-700 mb-6 text-sm ">
                  PNY Professional Solutions provides you with powerful tools to
                  manage heavy workloads.reliable & affordable
                </p>
                <button className="bg-black text-white px-6 py-2 rounded-sm w-fit hover:bg-gray-800 transition-colors duration-200">
                  Learn More
                </button>
                </div>
              </div>
              {/* Background image that scales up towards the left from top to bottom on hover */}
              <div
                className="absolute  inset-0 right-0 z-0 transition-all duration-700 origin-top-right group-hover:scale-125 pointer-events-none rounded-lg"
                style={{
                  backgroundImage: "url('/22.png')",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right center",
                  backgroundSize: "contain",
                }}
              />
            </div>
          </div>
        </div>
        {/* Gaming Card - Full Width */}
        <div className="bg-white rounded-lg overflow-hidden shadow-lg group">
          <div className="flex flex-col md:flex-row relative group">
            <div className="md:w-1/2 bg-gradient-to-r to-white">
              <div
                className="absolute  inset-0 right-0 z-0 transition-all duration-700 origin-top-left group-hover:scale-125 pointer-events-none rounded-lg"
                style={{
                  backgroundImage: "url('/33.png')",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "left center",
                  backgroundSize: "contain",
                }}
              />
            </div>
            <div className="p-8  flex flex-col justify-center flex-1 z-10 mr-15  ">
              <div className="group-hover:bg-white rounded-lg duration-700 group-hover:scale-110 py-3 px-8 ">
              <h3 className="font-['Roboto'] font-semibold text-[24px]  mb-2">Gaming</h3>
              <p className="font-['Roboto'] font-notmal text-[16px] text-sm text-gray-500 uppercase tracking-wider mb-4">
                UNCOMPROMISING QUALITY
              </p>
              <p className="text-gray-700 mb-6">
                PNY Gaming Solutions provides you the ultimate gaming
                experience.
              </p>
              <button className="bg-black text-white px-6 py-2 rounded-sm w-fit hover:bg-gray-800 transition-colors duration-200">
                Learn More
              </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    // <div className="absolute top-0 right-0 transition-transform duration-300 group-hover:-translate-x-8 group-hover:translate-y-8 hover:-translate-x-8 hover:translate-y-8 hover:scale-110">
    //               <img
    //                 src={product.image}
    //                 alt={product.title}
    //                 className="h-32 object-contain"
    //               />
    //             </div>
  );
};
export default Solutions;
