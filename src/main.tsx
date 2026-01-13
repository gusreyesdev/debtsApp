import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { DebtsApp } from "./DebtsApp";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DebtsApp />
  </StrictMode>
);
