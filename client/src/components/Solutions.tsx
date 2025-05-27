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
          <div className="bg-white rounded-lg overflow-hidden shadow-lg transition-transform duration-300 hover:scale-[1.02]">
            <div className="flex flex-col md:flex-row">
              <div className="p-8 flex flex-col justify-center flex-1 z-10">
                <h3 className="text-2xl font-bold mb-2">Consumer</h3>
                <p className="text-sm text-gray-600 uppercase tracking-wider mb-4">
                  PRODUCTS
                </p>
                <p className="text-gray-700 mb-6">
                  PNY Consumer Solutions provides you with quality products that
                  are reliable, affordable, and geared toward your needs.
                </p>
                <button className="bg-black text-white px-6 py-2 rounded-sm w-fit hover:bg-gray-800 transition-colors duration-200">
                  Learn More
                </button>
              </div>
              <div className="md:w-1/2 z-0 ">
                <img
                  src="/11.png"
                  alt="Consumer Products"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
          {/* Professional Card */}
          <div className="bg-white rounded-lg overflow-hidden shadow-lg transition-transform duration-300 hover:scale-[1.02]">
            <div className="flex flex-col md:flex-row">
              <div className="p-8 flex flex-col justify-center flex-1">
                <h3 className="text-2xl font-bold mb-2">Professional</h3>
                <p className="text-sm text-gray-600 uppercase tracking-wider mb-4">
                  PNY PRO
                </p>
                <p className="text-gray-700 mb-6">
                  PNY Professional Solutions provides you with powerful tools to
                  manage heavy workloads.
                </p>
                <button className="bg-black text-white px-6 py-2 rounded-sm w-fit hover:bg-gray-800 transition-colors duration-200">
                  Learn More
                </button>
              </div>
              <div className="md:w-1/2 ">
                <img
                  src="/22.png"
                  alt="Professional Solutions"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
        {/* Gaming Card - Full Width */}
        <div className="bg-white rounded-lg overflow-hidden shadow-lg transition-transform duration-300 hover:scale-[1.02]">
          <div className="flex flex-col md:flex-row">
            <div className="md:w-1/2 bg-gradient-to-r to-white">
              <img
                src="/33.png"
                alt="Gaming Solutions"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8 flex flex-col justify-center flex-1">
              <h3 className="text-2xl font-bold mb-2">Gaming</h3>
              <p className="text-sm text-gray-600 uppercase tracking-wider mb-4">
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
