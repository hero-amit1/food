import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../utilis/cartSlice";
import Itemlist from "./Itemlist";

const Cart = () => {
  const cartItems = useSelector((store) => store.cart.items);
  const dispatch = useDispatch();

  return (
    <div className="max-w-5xl mx-auto p-6">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">🛒 Your Cart</h1>

        {cartItems.length > 0 && (
          <button
            onClick={() => dispatch(clearCart())}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
          >
            Clear Cart
          </button>
        )}
      </div>

      {/* Cart Summary */}
      <div className="mb-4 text-gray-600">
        Total Items:{" "}
        <span className="font-semibold text-black">
          {cartItems.length}
        </span>
      </div>

      {/* Empty State */}
      {cartItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-gray-50 rounded-2xl shadow-sm">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png"
            alt="empty cart"
            className="w-32 h-32 mb-4 opacity-70"
          />
          <h2 className="text-xl font-semibold text-gray-700">
            Your cart is empty
          </h2>
          <p className="text-gray-500 mt-1">
            Add delicious items to see them here 🍕
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-md p-4">
          <Itemlist items={cartItems} />
        </div>
      )}
    </div>
  );
};

export default Cart;