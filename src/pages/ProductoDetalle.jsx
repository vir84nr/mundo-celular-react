import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductoDetalle() {

  const { id } = useParams();

  const [producto, setProducto] = useState(null);

  useEffect(() => {

    fetch("/data/productos.json")
      .then((res) => res.json())
      .then((data) => {

        const productoEncontrado = data.find(
          (prod) => prod.id === Number(id)
        );

        setProducto(productoEncontrado);

      });

  }, [id]);

  if (!producto) {
    return <p>Cargando producto...</p>;
  }

  return (
    <div className="detalle-producto">

      <img
        src={producto.imagen}
        alt={producto.nombre}
        width="250"
      />

      <h2>{producto.nombre}</h2>

      <p>Precio: ${producto.precio}</p>

      <p>Stock disponible: {producto.stock}</p>

    </div>
  );
}

export default ProductoDetalle;