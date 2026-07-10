import React from "react";
import hand_icon from "../../assets/hand_icon.png";
import arrow_icon from "../../assets/arrow_icon.png";
import men from "../../assets/men.webp";

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-pink-50 via-white to-orange-50 min-h-[90vh]">
      <div className="max-w-7xl mx-auto px-8 py-16 flex flex-col-reverse lg:flex-row items-center justify-between">

        {/* Left Content */}
        <div className="flex-1">

          <p className="text-pink-600 text-lg font-semibold uppercase tracking-widest">
            New Arrivals Only
          </p>

          <h1 className="text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight mt-4">
            New
          </h1>

          <div className="flex items-center gap-4 my-3">
            <img
              src={hand_icon}
              alt="Hand"
              className="h-16 animate-bounce"
            />
            <h1 className="text-6xl lg:text-7xl font-extrabold text-gray-900">
              Collection
            </h1>
          </div>

          <h1 className="text-6xl lg:text-7xl font-extrabold text-gray-900">
            For Everyone
          </h1>

          <p className="text-gray-600 text-lg mt-6 max-w-lg">
            Discover premium fashion for men, women, and kids.
            Explore the latest trends with exclusive offers and
            fast delivery.
          </p>

          <button className="mt-10 flex items-center gap-3 bg-red-500 hover:bg-red-600 px-8 py-4 rounded-full text-white text-lg font-semibold shadow-lg transition duration-300">
            Shop Now
            <img
              src={arrow_icon}
              alt="Arrow"
              className="h-5"
            />
          </button>

        </div>

        {/* Right Image */}
        <div className="flex-1 flex justify-center mb-12 lg:mb-0">
          <img
            src={men}
            alt="Fashion"
            className="h-[650px] object-contain drop-shadow-2xl"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;