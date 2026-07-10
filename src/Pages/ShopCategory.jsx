import React from "react";
import Item from "../Components/Item/Item";
import all_product from "../assets/all_product";

const ShopCategory = ({ banner, category }) => {
  const filteredProducts = all_product.filter(
    (item) => item.category === category
  );

  return (
    <section className="min-h-screen py-10 bg-gray-50">
      <div className="px-6 mx-auto max-w-7xl">

        {/* Banner */}
        {banner && (
          <img
            src={banner}
            alt={category}
            className="w-full h-auto mb-10 shadow-lg rounded-3xl"
          />
        )}

        {/* Top Bar */}
        <div className="flex flex-col items-center justify-between mb-10 md:flex-row">
          <p className="text-lg text-gray-700">
            Showing{" "}
            <span className="font-bold">
              {filteredProducts.length > 0 ? `1-${filteredProducts.length}` : "0"}
            </span>{" "}
            out of{" "}
            <span className="font-bold">
              {filteredProducts.length}
            </span>{" "}
            products
          </p>

          <button className="px-5 py-3 mt-4 transition bg-white border border-gray-300 rounded-full md:mt-0 hover:bg-gray-100">
            Sort By ▼
          </button>
        </div>

        {/* Products */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((item) => (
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

        {/* No Products */}
        {filteredProducts.length === 0 && (
          <div className="py-16 text-center">
            <h2 className="text-3xl font-bold text-gray-700">
              No products found
            </h2>
            <p className="mt-3 text-gray-500">
              Check that your category names match your product data.
            </p>
          </div>
        )}

        {/* Load More */}
        <div className="flex justify-center mt-16">
          <button className="px-10 py-4 text-white transition duration-300 bg-black rounded-full hover:bg-pink-600">
            Load More
          </button>
        </div>

      </div>
    </section>
  );
};

export default ShopCategory;