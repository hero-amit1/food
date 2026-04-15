import React from "react";
import { useRouteError, Link } from "react-router-dom";

const Error = () => {
  const err = useRouteError();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">

      <div className="bg-white shadow-lg rounded-2xl p-8 text-center max-w-md w-full">

        <h1 className="text-4xl font-bold text-red-600 mb-2">
          Oops!
        </h1>

        <p className="text-gray-600 mb-4">
          Something went wrong. The page you are looking for is not available.
        </p>

        <div className="bg-red-50 text-red-700 p-3 rounded-lg mb-4">
          <p className="font-semibold">
            {err?.status ? `${err.status}` : "Error"}{" "}
            {err?.statusText ? `: ${err.statusText}` : ""}
          </p>
        </div>

        <Link
          to="/"
          className="inline-block bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition"
        >
          Go Back Home
        </Link>

      </div>
    </div>
  );
};

export default Error;