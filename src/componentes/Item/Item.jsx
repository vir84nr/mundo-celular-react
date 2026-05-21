import { Link } from "react-router-dom";
import { useState } from "react";

function Item({ producto }) {

  const [favorito, setFavorito] = useState(false);

  const [cantidad, setCantidad] = useState(0);

  const toggleFavorito = () => {
    setFavorito(!favorito);
  };

  const sumarCantidad = () => {

    if (cantidad < producto.stock) {
      setCantidad(cantidad + 1);
    }

  };

  const restarCantidad = () => {

    if (cantidad > 0) {
      setCantidad(cantidad - 1);
    }

  };

  return (
    <div className="card-producto">

      <span
        className="favorito"
        onClick={toggleFavorito}
      >
        {favorito ? "⭐" : "☆"}
      </span>

      <img
        src={producto.imagen}
        alt={producto.nombre}
      />

      <h3>{producto.nombre}</h3>

      <p className="precio">
        ${producto.precio}
      </p>

      {
        producto.stock > 0
          ? (
            <p className="stock">
              Stock disponible: {producto.stock}
            </p>
          )
          : (
            <p className="sin-stock">
              Sin stock
            </p>
          )
      }

      <div className="contador">

        <button
          onClick={restarCantidad}
          disabled={cantidad === 0}
        >
          -
        </button>

        <span>{cantidad}</span>

        <button
          onClick={sumarCantidad}
          disabled={cantidad >= producto.stock}
        >
          +
        </button>

      </div>

      <button
        className="btn-carrito"
        disabled={producto.stock === 0}
      >
        Agregar al carrito
      </button>

      <Link
        className="btn-detalle"
        to={`/producto/${producto.id}`}
      >
        Ver detalle
      </Link>

    </div>
  );
}

export default Item;