import { useState } from "react";

const User = ({ name }) => {
  const [count, setCount] = useState(0);

  return (
    <div className="flex justify-center items-center p-6">

      <div className="w-80 bg-white shadow-xl rounded-2xl p-6 text-center border hover:shadow-2xl transition">

        {/* Avatar */}
        <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
          {name?.charAt(0) || "U"}
        </div>

        {/* Name */}
        <h2 className="text-xl font-bold mt-4 text-gray-800">
          {name}
        </h2>

        {/* Counter */}
        <div className="mt-3 text-gray-600">
          <p className="text-sm">Counter</p>
          <p className="text-2xl font-bold text-indigo-600">{count}</p>
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-4">

          <button
            onClick={() => setCount(count + 1)}
            className="px-4 py-1 bg-green-500 hover:bg-green-600 text-white rounded-lg transition"
          >
            +
          </button>

          <button
            onClick={() => setCount(count - 1)}
            className="px-4 py-1 bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
          >
            -
          </button>

        </div>

        {/* Info */}
        <div className="mt-6 text-gray-600 text-sm space-y-1">
          <p>📍 Location: Mumbai</p>
          <p>📞 Contact: @soham16</p>
        </div>

      </div>
    </div>
  );
};

export default User;