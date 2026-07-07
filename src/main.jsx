import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";

// ✅ CONTEXTOS
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";

// 🎨 CSS GLOBAL
import "./assets/styles/global.css";

// Layout
import "./assets/styles/header.css";
import "./assets/styles/navbar.css";
import "./assets/styles/footer.css";
import "./assets/styles/colaboradores.css";

// Páginas
import "./assets/styles/home.css";
import "./assets/styles/productos.css";
import "./assets/styles/detalle.css";
import "./assets/styles/carrito.css";
import "./assets/styles/checkout.css";
import "./assets/styles/login.css";
import "./assets/styles/registro.css";
import "./assets/styles/nosotros.css";
import "./assets/styles/admin.css";

// 🚀 RENDER
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  </StrictMode>
);