import React from "react";
import Item from "../Item/Item";
import new_collections from "../../assets/newcollections";

const NewCollections = () => {
  return (
    <section className="py-20 bg-white">
      <div className="px-6 mx-auto max-w-7xl">
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-2 text-sm font-semibold tracking-widest text-pink-600 uppercase bg-pink-100 rounded-full">
            New Arrivals
          </span>

          <h2 className="mt-5 text-4xl font-bold text-gray-900 md:text-5xl">
            New Collections
          </h2>

          <p className="max-w-2xl mx-auto mt-5 text-lg text-gray-500">
            Explore our latest arrivals, crafted with premium quality and
            designed to keep you stylish every season.
          </p>

          <div className="w-24 h-1 mx-auto mt-6 bg-pink-600 rounded-full"></div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {new_collections.map((item) => (
            <Item
              key={item.id}
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          ))}
        </div>

        {/* Button */}
        <div className="flex justify-center mt-14">
          <button className="px-8 py-4 font-semibold text-white transition-all duration-300 bg-black rounded-full hover:bg-pink-600">
            Explore Collection
          </button>
        </div>
      </div>
    </section>
  );
};

export default NewCollections;