import React from "react";

class About extends React.Component {
  render() {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-50 to-purple-100 p-6">
        <div className="bg-white shadow-2xl rounded-2xl p-10 max-w-2xl text-center border">

          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            About Us
          </h1>

          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            Welcome to our <span className="font-semibold text-blue-600">Food Ordering Platform</span>.
            We aim to deliver fresh, delicious meals to your doorstep with
            speed, quality, and care.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h3 className="font-semibold text-blue-700">Fast Delivery</h3>
            </div>

            <div className="p-4 bg-green-50 rounded-lg">
              <h3 className="font-semibold text-green-700">Fresh Food</h3>
            </div>

            <div className="p-4 bg-purple-50 rounded-lg">
              <h3 className="font-semibold text-purple-700">Best Quality</h3>
            </div>
          </div>

          <p className="text-sm text-gray-400 mt-8">
            Built with React ❤️ for a seamless user experience
          </p>

        </div>
      </div>
    );
  }
}

export default About;