import React from "react";
import offer_img from "../../assets/exclu.webp"; // Change if your image name is different

const Offers = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-pink-50 via-white to-purple-50">
      <div className="px-6 mx-auto max-w-7xl">
        <div className="overflow-hidden bg-white shadow-xl rounded-3xl">
          <div className="grid items-center gap-10 p-10 md:grid-cols-2 md:p-16">
            
            {/* Left Content */}
            <div>
              <span className="inline-block px-4 py-2 mb-5 font-semibold text-pink-600 bg-pink-100 rounded-full">
                Limited Time Offer
              </span>

              <h1 className="text-4xl font-bold leading-tight text-gray-900 md:text-6xl">
                Exclusive
                <br />
                Offers For You
              </h1>

              <p className="mt-6 text-lg text-gray-600">
                Discover premium fashion at unbeatable prices. Grab your
                favorite styles before they're gone.
              </p>

              <button className="px-8 py-4 mt-8 font-semibold text-white transition-all duration-300 bg-black rounded-full hover:bg-pink-600">
                Shop Now
              </button>
            </div>

            {/* Right Image */}
            <div className="flex justify-center">
              <img
                src={offer_img}
                alt="Exclusive Offer"
                className="object-contain w-full max-w-md transition-transform duration-500 hover:scale-105"
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Offers;