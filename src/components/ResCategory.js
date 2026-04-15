import Itemlist from "./Itemlist";

const ResCategory = ({ data, showItems, setShowIndex }) => {
  const handleClick = () => {
    setShowIndex();
  };

  return (
    <div className="my-4">

      {/* Accordion Header */}
      <div className="bg-white shadow-md rounded-xl p-4 cursor-pointer transition hover:shadow-lg">

        <div
          className="flex justify-between items-center"
          onClick={handleClick}
        >
          <span className="text-lg font-semibold text-gray-800">
            {data?.title} ({data?.itemCards?.length || 0})
          </span>

          <span
            className={`text-xl transition-transform duration-300 ${
              showItems ? "rotate-180" : ""
            }`}
          >
            🔽
          </span>
        </div>

        {/* Accordion Body */}
        {showItems && (
          <div className="mt-4 border-t pt-4">
            <Itemlist items={data?.itemCards || []} />
          </div>
        )}
      </div>
    </div>
  );
};

export default ResCategory;