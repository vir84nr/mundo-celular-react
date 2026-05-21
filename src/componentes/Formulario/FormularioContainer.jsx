import { useState } from "react";
import FormularioProducto from "./FormularioProducto";

function FormularioContainer() {

  const [datosForm, setDatosForm] = useState({
    nombre: "",
    precio: "",
    stock: "",
  });

  const manejarCambio = (e) => {

    const { name, value } = e.target;

    setDatosForm({
      ...datosForm,
      [name]: value,
    });

  };

  const manejarEnvio = (e) => {

    e.preventDefault();

    console.log("Producto enviado:", datosForm);

    alert("Producto agregado correctamente");

    setDatosForm({
      nombre: "",
      precio: "",
      stock: "",
    });

  };

  return (
    <FormularioProducto
      datosForm={datosForm}
      manejarCambio={manejarCambio}
      manejarEnvio={manejarEnvio}
    />
  );
}

export default FormularioContainer;