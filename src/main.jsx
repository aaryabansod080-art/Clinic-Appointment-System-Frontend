import React from "react";
import axios from 'axios'; // Nayi line
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

// Axios ko credentials allow karne ke liye set karna
axios.defaults.withCredentials = true; // Nayi line

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);