import React from "react";
import { useOutletContext } from "react-router";

function Shop() {
  const { products, addToCart } = useOutletContext();
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mx-auto my-10 px-6 max-w-7xl">
        {products.map((item) => (
          <div
            key={item.id}
            className="flex flex-col border border-gray-200 rounded-2xl shadow-md p-5 bg-white items-center hover:shadow-xl transition-all duration-200 hover:-translate-y-1"
          >
            <div className="flex justify-center items-center h-48 w-full mb-3 border-b pb-4">
              <img
                src={item.image.trim()}
                alt=""
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <div className="flex flex-col items-center text-center flex-grow space-y-2">
              <h3 className="text-base font-semibold text-gray-800 line-clamp-2 h-12">
                {item.title}
              </h3>
              <p className="text-lg font-bold text-teal-700">₹{item.price}</p>
            </div>

            <button
              onClick={() => addToCart(item)}
              className="w-full mt-4 py-2 border-2 border-teal-500 rounded-xl bg-teal-500 text-white font-semibold hover:bg-teal-600 hover:scale-105 transition-all duration-150 shadow-sm"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default Shop;
