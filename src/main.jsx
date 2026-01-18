import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import Transition from "./components/common/Transition.jsx";
import NavContext from "./context/NavContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Transition>
        <NavContext>
          <App />
        </NavContext>
      </Transition>
    </BrowserRouter>
  </StrictMode>
);
