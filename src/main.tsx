import React from "react";
import ReactDOM from "react-dom/client";

import { Toaster } from "react-hot-toast";

import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />

    <Toaster
      position="top-right"
      reverseOrder={false}
      toastOptions={{
        duration: 2000,
        style: {
          borderRadius: "18px",
          background: "#FF5C9A",
          color: "#fff",
          fontWeight: "600",
          padding: "16px",
        },
      }}
    />
  </React.StrictMode>
);