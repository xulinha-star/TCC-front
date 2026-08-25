import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./pages/telas/App.jsx";
import "./pages/telas/style.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
