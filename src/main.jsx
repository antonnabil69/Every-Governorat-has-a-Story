import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { CartProvider } from "react-use-cart";
import { LanguageProvider } from "./context/LanguageContext.jsx";
import router from "./routes/router.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CartProvider>
      <LanguageProvider>
        <RouterProvider router={router} />
      </LanguageProvider>
    </CartProvider>
  </StrictMode>
);
