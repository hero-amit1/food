import { CDN_URL } from "../utilis/constants";

/* -----------------------------
   MAIN RESTAURANT CARD
------------------------------*/
const RestaurantCard = ({ resData }) => {
  const info = resData?.info || {};

  const {
    cloudinaryImageId,
    name,
    cuisines,
    avgRating,
    costForTwo,
    sla,
  } = info;

  return (
    <div
      className="res-card relative bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-200"
      data-testid="resCard"
    >
      {/* Image */}
      <img
        className="w-full h-40 object-cover"
        alt={name || "restaurant image"}
        src={cloudinaryImageId ? CDN_URL + cloudinaryImageId : ""}
      />

      {/* Content */}
      <div className="p-3">
        <h3 className="font-semibold text-lg truncate">{name}</h3>

        <p className="text-sm text-gray-500 line-clamp-1">
          {cuisines?.join(", ") || "N/A"}
        </p>

        <div className="flex items-center gap-2 mt-1 text-sm">
          <span className="bg-green-600 text-white px-2 py-0.5 rounded-md text-xs">
            ★ {avgRating || "--"}
          </span>
          <span className="text-gray-600">Ratings</span>
        </div>

        <p className="text-sm text-gray-700 mt-1">
          {costForTwo || "Price not available"}
        </p>

        <p className="text-xs text-gray-500">
          {sla?.slaString || "Delivery info unavailable"}
        </p>
      </div>
    </div>
  );
};

export default RestaurantCard;

/* -----------------------------
   HOC: PROMOTED LABEL
------------------------------*/
export const withPromotedLabel = (Component) => {
  return (props) => {
    return (
      <div className="relative">
        <span className="absolute top-2 left-2 z-10 bg-green-600 text-white text-xs px-2 py-1 rounded-md shadow">
          OPEN
        </span>

        <Component {...props} />
      </div>
    );
  };
};