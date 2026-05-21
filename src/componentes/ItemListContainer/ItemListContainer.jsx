import { useEffect, useState } from "react";
import ItemList from "../ItemList/ItemList";

function ItemListContainer() {

  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {

    fetch("/data/productos.json")
      .then((res) => res.json())
      .then((data) => setProductos(data))
      .finally(() => setCargando(false));

  }, []);

  if (cargando) {
    return <p>Cargando productos...</p>;
  }

  return (
    <div>
      <h2>Productos</h2>

      <ItemList productos={productos} />

    </div>
  );
}

export default ItemListContainer;