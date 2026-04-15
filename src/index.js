import React, {
  lazy,
  Suspense,
  useEffect,
  useState,
} from "react";

import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";

import Header from "./components/Header";
import Body from "./components/Body";
import About from "./components/About";
import Contact from "./components/Contact";
import Error from "./components/Error";
import RestaurantMenuCard from "./components/RestaurantMenuCard";
import Cart from "./components/Cart";

import userContext from "./utilis/UserContext";
import { Provider } from "react-redux";
import appStore from "./utilis/appStore";

// Lazy loaded component
const Grocery = lazy(() => import("./components/Grocery"));

/* ---------------- APP LAYOUT ---------------- */

const AppLayout = () => {
  const [loggedinInfo, setLoggedinInfo] = useState("Guest");

  useEffect(() => {
    const newData = {
      name: "Soham S",
    };
    setLoggedinInfo(newData.name);
  }, []);

  return (
    <Provider store={appStore}>
      <userContext.Provider
        value={{ isLoggedUser: loggedinInfo, setLoggedinInfo }}
      >
        <div className="app min-h-screen bg-gray-50">
          <Header />
          <Outlet />
        </div>
      </userContext.Provider>
    </Provider>
  );
};

/* ---------------- ROUTER ---------------- */

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <Error />,
    children: [
      { path: "/", element: <Body /> },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
      { path: "/cart", element: <Cart /> },
      {
        path: "/grocery",
        element: (
          <Suspense
            fallback={
              <div className="p-10 text-center text-gray-500 animate-pulse">
                Loading Grocery Store...
              </div>
            }
          >
            <Grocery />
          </Suspense>
        ),
      },
      {
        path: "/restaurant/:resId",
        element: <RestaurantMenuCard />,
      },
    ],
  },
]);

/* ---------------- ROOT ---------------- */

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRouter} />);