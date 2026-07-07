import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./componentes/ProtectedRoute/ProtectedRoute";

import Layout from "./componentes/Layout/Layout";

import Home from "./pages/Home";
import Productos from "./pages/Productos";
import ProductoDetalle from "./pages/ProductoDetalle";
import Carrito from "./pages/Carrito";
import Nosotros from "./pages/Nosotros";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import AdminPanel from "./pages/AdminPanel";
import Checkout from "./pages/Checkout";

function App() {
  console.log("APP CON CHECKOUT");

  return (

    <Layout>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/nosotros"
          element={<Nosotros />}
        />

        <Route
          path="/productos"
          element={<Productos />}
        />

        <Route
          path="/producto/:id"
          element={<ProductoDetalle />}
        />

        <Route
          path="/carrito"
          element={<Carrito />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/registro"
          element={<Registro />}
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminPanel />
            </ProtectedRoute>
          }
        />
        <Route
  path="/checkout"
  element={<Checkout />}
/>

      </Routes>

    </Layout>

  );

}

export default App;