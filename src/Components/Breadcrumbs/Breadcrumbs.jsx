import React from "react";
import { Link } from "react-router-dom";
import arrow_icon from "../../assets/arrow_icon.png";

const Bredcrums = ({ product }) => {
  return (
    <div className="px-6 py-6 mx-auto max-w-7xl">
      <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-gray-500 uppercase">

        <Link to="/" className="transition hover:text-pink-600">
          Home
        </Link>

        <img src={arrow_icon} alt=">" className="w-3 h-3" />

        <span className="transition hover:text-pink-600">
          Shop
        </span>

        <img src={arrow_icon} alt=">" className="w-3 h-3" />

        <span className="capitalize transition hover:text-pink-600">
          {product.category}
        </span>

        <img src={arrow_icon} alt=">" className="w-3 h-3" />

        <span className="font-semibold text-gray-900 normal-case">
          {product.name}
        </span>

      </div>
    </div>
  );
};

export default Bredcrums;