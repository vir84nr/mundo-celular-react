import "../assets/styles/checkout.css";
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

import {
  collection,
  addDoc,
  doc,
  updateDoc,
  increment
} from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";

function Checkout() {

  const {

    cart,

    totalCompra,

    clearCart

  } = useContext(CartContext);

  const [nombre, setNombre] = useState("");

  const [apellido, setApellido] = useState("");

  const [telefono, setTelefono] = useState("");

  const [email, setEmail] = useState("");

  const [ordenId, setOrdenId] = useState("");

  const finalizarCompra = async () => {

    if (

      !nombre ||

      !apellido ||

      !telefono ||

      !email

    ) {

      alert("Complete todos los datos.");

      return;

    }

    try {

      const orden = {

        comprador: {

          nombre,

          apellido,

          telefono,

          email

        },

        productos: cart,

        total: totalCompra,

        fecha: new Date()

      };

      const respuesta = await addDoc(

        collection(db, "Ordenes"),

        orden

      );

      for (const producto of cart) {

        await updateDoc(

          doc(db, "Productos", producto.id),

          {

            stock: increment(-producto.cantidad)

          }

        );

      }

      setOrdenId(respuesta.id);

      // NO limpiar el carrito todavía.
      // Se limpiará cuando el usuario vuelva al inicio.

    } catch (error) {

      console.log(error);

      alert("Ocurrió un error al finalizar la compra.");

    }

  };

  if (ordenId !== "") {

    return (

      <div className="checkout-ok">

        <h1>

          ✅ Compra realizada con éxito

        </h1>

        <h2>

          Número de Orden

        </h2>

        <p className="orden-id">

          {ordenId}

        </p>

        <p>

          Gracias por comprar en <strong>Mundo Celular</strong>.

        </p>

        <Link

          to="/"

          className="btn-volver"

          onClick={clearCart}

        >

          Volver al inicio

        </Link>

      </div>

    );

  }

  return (

    <div className="checkout">

      <h1>

        Finalizar compra

      </h1>

      <div className="form-checkout">

        <input

          type="text"

          placeholder="Nombre"

          value={nombre}

          onChange={(e) =>

            setNombre(e.target.value)

          }

        />

        <input

          type="text"

          placeholder="Apellido"

          value={apellido}

          onChange={(e) =>

            setApellido(e.target.value)

          }

        />

        <input

          type="text"

          placeholder="Teléfono"

          value={telefono}

          onChange={(e) =>

            setTelefono(e.target.value)

          }

        />

        <input

          type="email"

          placeholder="Email"

          value={email}

          onChange={(e) =>

            setEmail(e.target.value)

          }

        />

      </div>

      <div className="resumen-checkout">

        <h2>

          Resumen de compra

        </h2>

        {

          cart.map((producto) => (

            <div

              key={producto.id}

              className="producto-checkout"

            >

              <span>

                {producto.nombre}

              </span>

              <span>

                x{producto.cantidad}

              </span>

              <span>

                $

                {(producto.precio * producto.cantidad).toLocaleString("es-AR")}

              </span>

            </div>

          ))

        }

        <hr />

        <h2>

          Total:

          $

          {totalCompra.toLocaleString("es-AR")}

        </h2>

      </div>

      <button

        className="btn-confirmar"

        onClick={finalizarCompra}

      >

        Confirmar Compra

      </button>

    </div>

  );

}

export default Checkout;