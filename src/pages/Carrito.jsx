import "../assets/styles/carrito.css";
import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { CartContext } from "../context/CartContext";

import {
  collection,
  getDocs
} from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";

function Carrito() {

  const {

    cart,

    removeFromCart,

    clearCart,

    totalCompra

  } = useContext(CartContext);

  const [cupon, setCupon] = useState("");

  const [cupones, setCupones] = useState([]);

  const [descuento, setDescuento] = useState(0);

  const [mensajeCupon, setMensajeCupon] = useState("");

  useEffect(() => {

    const obtenerCupones = async () => {

      try {

        const cuponesRef = collection(
          db,
          "Cupones"
        );

        const respuesta = await getDocs(cuponesRef);

        const lista = respuesta.docs.map(doc => ({

          id: doc.id,

          ...doc.data()

        }));

        setCupones(lista);

      } catch (error) {

        console.log(error);

      }

    };

    obtenerCupones();

  }, []);

  const aplicarCupon = () => {

    const codigo = cupon.toUpperCase().trim();

    const cuponEncontrado = cupones.find(

      item =>

        item.codigo.toUpperCase() === codigo &&

        item.activo

    );

    if (cuponEncontrado) {

      setDescuento(

        cuponEncontrado.descuento

      );

      setMensajeCupon(

        `✅ Cupón aplicado (${cuponEncontrado.descuento}% de descuento)`

      );

    } else {

      setDescuento(0);

      setMensajeCupon(

        "❌ Cupón inválido o desactivado"

      );

    }

  };

  const totalFinal =

    totalCompra -

    (totalCompra * descuento / 100);

  if (cart.length === 0) {

    return (

      <div className="carrito-vacio">

        <h2>

          🛒 Tu carrito está vacío

        </h2>

        <p>

          Agregá algunos productos para comenzar tu compra.

        </p>

      </div>

    );

  }

  return (

    <section className="carrito">

      <h1>

        Carrito de compras

      </h1>

      {

        cart.map((producto) => (

          <div

            className="item-carrito"

            key={producto.id}

          >

            <img

              src={producto.imagen}

              alt={producto.nombre}

            />

            <div className="info-carrito">

              <h3>

                {producto.nombre}

              </h3>

              <p>

                Precio: $

                {producto.precio.toLocaleString("es-AR")}

              </p>

              <p>

                Cantidad:

                {" "}

                {producto.cantidad}

              </p>

              <p>

                Subtotal:

                $

                {(producto.precio * producto.cantidad)

                  .toLocaleString("es-AR")}

              </p>

            </div>

            <button

              className="btn-eliminar"

              onClick={() =>

                removeFromCart(producto.id)

              }

            >

              Eliminar

            </button>

          </div>

        ))

      }

      <div className="cupon">

        <h3>

          Cupón de descuento

        </h3>

        <input

          type="text"

          placeholder="Ingrese su cupón"

          value={cupon}

          onChange={(e) =>

            setCupon(e.target.value)

          }

        />

        <button

          className="btn-aplicar"

          onClick={aplicarCupon}

        >

          Aplicar cupón

        </button>

        {

          mensajeCupon && (

            <p className="mensaje-cupon">

              {mensajeCupon}

            </p>

          )

        }

      </div>

      <div className="resumen">

        <h2>

          Total:

          $

          {totalCompra.toLocaleString("es-AR")}

        </h2>

        {

          descuento > 0 && (

            <>

              <h3>

                Descuento:

                {" "}

                {descuento}%

              </h3>

              <h2>

                Total Final:

                $

                {totalFinal.toLocaleString("es-AR")}

              </h2>

            </>

          )

        }

        {

          descuento === 0 && (

            <h2>

              Total Final:

              $

              {totalCompra.toLocaleString("es-AR")}

            </h2>

          )

        }

        <div className="acciones-carrito">

          <button

            className="btn-vaciar"

            onClick={clearCart}

          >

            Vaciar carrito

          </button>

          <Link

            to="/checkout"

            className="btn-finalizar"

          >

            Finalizar compra

          </Link>

        </div>

      </div>

    </section>

  );

}

export default Carrito;