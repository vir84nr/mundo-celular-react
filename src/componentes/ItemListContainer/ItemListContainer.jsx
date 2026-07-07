import { useEffect, useState } from "react";

import ItemList from "../ItemList/ItemList";

import {
  collection,
  getDocs
} from "firebase/firestore";

import {
  db
} from "../../firebase/firebaseConfig";

function ItemListContainer() {

  const [productos, setProductos] = useState([]);

  const [cargando, setCargando] = useState(true);

  const [error, setError] = useState(null);

  const [busqueda, setBusqueda] = useState("");

  const [orden, setOrden] = useState("");

  useEffect(() => {

    const obtenerProductos = async () => {

      try {

        const productosRef =
          collection(db, "Productos");

        const respuesta =
          await getDocs(productosRef);

        const productosFirebase =
          respuesta.docs.map((doc) => ({
            id: doc.id,
            ...doc.data()
          }));

        setProductos(productosFirebase);

      } catch (err) {

        console.log(err);

        setError("Error al cargar productos");

      } finally {

        setCargando(false);

      }

    };

    obtenerProductos();

  }, []);

  const productosFiltrados = productos
    .filter((producto) =>
      producto.nombre
        .toLowerCase()
        .includes(busqueda.toLowerCase())
    )
    .sort((a, b) => {

      if (orden === "menor") {

        return a.precio - b.precio;

      }

      if (orden === "mayor") {

        return b.precio - a.precio;

      }

      return 0;

    });

  if (cargando) {

    return <h2>Cargando productos...</h2>;

  }

  if (error) {

    return <h2>{error}</h2>;

  }

  return (

    <section className="contenedor-productos">



      <div className="barra-filtros">

        <input

          type="text"

          placeholder="🔍 Buscar producto..."

          value={busqueda}

          onChange={(e) =>
            setBusqueda(e.target.value)
          }

        />
              <p className="titulo-productos">

        Explora nuetra coleccion de celulares

      </p>

        <select

          value={orden}

          onChange={(e) =>
            setOrden(e.target.value)
          }

        >

          <option value="">

            Ordenar

          </option>

          <option value="menor">

            Menor precio

          </option>

          <option value="mayor">

            Mayor precio

          </option>

        </select>

      </div>

      {

        productosFiltrados.length > 0

        ?

        <ItemList
          productos={productosFiltrados}
        />

        :

        <h3>

          No se encontraron productos.

        </h3>

      }

    </section>

  );

}

export default ItemListContainer;