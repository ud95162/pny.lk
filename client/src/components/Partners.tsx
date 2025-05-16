import React from 'react'
const Partners = () => {
  const topRowLogos = [
    {
      src: '/NVIDIA-lockup-RTX-PRO.png',
      alt: 'NVIDIA Logo',
      className: 'h-8',
    },
    {
      src: '/NVIDIA-lockup-RTX-PRO.png',
      alt: 'GeForce RTX Logo',
      className: 'h-12',
    },
    {
      src: '/NVIDIA-lockup-RTX-PRO.png',
      alt: 'NVIDIA RTX PRO Logo',
      className: 'h-10',
    },
    {
      src: '/NVIDIA-lockup-RTX-PRO.png',
      alt: 'PNY PRO Logo',
      className: 'h-10',
    },
  ]
  const bottomRowLogos = [
    {
      src: '/PNYPRO-NV-BLK-Horizontal_00000023257509468208559850000002000211184451955643_.png',
      alt: 'NVIDIA RTX PRO Blue Logo',
      className: 'h-12',
      textColor: 'text-blue-500',
    },
    {
      src: '/PNYPRO-NV-BLK-Horizontal_00000023257509468208559850000002000211184451955643_.png',
      alt: 'NVIDIA RTX PRO Purple Logo',
      className: 'h-12',
      textColor: 'text-purple-500',
    },
  ]
  return (
    <section className="bg-gray-100 py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-gray-500 text-sm tracking-wider mb-2">OUR</p>
          <h2 className="text-4xl font-bold text-gray-600 font-['Roboto',sans-serif]">
            PARTNERS |{' '}
            <span className="text-gray-500">AUTHORIZED RESELLERS</span>
          </h2>
        </div>
        <div className="space-y-16">
          {/* Top row logos */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center justify-items-center">
            {topRowLogos.map((logo, index) => (
              <img
                key={index}
                src={logo.src}
                alt={logo.alt}
                className={`${logo.className} opacity-80 hover:opacity-100 transition-opacity duration-200`}
              />
            ))}
          </div>
          {/* Bottom row logos */}
          <div className="grid grid-cols-2 gap-12 items-center justify-items-center max-w-2xl mx-auto">
            {bottomRowLogos.map((logo, index) => (
              <img
                key={index}
                src={logo.src}
                alt={logo.alt}
                className={`${logo.className} ${logo.textColor} opacity-80 hover:opacity-100 transition-opacity duration-200`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
export default Partners
