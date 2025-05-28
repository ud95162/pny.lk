import { Link } from 'react-router-dom';

const PCComponents = () => {
  const products = [
    {
      title: "GeForce Graphics Cards",
      subtitle: "RTX. IT'S ON.",
      description:
        "Gamers demand the highest visual quality, and the AI-enhanced NVIDIA DLSS 4 technology.",
      image: "/GraphicCard.png",
    },
    {
      title: "Solid State Drives",
      subtitle: "High Performance, Endurance And Reliability",
      description:
        "Realize faster boot times, quicker application launches and better overall system performance.",
      image: "/SSD.png",
    },
    {
      title: "PC Memory",
      subtitle: "Experience Peak Performance",
      description:
        "Upgrade your PC Memory to see low latency and power consumption, and extreme overclocking.",
      image: "/RAM.png",
    },
  ];

  return (
    <section id="shop" className="bg-[#f5f5f5] py-22 px-8 md:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="font-['Roboto'] font-medium text-[18px] text-[#919191] tracking-wider mb-2">
            SHOP
          </p>
          <h2 className="font-['Roboto'] text-4xl font-bold text-[#606060]">
            PC COMPONENTS
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow p-8 pt-0 relative overflow-hidden group"
            >
              {/* Top-right image */}
                <div className="absolute top-0 right-0 group">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="lg:h-32 object-contain transition-all duration-700 group-hover:h-43 group-hover:w-43"
                    style={{ width: 'auto' }}
                  />
                </div>
                

              {/* Text Content */}
              <div className="pt-46">
                <h3 className="font-['Roboto'] font-regular text-[30px]  text-black mb-1">
                  {product.title}
                </h3>
                <p className="font-['Roboto'] text-[15px] text-gray-500 font-regular mb-6 ">
                  {product.subtitle}
                </p>
                <p className="font-['Roboto'] text-[14px]  text-gray-600 mb-6">
                  {product.description}
                </p>
                <Link to={'/shopNow'}>
                <button
                  className="bg-black text-white text-sm px-5 py-2 rounded  transition z-10 cursor-pointer duration-300 hover:scale-110"
                 
                >
                  Shop Now
                </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
        <a href="/shop-all" className="block text-right text-blue-500 text-lg mt-12 underline">
         See All  {'>'} 
        </a>
      </div>
    </section>
  );
};

export default PCComponents;
