import React from "react";
import { CDN_URL } from "../utilis/constants";
import { useDispatch } from "react-redux";
import { addItem } from "../utilis/cartSlice";

const Itemlist = ({ items }) => {
  const dispatch = useDispatch();

  const handleAddItem = (item) => {
    dispatch(addItem(item));
    console.log("Item added to cart");
  };

  if (!items || items.length === 0) {
    return (
      <h2 className="text-center text-gray-500 mt-10 text-lg">
        No items available
      </h2>
    );
  }

  return (
    <div className="space-y-5 px-2">

      {items.map((res) => {
        const info = res?.card?.info;

        return (
          <div
            key={info?.id}
            className="flex justify-between gap-4 p-4 rounded-2xl bg-white shadow-md hover:shadow-xl transition duration-300 border border-gray-100"
          >

            {/* Left Section */}
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-800">
                {info?.name}
              </h3>

              <p className="text-green-600 font-bold mt-1">
                ₹ {(info?.defaultPrice || info?.price || 0) / 100}
              </p>

              <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                {info?.description || "Delicious item from our menu"}
              </p>
            </div>

            {/* Right Section */}
            <div className="flex flex-col items-center w-32">

              <img
                className="w-28 h-24 object-cover rounded-xl shadow-sm"
                src={
                  info?.imageId
                    ? CDN_URL + info.imageId
                    : "https://via.placeholder.com/150"
                }
                alt={info?.name}
              />

              <button
                onClick={() => handleAddItem(res)}
                className="mt-2 w-full px-3 py-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:scale-105 transition transform duration-200 shadow-md"
              >
                Add +
              </button>

            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Itemlist;