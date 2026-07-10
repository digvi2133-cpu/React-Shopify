import React, { useContext } from "react";
import { ShopContext } from "../../Context/ShopContextProvider";
import remove_icon from "../../assets/remove.webp";

const CartItems = () => {
  const {
    getTotalCartAmount,
    all_product,
    cartItems,
    removeFromCart,
  } = useContext(ShopContext);

  return (
    <section className="min-h-screen py-12 bg-gray-50">
      <div className="px-6 mx-auto max-w-7xl">

        <h1 className="mb-10 text-4xl font-bold text-center">
          Shopping Cart
        </h1>

        {/* Table Header */}
        <div className="hidden grid-cols-6 p-5 font-semibold bg-white shadow md:grid rounded-xl">
          <p>Product</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>

        {/* Cart Items */}
        {all_product.map((item) => {
          if (cartItems[item.id] > 0) {
            return (
              <div
                key={item.id}
                className="grid items-center grid-cols-2 gap-4 p-5 mt-5 bg-white shadow md:grid-cols-6 rounded-xl"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="object-cover w-24 h-24 rounded-lg"
                />

                <p className="font-medium">{item.name}</p>

                <p className="font-semibold text-pink-600">
                  ₹{item.new_price}
                </p>

                <button className="w-12 py-2 font-semibold bg-gray-100 rounded-lg">
                  {cartItems[item.id]}
                </button>

                <p className="font-bold">
                  ₹{item.new_price * cartItems[item.id]}
                </p>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="flex justify-center"
                >
                  <img
                    src={remove_icon}
                    alt="Remove"
                    className="w-6 h-6 transition hover:scale-110"
                  />
                </button>
              </div>
            );
          }

          return null;
        })}

        {/* Bottom Section */}
        <div className="grid gap-10 mt-16 lg:grid-cols-2">

          {/* Cart Total */}
          <div className="p-8 bg-white shadow rounded-2xl">
            <h2 className="mb-6 text-2xl font-bold">
              Cart Totals
            </h2>

            <div className="space-y-4">

              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{getTotalCartAmount()}</span>
              </div>

              <hr />

              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-green-600">
                  Free
                </span>
              </div>

              <hr />

              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>
                <span>₹{getTotalCartAmount()}</span>
              </div>

            </div>

            <button className="w-full py-4 mt-8 font-semibold text-white transition bg-black rounded-xl hover:bg-pink-600">
              Proceed to Checkout
            </button>
          </div>

          {/* Promo Code */}
          <div className="p-8 bg-white shadow rounded-2xl">
            <h2 className="mb-4 text-2xl font-bold">
              Promo Code
            </h2>

            <p className="mb-6 text-gray-600">
              Have a promo code? Enter it below.
            </p>

            <div className="flex overflow-hidden border rounded-xl">
              <input
                type="text"
                placeholder="Enter promo code"
                className="flex-1 px-4 py-3 outline-none"
              />

              <button className="px-8 font-semibold text-white transition bg-black hover:bg-pink-600">
                Apply
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default CartItems;