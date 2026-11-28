import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

// Bootstrap is no longer imported: all styling lives in App.css
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
