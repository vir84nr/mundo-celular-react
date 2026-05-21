import { Routes, Route } from "react-router-dom";

import Layout from "./componentes/Layout/Layout";

import Home from "./pages/Home";
import Productos from "./pages/Productos";
import ProductoDetalle from "./pages/ProductoDetalle";
import Carrito from "./pages/Carrito";
import Nosotros from "./pages/Nosotros";

function App() {
  return (
    <Layout>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/Nosotros" element={<Nosotros />} />

        <Route path="/productos" element={<Productos />} />

        <Route path="/producto/:id" element={<ProductoDetalle />} />

        <Route path="/carrito" element={<Carrito />} />

      </Routes>

    </Layout>
  );
}

export default App;
