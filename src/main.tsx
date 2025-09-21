import React from "react";
import ReactDOM from "react-dom";
import { BrowserRouter,RouterProvider } from "react-router-dom";
import { Provider } from "react-redux";
import {router} from "./CreateRouter"
import { store } from "./store/redux";   
import { createRoot } from "react-dom/client";
import { StrictMode } from "react";


createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
    <RouterProvider router={router} />;
      
    </Provider>
  </StrictMode>,
);