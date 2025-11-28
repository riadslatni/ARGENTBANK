import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authentification/authSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});
