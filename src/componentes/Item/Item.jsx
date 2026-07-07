import { Link } from "react-router-dom";
import { useState, useContext } from "react";
import { CartContext } from "../../context/CartContext";

function Item({ producto }) {

  const [favorito, setFavorito] = useState(false);

  const [cantidad, setCantidad] = useState(0);

  const { addToCart } = useContext(CartContext);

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

  const agregarCarrito = () => {

    if (cantidad > 0) {

      addToCart(producto, cantidad);

      alert("Producto agregado al carrito");

      setCantidad(0);

    }

  };

  return (

    <div className="card-producto">

      <button
        className="favorito"
        onClick={toggleFavorito}
      >

        {favorito ? "❤️" : "🤍"}

      </button>

      <div className="imagen-producto">

        <img

          src={producto.imagen}

          alt={producto.nombre}

        />

      </div>

      <div className="info-producto">

        <h3>

          {producto.nombre}

        </h3>

        <p className="precio">

          $

          {producto.precio.toLocaleString("es-AR")}

        </p>

        {

          producto.stock > 0 ?

          <p className="stock">

            ✔ Stock disponible

          </p>

          :

          <p className="sin-stock">

            Sin stock

          </p>

        }

      </div>

      <div className="contador">

        <button

          onClick={restarCantidad}

          disabled={cantidad === 0}

        >

          −

        </button>

        <span>

          {cantidad}

        </span>

        <button

          onClick={sumarCantidad}

          disabled={cantidad >= producto.stock}

        >

          +

        </button>

      </div>

      <button

        className="btn-carrito"

        onClick={agregarCarrito}

        disabled={

          cantidad === 0 ||

          producto.stock === 0

        }

      >

        Agregar al carrito

      </button>

      <Link

        to={`/producto/${producto.id}`}

        className="btn-detalle"

      >

        Ver detalle

      </Link>

    </div>

  );

}

export default Item;