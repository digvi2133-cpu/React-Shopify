import React from "react";
import Item from "../Item/Item";
import data_product from "../../assets/data";

const Popular = () => {
  return (
    <section className="px-6 py-20 mx-auto bg-gradient-to-b from-pink-50 via-white to-gray-100max-w-7xl">
      {/* Heading */}
      <div className="text-center mb-14">
        <p className="text-pink-600 uppercase tracking-[5px] font-semibold">
          Trending Collection
        </p>

        <h1 className="mt-3 text-4xl font-bold text-gray-900 md:text-5xl">
          Popular in Women
        </h1>

        <div className="w-24 h-1 mx-auto mt-4 bg-pink-600 rounded-full"></div>

        <p className="max-w-2xl mx-auto mt-5 text-gray-500">
          Discover our bestselling fashion pieces designed for comfort,
          elegance, and everyday style.
        </p>
      </div>

      {/* Products */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {data_product.map((item) => (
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
        <button className="px-8 py-3 font-semibold text-white transition duration-300 bg-black rounded-full hover:bg-pink-600">
          View All Products
        </button>
      </div>
    </section>
  );
};

export default Popular;