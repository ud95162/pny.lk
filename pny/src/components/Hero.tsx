import React, { useEffect, useState } from 'react'
import Link from 'next/link'
const banners = [
  {
    img: '/BannerImg1.png',
    leftLogo: '/logo1.png',
    midleimg: '/line.png',
    rightLogo: '/GeForce_RTX_Studio.png',
    heading: 'PNY GEFORCE RTX™ 50 Series',
    subheading: 'Game Changer',
  },
  {
    img: '/BannerImg2.png',
    leftLogo: '/logo1.png',
    midleimg: '/line.png',
    rightLogo: '/GeForce_RTX_Studio.png',
    heading: 'Pax East 2025',
    subheading: 'Celebrate Gaming and Gaming Culture with PNY at PAX East 2025',
  },
  {
    img: '/BannerImg3.png',
    leftLogo: '/logo1.png',
    heading: 'PRO Elite High Endurance microSD',
    subheading:
      'Better able to withstand the wear-and-tear of frequent writing and rewriting, ensuring that critical video footage or data is always saved and accessible',
  },
  {
    img: '/BannerImg4.png',
    leftLogo: '/Group.png',
    midleimg: '/line.png',
    rightLogo: '/NVIDIA-lockup-RTX-PRO.png',
    heading: 'NVIDIA RTX PRO Built for Professionals',
    subheading:
      'Designed for professionals who demand the best, NVIDIA RTX PRO™ solutions deliver unparalleled performance, reliability, and support',
  },
  {
    img: '/BannerImg5.png',
    leftLogo: '/logo1.png',
    heading: 'CS2342 M.2 2230 NVMe PCIe Gen4 x4 SSD',
    subheading:
      'Compact size. Huge Performance. A powerful upgrade for desktops, laptops and handheld gaming devices that delivers top-tier PCIe Gen4 performance',
  },
]
const Hero = () => {
  const [current, setCurrent] = useState(0)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])
  return (
    <div className="relative h-[50vh] sm:h-[50vh] w-full lg:h-screen overflow-hidden">
      {/* Background Image */}
      <img
      src={banners[current].img}
      alt={`Banner ${current + 1}`}
      className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 z-0"
      />
      {/* Overlay Content */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent flex items-end justify-start z-10 px-4 pb-8 sm:px-13 sm:pb-15">
      <div className="text-white text-left max-w-4xl space-y-2 sm:space-y-4">
        {/* Image Row */}
        <div className="flex items-center space-x-3 sm:space-x-6">
        <img
          src={banners[current].leftLogo}
          className="w-20 h-auto sm:w-32 md:w-38"
          alt="Left Logo"
        />
        {banners[current].midleimg && (
          <img
          src={banners[current].midleimg}
          className="w-1 h-8 sm:h-15"
          alt="Divider"
          />
        )}
        {banners[current].rightLogo && (
          <img
          src={banners[current].rightLogo}
          className="w-20 h-auto sm:w-32 md:w-38"
          alt="Right Logo"
          />
        )}
        </div>
        {/* Text Content */}
        <h1 className="font-['Roboto'] font-semibold text-2xl leading-tight sm:text-[40px] sm:leading-normal">
        {banners[current].heading}
        </h1>
        <p className="font-['Roboto'] font-medium text-sm leading-relaxed sm:text-[16px] sm:leading-normal max-w-xs sm:max-w-2xl">
        {banners[current].subheading}
        </p>
        <Link
        href="/products"
        className="inline-block bg-white text-black font-semibold px-4 py-2 mt-2 text-sm sm:px-6 sm:py-2 sm:text-base rounded shadow hover:bg-gray-200 transition"
        title="Explore More Products"
        >
        Explore More
        </Link>
      </div>
      </div>
      {/* Dots Navigation */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20 sm:bottom-6">
      {banners.map((_, index) => (
        <div
        key={index}
        className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition ${index === current ? 'bg-white' : 'bg-white/50'}`}
        ></div>
      ))}
      </div>
    </div>
  )
}
export default Hero
