import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import HomeCompanent from "./home";
import AboutComponent from "./about";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <h1>Bismillah</h1>
    <HomeCompanent />
    <AboutComponent />
  </StrictMode>
);
