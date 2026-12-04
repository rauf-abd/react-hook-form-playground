import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/form-playground.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
