import React from "react";
import { Link } from "react-router-dom";

const Item = ({ id, image, name, new_price, old_price }) => {
  return (
    <Link to={`/product/${id}`} className="block">
      <div className="overflow-hidden transition-all duration-300 bg-white border border-gray-100 shadow-sm cursor-pointer group rounded-2xl hover:shadow-2xl hover:-translate-y-2">

        {/* Image */}
        <div className="relative overflow-hidden">
          <img
            src={image}
            alt={name}
            className="object-cover w-full transition-transform duration-500 h-80 group-hover:scale-110"
          />

          <span className="absolute px-3 py-1 text-xs text-white bg-black rounded-full top-4 left-4">
            SALE
          </span>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="text-lg font-semibold text-gray-900 h-14 line-clamp-2">
            {name}
          </h3>

          <div className="flex items-center gap-3 mt-4">
            <span className="text-2xl font-bold text-pink-600">
              ₹{new_price}
            </span>

            <span className="text-gray-400 line-through">
              ₹{old_price}
            </span>
          </div>
        </div>

      </div>
    </Link>
  );
};

export default Item;