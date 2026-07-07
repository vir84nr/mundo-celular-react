import "../assets/styles/productos.css";
import { useState } from "react";
import ItemListContainer from "../componentes/ItemListContainer/ItemListContainer";

function Productos() {

  const [buscar, setBuscar] = useState("");
  const [orden, setOrden] = useState("");

  return (

    <section className="pagina-productos">

      <div className="encabezado-productos">

        <h1>Nuestros Productos</h1>

        <h3>
          Descubrí nuestros celulares al mejor precio.
        </h3>

      </div>

      {/* =========================
            LISTA DE PRODUCTOS
      ========================== */}

      <div className="productos-contenido">

        <ItemListContainer
          buscar={buscar}
          orden={orden}
        />

      </div>

    </section>

  );

}

export default Productos;