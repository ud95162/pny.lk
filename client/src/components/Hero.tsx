import React, { useState, useEffect } from "react";

const banners = [
  "/BannerImg1.png",
  "/BannerImg2.png",
  "/BannerImg3.png",
  "/BannerImg4.png",
  "/BannerImg5.png",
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
        src={banners[current]}
        alt={`Banner ${current + 1}`}
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 z-0"
      />

      {/* Overlay Content */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent flex items-end justify-start z-10 px-13 pb-15">
        <div className="text-white text-left max-w-3xl space-y-4">
          {/* Image Row */}
          <div className="flex items-center space-x-6">
            <img
              src="/logo1.png"
              alt="Left NVIDIA Logo"
              className="w-32 md:w-40"
            />
            <div className="w-[2px] h-12 bg-green-500" />
            <img
              src="/GeForce_RTX_Studio.png"
              alt="Right NVIDIA Logo"
              className="w-32 md:w-40"
            />
          </div>

          {/* Text Content */}
          <h1 className="font-['Roboto'] font-semibold text-[16px] md:text-5xl">
            PNY GEFORCE RTX™ 50 Series
          </h1>
          <p className="font-['Roboto'] font-medium text-[17px]">
            Game Changer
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
