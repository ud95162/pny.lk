const PCComponents = () => {
  const products = [
    {
      title: 'GeForce Graphics Cards',
      subtitle: "RTX. IT'S ON.",
      description:
        'Gamers demand the highest visual quality, and the AI-enhanced NVIDIA DLSS 4 technology.',
      image:
        '/SSD.png',
    },
    {
      title: 'Solid State Drives',
      subtitle: 'High Performance, Endurance And Reliability',
      description:
        'Realize faster boot times, quicker application launches and better overall system performance.',
      image:
        '/RAM.png',
    },
    {
      title: 'PC Memory',
      subtitle: 'Experience Peak Performance',
      description:
        'Upgrade your PC Memory to see low latency and power consumption, and extreme overclocking.',
      image:
        '/GraphicCard.png',
    },
  ]
  return (
    <section className="bg-white text-white py-16 px-6 md:px-16  mt-20 z-0">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-center mb-12">
          <p className="font-['Roboto'] font-medium text-[24px] text-[#919191]  tracking-wider mb-2">
            EXPLORE
          </p>
          <h2 className="font-['Roboto'] text-4xl font-bold text-[#606060]">
            OUR SOLUTIONS
          </h2>
        </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-lg overflow-hidden transition-transform duration-300 hover:scale-[1.02]"
            >
              <div className="aspect-w-16 aspect-h-9 mb-6">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-64 object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">{product.title}</h3>
                <p className="text-sm text-gray-600 uppercase tracking-wider mb-4">
                  {product.subtitle}
                </p>
                <p className="text-gray-500 mb-6">{product.description}</p>
                <button className="bg-white text-black px-6 py-2 rounded-sm hover:bg-gray-200 transition-colors duration-200">
                  Shop Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
export default PCComponents
