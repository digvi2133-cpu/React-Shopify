import React, { useContext, useState } from "react";
import { ShopContext } from "../../Context/ShopContextProvider";

const ProductDisplay = ({ product }) => {
  const { addToCart } = useContext(ShopContext);
  const [selectedSize, setSelectedSize] = useState("M");

  return (
    <section className="py-16 bg-gray-50">
      <div className="grid grid-cols-1 gap-12 px-6 mx-auto max-w-7xl lg:grid-cols-2">

        {/* Left Side */}
        <div className="flex gap-6">

          {/* Small Images */}
          <div className="flex flex-col gap-4">
            {[1, 2, 3, 4].map((item) => (
              <img
                key={item}
                src={product.image}
                alt={product.name}
                className="object-cover w-24 transition bg-white border cursor-pointer h-28 rounded-xl hover:border-pink-500"
              />
            ))}
          </div>

          {/* Main Image */}
          <div className="flex-1">
            <img
              src={product.image}
              alt={product.name}
              className="object-cover w-full bg-white shadow-lg rounded-3xl"
            />
          </div>
        </div>

        {/* Right Side */}
        <div>

          <h1 className="text-4xl font-bold text-gray-900">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mt-4">
            <div className="text-xl text-yellow-500">
              ⭐⭐⭐⭐☆
            </div>

            <span className="text-gray-500">
              (130 Reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-5 mt-6">
            <span className="text-4xl font-bold text-pink-600">
              ₹{product.new_price}
            </span>

            <span className="text-2xl text-gray-400 line-through">
              ₹{product.old_price}
            </span>
          </div>

          {/* Description */}
          <p className="mt-8 leading-8 text-gray-600">
            Experience premium comfort with our latest collection.
            Crafted using high-quality fabric for a perfect blend of
            fashion, durability, and everyday wear.
          </p>

          {/* Sizes */}
          <div className="mt-10">
            <h2 className="mb-4 text-lg font-semibold">
              Select Size
            </h2>

            <div className="flex gap-4">
              {["S", "M", "L", "XL", "XXL"].map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-14 h-14 rounded-xl border transition ${
                    selectedSize === size
                      ? "bg-black text-white"
                      : "bg-white hover:bg-black hover:text-white"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Add To Cart */}
          <button
            onClick={() => {
              addToCart(product.id);
              alert("Product Added Successfully!");
            }}
            className="px-10 py-4 mt-10 font-semibold text-white transition bg-black rounded-full hover:bg-pink-600"
          >
            ADD TO CART
          </button>

          {/* Category */}
          <div className="mt-10 space-y-3 text-gray-700">
            <p>
              <span className="font-bold">Category:</span>{" "}
              {product.category}
            </p>

            <p>
              <span className="font-bold">Tags:</span>{" "}
              Fashion, Trending, Premium
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProductDisplay;