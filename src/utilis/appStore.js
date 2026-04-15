import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

const appStore = configureStore({
  reducer: {
    cart: cartReducer,
  },

  // Enable Redux DevTools only in development
  devTools: process.env.NODE_ENV !== "production",

  // Middleware is already included by default in Redux Toolkit
  // but keeping this here makes future scaling easier
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: true,
    }),
});

export default appStore;