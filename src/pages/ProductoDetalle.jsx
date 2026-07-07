import "../assets/styles/detalle.css";
import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { CartContext } from "../context/CartContext";

import {
  doc,
  getDoc
} from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";

function ProductoDetalle() {

  const { id } = useParams();

  const { addToCart } = useContext(CartContext);

  const [producto, setProducto] = useState(null);

  useEffect(() => {

    const obtenerProducto = async () => {

      const ref = doc(db, "Productos", id);

      const respuesta = await getDoc(ref);

      if (respuesta.exists()) {

        setProducto({

          id: respuesta.id,

          ...respuesta.data()

        });

      }

    };

    obtenerProducto();

  }, [id]);

  if (!producto) {

    return <h2>Cargando producto...</h2>;

  }

  return (

    <div className="detalle-producto">

      <div className="detalle-imagen">

        <img

          src={producto.imagen}

          alt={producto.nombre}

        />

      </div>

      <div className="detalle-info">

        <span className="categoria">

          Smartphone

        </span>

        <h1>

          {producto.nombre}

        </h1>

        <div className="estrellas">

          ★★★★★

        </div>

        <h2 className="precio-detalle">

          $

          {producto.precio.toLocaleString("es-AR")}

        </h2>

        <p className="stock-detalle">

          Stock disponible:

          <strong>

            {producto.stock}

          </strong>

        </p>

        <button

          className="btn-carrito"

          onClick={() =>

            addToCart(producto,1)

          }

        >

          Agregar al carrito

        </button>

        <div className="beneficios-detalle">

          <p>🚚 Envío gratis en todo el país</p>

          <p>💳 Hasta 12 cuotas sin interés</p>

          <p>🛡 Garantía oficial</p>

        </div>

      </div>

    </div>

  );

}

export default ProductoDetalle;