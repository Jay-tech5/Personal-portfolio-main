import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { portfolio } from "./data/portfolio";
import "./index.css";

document.title = `${portfolio.name} — ${portfolio.role}`;

const root = document.getElementById("root");

if (!root) {
  throw new Error("Root element #root was not found.");
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
