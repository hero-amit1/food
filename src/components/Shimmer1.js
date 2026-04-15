import React from "react";

const Shimmer1 = () => {
  return (
    <div className="max-w-5xl mx-auto p-6 animate-pulse">

      {/* Breadcrumb */}
      <div className="h-4 w-48 bg-gray-200 rounded mb-6"></div>

      {/* Restaurant Title */}
      <div className="h-10 w-72 bg-gray-300 rounded mb-4"></div>

      {/* Info Card */}
      <div className="bg-white shadow-md rounded-2xl p-6 space-y-5 border">

        {/* Rating + Price */}
        <div className="flex gap-4">
          <div className="h-5 w-20 bg-gray-300 rounded"></div>
          <div className="h-5 w-32 bg-gray-200 rounded"></div>
        </div>

        {/* Cuisines */}
        <div className="h-4 w-3/4 bg-gray-200 rounded"></div>

        {/* Outlet + Delivery */}
        <div className="space-y-2">
          <div className="h-4 w-1/2 bg-gray-200 rounded"></div>
          <div className="h-4 w-2/3 bg-gray-200 rounded"></div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-200"></div>

        {/* Menu Section Title */}
        <div className="h-6 w-40 bg-gray-300 rounded"></div>
      </div>

      {/* Menu Items Skeleton */}
      <div className="mt-6 space-y-4">

        {Array(5).fill("").map((_, i) => (
          <div
            key={i}
            className="flex justify-between items-center p-4 bg-white shadow rounded-xl"
          >

            {/* Left text */}
            <div className="space-y-2 w-2/3">
              <div className="h-4 w-40 bg-gray-300 rounded"></div>
              <div className="h-3 w-64 bg-gray-200 rounded"></div>
              <div className="h-3 w-32 bg-gray-200 rounded"></div>
            </div>

            {/* Right image */}
            <div className="h-20 w-24 bg-gray-200 rounded-lg"></div>

          </div>
        ))}

      </div>
    </div>
  );
};

export default Shimmer1;