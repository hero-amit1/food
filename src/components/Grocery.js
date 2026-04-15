import { ShoppingCart } from "lucide-react";
import { useDispatch } from "react-redux";
import { addItem } from "../utilis/cartSlice";

const Grocery = () => {
  const dispatch = useDispatch();

  const products = [
    {
      id: 1,
      name: "Fresh Apples",
      price: "₹120/kg",
      img: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6",
    },
    {
      id: 2,
      name: "Organic Vegetables",
      price: "₹80/kg",
      img: "https://images.unsplash.com/photo-1540420773420-3366772f4999",
    },
    {
      id: 3,
      name: "Fresh Milk",
      price: "₹60/litre",
      img: "https://images.unsplash.com/photo-1563636619-e9143da7973b",
    },
    {
      id: 4,
      name: "Brown Bread",
      price: "₹45/pack",
      img: "https://images.unsplash.com/photo-1509440159596-0249088772ff",
    },
    {
      id: 5,
      name: "Eggs (Farm Fresh)",
      price: "₹150/dozen",
      img: "https://images.unsplash.com/photo-1587486913049-53fc88980cfc",
    },
    {
      id: 6,
      name: "Bananas",
      price: "₹60/dozen",
      img: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e",
    },
    {
      id: 7,
      name: "Rice Premium",
      price: "₹120/kg",
      img: "https://images.unsplash.com/photo-1604908176997-125f25cc500f",
    },
    {
      id: 8,
      name: "Cooking Oil",
      price: "₹180/litre",
      img: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6",
    },
  ];

  const handleAddToCart = (item) => {
    dispatch(addItem(item));
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">

      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <ShoppingCart className="w-8 h-8 text-green-600" />
        <h1 className="text-3xl font-bold">Online Grocery Store</h1>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

        {products.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden"
          >
            <img
              src={item.img}
              alt={item.name}
              className="h-48 w-full object-cover"
            />

            <div className="p-4">
              <h3 className="font-semibold text-lg">{item.name}</h3>
              <p className="text-green-600 font-bold">{item.price}</p>

              <button
                onClick={() => handleAddToCart(item)}
                className="mt-3 w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default Grocery;