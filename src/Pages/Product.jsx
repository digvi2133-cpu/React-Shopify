import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import all_product from "../assets/all_product";
import { ShopContext } from "../Context/ShopContextProvider";

const Product = () => {
  const { productId } = useParams();

  const { addToCart } = useContext(ShopContext);

  const product = all_product.find(
    (item) => item.id === Number(productId)
  );

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <h1 className="text-4xl font-bold text-gray-800">
          Product Not Found
        </h1>
      </div>
    );
  }

  return (
    <section className="min-h-screen py-12 bg-gray-50">
      <div className="px-6 mx-auto max-w-7xl">

        {/* Breadcrumb */}
        <p className="mb-8 text-gray-500">
          Home / {product.category} / {product.name}
        </p>

        <div className="grid gap-12 lg:grid-cols-2">

          {/* Product Image */}
          <div>
            <img
              src={product.image}
              alt={product.name}
              className="w-full shadow-xl rounded-3xl"
            />
          </div>

          {/* Product Details */}
          <div>

            <h1 className="text-4xl font-bold text-gray-900">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 mt-4 text-xl text-yellow-500">
              ⭐⭐⭐⭐⭐
              <span className="text-base text-gray-500">
                (122 Reviews)
              </span>
            </div>

            <div className="flex items-center gap-5 mt-6">
              <span className="text-4xl font-bold text-pink-600">
                ₹{product.new_price}
              </span>

              <span className="text-2xl text-gray-400 line-through">
                ₹{product.old_price}
              </span>
            </div>

            <p className="mt-8 leading-8 text-gray-600">
              Premium quality clothing designed for everyday comfort,
              durability, and style. Perfect for casual wear and special
              occasions.
            </p>

            {/* Size Selection */}
            <div className="mt-10">
              <h3 className="mb-4 text-lg font-semibold">
                Select Size
              </h3>

              <div className="flex gap-4">
                {["S", "M", "L", "XL", "XXL"].map((size) => (
                  <button
                    key={size}
                    className="transition border w-14 h-14 rounded-xl hover:bg-black hover:text-white"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Add To Cart */}
            <button
  onClick={() => {
    console.log("Added to Cart");
    alert("Added to Cart");
    addToCart(product.id);
  }}
  className="px-10 py-4 mt-10 text-white bg-black rounded-full"
>
  Add To Cart
</button>

            {/* Extra Details */}
            <div className="mt-10 space-y-2">
              <p>
                <span className="font-semibold">Category:</span>{" "}
                {product.category}
              </p>

              <p>
                <span className="font-semibold">Tags:</span>{" "}
                Fashion, Trending, Premium
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Product;