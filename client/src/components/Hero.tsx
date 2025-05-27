import React, { useState, useEffect } from "react";

const banners = [
  {
    img: "/BannerImg1.png",
    leftLogo: "/logo1.png",
    midleimg: "/line.png",
    rightLogo: "/GeForce_RTX_Studio.png",
    heading: "PNY GEFORCE RTX™ 50 Series",
    subheading: "Game Changer",
  },
  {
    img: "/BannerImg2.png",
    leftLogo: "/logo1.png",
    midleimg: "/line.png",
    rightLogo: "/GeForce_RTX_Studio.png",
    heading: "Pax East 2025",
    subheading: "Celebrate Gaming and Gaming Culture with PNY at PAX East 2025",
  },
  {
    img: "/BannerImg3.png",
    leftLogo: "/logo1.png",
    heading: "PRO Elite High Endurance microSD",
    subheading: "Better able to withstand the wear-and-tear of frequent writing and rewriting, ensuring that critical video footage or data is always saved and accessible",
  },
  {
    img: "/BannerImg4.png",
    leftLogo: "/Group.png",
    midleimg: "/line.png",
    rightLogo: "/NVIDIA-lockup-RTX-PRO.png",
    heading: "NVIDIA RTX PRO Built for Professionals",
    subheading: "Designed for professionals who demand the best, NVIDIA RTX PRO™ solutions deliver unparalleled performance, reliability, and support",
  },
  {
    img: "/BannerImg5.png",
    leftLogo: "/logo1.png",
    heading: "CS2342 M.2 2230 NVMe PCIe Gen4 x4 SSD",
    subheading: "Compact size. Huge Performance. A powerful upgrade for desktops, laptops and handheld gaming devices that delivers top-tier PCIe Gen4 performance",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background Image */}
      <img
        src={banners[current].img}
        alt={`Banner ${current + 1}`}
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 z-0"
      />

      {/* Overlay Content */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent flex items-end justify-start z-10 px-13 pb-15">
        <div className="text-white text-left max-w-4xl space-y-4">
          {/* Image Row */}
          <div className="flex items-center space-x-6">
            <img
              src={banners[current].leftLogo}
              className="w-32 md:w-38"
            />
            <img src={banners[current].midleimg} className="w-1 h-15" />
            <img src={banners[current].rightLogo} className="w-32 md:w-38" />
          </div>

          {/* Text Content */}
          <h1 className="font-['Roboto'] font-semibold text-[40px] ">
            {banners[current].heading}
          </h1>
          <p className="font-['Roboto'] font-medium text-[16px] max-w-2xl">
            {banners[current].subheading}
          </p>
          <a
            href="#explore"
            className="inline-block bg-white text-black font-semibold px-6 py-2 mt-2 rounded shadow hover:bg-gray-200 transition"
          >
            Explore More
          </a>
        </div>
      </div>

      {/* Dots Navigation */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
        {banners.map((_, index) => (
          <div
            key={index}
            className={`w-3 h-3 rounded-full transition ${
              index === current ? "bg-white" : "bg-white/50"
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default Hero;
