const Shimmer = () => {
  const shimmerCards = Array(12).fill(null);

  return (
    <div className="max-w-6xl mx-auto p-6">
      
      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {shimmerCards.map((_, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md overflow-hidden"
          >
            
            {/* Image shimmer */}
            <div className="h-40 bg-gray-200 animate-pulse"></div>

            {/* Content */}
            <div className="p-4 space-y-3">

              {/* Product name */}
              <div className="h-4 w-3/4 bg-gray-300 rounded animate-pulse"></div>

              {/* Price */}
              <div className="h-4 w-1/3 bg-gray-200 rounded animate-pulse"></div>

              {/* Description */}
              <div className="h-3 w-full bg-gray-200 rounded animate-pulse"></div>
              <div className="h-3 w-5/6 bg-gray-200 rounded animate-pulse"></div>

              {/* Rating row */}
              <div className="flex justify-between items-center pt-2">

                <div className="h-4 w-10 bg-gray-300 rounded animate-pulse"></div>

                <div className="h-4 w-16 bg-gray-300 rounded animate-pulse"></div>

              </div>

              {/* Button shimmer */}
              <div className="h-9 w-full bg-gray-300 rounded-lg animate-pulse"></div>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default Shimmer;