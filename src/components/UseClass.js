import React from "react";

class UserClass extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0,
      loading: true,
      userinfo: {
        name: "Loading...",
        location: "Loading...",
        avatar_url: "",
      },
    };
  }

  async componentDidMount() {
    try {
      const data = await fetch(
        "https://api.github.com/users/SohamShinde160"
      );
      const json = await data.json();

      this.setState({
        userinfo: json,
        loading: false,
      });
    } catch (error) {
      console.error("Error fetching user:", error);
      this.setState({ loading: false });
    }
  }

  render() {
    const { count, loading, userinfo } = this.state;
    const { name, location, avatar_url } = userinfo;

    if (loading) {
      return (
        <div className="flex justify-center items-center p-10">
          <h2 className="text-gray-500 text-lg animate-pulse">
            Loading profile...
          </h2>
        </div>
      );
    }

    return (
      <div className="flex justify-center p-6">

        <div className="w-80 bg-white shadow-2xl rounded-2xl p-6 text-center border hover:shadow-xl transition">

          {/* Avatar */}
          <img
            src={avatar_url}
            alt={name}
            className="w-24 h-24 mx-auto rounded-full object-cover border-4 border-indigo-200"
          />

          {/* Name */}
          <h2 className="text-xl font-bold mt-4 text-gray-800">
            {name}
          </h2>

          {/* Location */}
          <p className="text-gray-500 text-sm">
            📍 {location}
          </p>

          {/* Counter */}
          <div className="mt-4">
            <p className="text-sm text-gray-500">Counter</p>
            <p className="text-2xl font-bold text-indigo-600">{count}</p>
          </div>

          {/* Buttons */}
          <div className="flex justify-center gap-4 mt-4">

            <button
              onClick={() =>
                this.setState({ count: this.state.count + 1 })
              }
              className="px-4 py-1 bg-green-500 hover:bg-green-600 text-white rounded-lg transition"
            >
              +
            </button>

            <button
              onClick={() =>
                this.setState({ count: this.state.count - 1 })
              }
              className="px-4 py-1 bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
            >
              -
            </button>

          </div>

          {/* Footer */}
          <p className="text-xs text-gray-400 mt-6">
            GitHub Profile Card 🚀
          </p>

        </div>
      </div>
    );
  }
}

export default UserClass;