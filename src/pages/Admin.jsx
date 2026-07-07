import { useEffect, useState } from "react";

import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  updateDoc,
  doc
} from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";

function Admin() {

  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");
  const [imagen, setImagen] = useState("");

  const [productoEditando, setProductoEditando] = useState(null);

  const obtenerProductos = async () => {

    try {

      const productosRef = collection(db, "Productos");

      const respuesta = await getDocs(productosRef);

      const listaProductos = respuesta.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));

      setProductos(listaProductos);

    } catch (error) {

      console.log(error);

    } finally {

      setCargando(false);

    }

  };

  useEffect(() => {

    obtenerProductos();

  }, []);

  const limpiarFormulario = () => {

    setNombre("");
    setDescripcion("");
    setPrecio("");
    setStock("");
    setImagen("");

    setProductoEditando(null);

  };

  const agregarProducto = async () => {

    if (
      !nombre ||
      !descripcion ||
      !precio ||
      !stock ||
      !imagen
    ) {

      alert("Complete todos los campos.");

      return;

    }

    try {

      await addDoc(

        collection(db, "Productos"),

        {

          nombre,

          descripcion,

          precio: Number(precio),

          stock: Number(stock),

          imagen

        }

      );

      limpiarFormulario();

      obtenerProductos();

      alert("Producto agregado correctamente.");

    } catch (error) {

      console.log(error);

    }

  };

  const editarProducto = (producto) => {

    setProductoEditando(producto);

    setNombre(producto.nombre);
    setDescripcion(producto.descripcion);
    setPrecio(producto.precio);
    setStock(producto.stock);
    setImagen(producto.imagen);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  };

  const guardarCambios = async () => {

    if (!productoEditando) return;

    try {

      await updateDoc(

        doc(db, "Productos", productoEditando.id),

        {

          nombre,

          descripcion,

          precio: Number(precio),

          stock: Number(stock),

          imagen

        }

      );

      limpiarFormulario();

      obtenerProductos();

      alert("Producto actualizado correctamente.");

    } catch (error) {

      console.log(error);

    }

  };

  const eliminarProducto = async (id) => {

    const confirmar = window.confirm(
      "¿Desea eliminar este producto?"
    );

    if (!confirmar) return;

    try {

      await deleteDoc(
        doc(db, "Productos", id)
      );

      obtenerProductos();

      alert("Producto eliminado.");

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="admin">

      <h1>Administración de Productos</h1>

      <div className="form-admin">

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
          placeholder="Descripción"
          value={descripcion}
          onChange={(e) =>
            setDescripcion(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Precio"
          value={precio}
          onChange={(e) =>
            setPrecio(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Stock"
          value={stock}
          onChange={(e) =>
            setStock(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="/images/celular1.jpg"
          value={imagen}
          onChange={(e) =>
            setImagen(e.target.value)
          }
        />

        {

          productoEditando ?

          (

            <>

              <button
                onClick={guardarCambios}
              >

                Guardar cambios

              </button>

              <button
                className="btn-cancelar"
                onClick={limpiarFormulario}
              >

                Cancelar

              </button>

            </>

          )

          :

          (

            <button
              onClick={agregarProducto}
            >

              Agregar producto

            </button>

          )

        }

      </div>

      {

        cargando ?

        (

          <p>Cargando productos...</p>

        )

        :

        (

          <table className="tabla-responsive">

            <thead>

              <tr>

                <th>Imagen</th>

                <th>Nombre</th>

                <th>Precio</th>

                <th>Stock</th>

                <th>Acciones</th>

              </tr>

            </thead>

            <tbody>

              {

                productos.map((producto) => (

                  <tr key={producto.id}>

                    <td>

                      <img

                        src={producto.imagen}

                        alt={producto.nombre}

                        width="70"

                      />

                    </td>

                    <td>

                      {producto.nombre}

                    </td>

                    <td>

                      $

                      {producto.precio.toLocaleString("es-AR")}

                    </td>

                    <td>

                      {producto.stock}

                    </td>

                    <td>

                      <button

                        className="btn-editar"

                        onClick={() =>
                          editarProducto(producto)
                        }

                      >

                        ✏️
  <span></span>

                      </button>

                      <button

                        className="btn-eliminar"

                        onClick={() =>
                          eliminarProducto(producto.id)
                        }

                      >

                         🗑️
  <span></span>

                      </button>

                    </td>

                  </tr>

                ))

              }

            </tbody>

          </table>

        )

      }

    </div>

  );

}

export default Admin;