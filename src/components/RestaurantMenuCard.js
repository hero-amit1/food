import Shimmer1 from "./Shimmer1";
import { useParams } from "react-router-dom";
import { useState } from "react";
import useRestaurantMenu from "../utilis/useRestaurantMenu";
import ResCategory from "./ResCategory";

const RestaurantMenuCard = () => {
  const { resId } = useParams();

  const resInfo = useRestaurantMenu(resId);
  const [showIndex, setShowIndex] = useState(null);

  if (!resInfo) return <Shimmer1 />;

  const info = resInfo?.cards?.[2]?.card?.card?.info || {};

  const {
    name,
    cuisines,
    costForTwoMessage,
    totalRatingsString,
    avgRatingString,
    areaName,
    sla,
    feeDetails,
  } = info;

  const categories =
    resInfo?.cards?.[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.filter(
      (c) =>
        c?.card?.card?.["@type"] ===
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
    ) || [];

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">

      {/* Breadcrumb */}
      <p className="text-sm text-gray-500 mb-2">
        Home / Restaurants / {name}
      </p>

      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-800 mb-4">
        {name}
      </h1>

      {/* Restaurant Card */}
      <div className="bg-white shadow-lg rounded-2xl p-5 mb-6">

        {/* Rating */}
        <div className="flex items-center gap-2 text-gray-700 font-medium">
          <span className="text-green-600 font-bold">★</span>
          {avgRatingString} ({totalRatingsString})
          <span>•</span>
          {costForTwoMessage}
        </div>

        {/* Cuisines */}
        <p className="text-orange-600 font-semibold mt-2">
          {cuisines?.join(", ")}
        </p>

        {/* Outlet */}
        <div className="mt-3 text-sm text-gray-600">
          <p>
            Outlet: <span className="font-semibold">{areaName}</span>
          </p>
          <p>{sla?.slaString}</p>
        </div>

        {/* Delivery Fee */}
        <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
          <img
            width="18"
            src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_40,h_40/v1648635511/Delivery_fee_new_cjxumu"
            alt="delivery"
          />
          <span>
            {feeDetails?.message?.replace(
              /<b>.*?<\/b>/g,
              ""
            ) || "Delivery info not available"}
          </span>
        </div>
      </div>

      {/* Menu Section */}
      <div className="space-y-4">

        {categories.length === 0 ? (
          <p className="text-gray-500">No categories found</p>
        ) : (
          categories.map((category, index) => (
            <ResCategory
              key={category?.card?.card?.title || index}
              data={category?.card?.card}
              showItems={index === showIndex}
              setShowIndex={() =>
                setShowIndex(index === showIndex ? null : index)
              }
            />
          ))
        )}

      </div>
    </div>
  );
};

export default RestaurantMenuCard;