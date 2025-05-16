import React, { useState, useEffect } from "react";

const banners = [
  "/BannerImg1.png",
  "/BannerImg2.png",
  "/BannerImg3.png",
  "/BannerImg4.png",
  "/BannerImg5.png"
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
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent flex items-center justify-center z-10">
        <div className="text-white text-center max-w-2xl space-y-4 px-4">
          <img
            src="/NVIDIA-lockup-RTX-PRO.png"
            alt="NVIDIA RTX"
            className="h-10 mx-auto"
          />
          <h1 className="text-3xl md:text-5xl font-bold">
            PNY GEFORCE RTX™ 50 Series
          </h1>
          <p className="text-lg md:text-xl">Game Changer</p>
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
