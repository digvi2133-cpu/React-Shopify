import React, { createContext, useState } from "react";
import all_product from "../assets/all_product";
// Default Cart
export const ShopContext = createContext(null);
const getDefaultCart = () => {
  let cart = {};

  for (let item of all_product) {
    cart[item.id] = 0;
  }

  return cart;
};

const ShopContextProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(getDefaultCart());

  // Add to Cart
  const addToCart = (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: prev[itemId] + 1,
    }));
  };

  // Remove from Cart
  const removeFromCart = (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: Math.max(prev[itemId] - 1, 0),
    }));
  };

  // Total Items
  const getTotalCartItems = () => {
    let total = 0;

    for (let item in cartItems) {
      total += cartItems[item];
    }

    return total;
  };

  // Total Price
  const getTotalCartAmount = () => {
    let total = 0;

    for (let item in cartItems) {
      if (cartItems[item] > 0) {
        let product = all_product.find(
          (p) => p.id === Number(item)
        );

        if (product) {
          total += product.new_price * cartItems[item];
        }
      }
    }

    return total;
  };

  const contextValue = {
    all_product,
    cartItems,
    addToCart,
    removeFromCart,
    getTotalCartItems,
    getTotalCartAmount,
  };

  return (
    <ShopContext.Provider value={contextValue}>
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;