function FormularioProducto({
  datosForm,
  manejarCambio,
  manejarEnvio
}) {

  return (

    <form className="formulario" onSubmit={manejarEnvio}>

      <h2>Agregar Producto</h2>

      <input
        type="text"
        placeholder="Nombre del producto"
        name="nombre"
        value={datosForm.nombre}
        onChange={manejarCambio}
      />

      <input
        type="number"
        placeholder="Precio"
        name="precio"
        value={datosForm.precio}
        onChange={manejarCambio}
      />

      <input
        type="number"
        placeholder="Stock"
        name="stock"
        value={datosForm.stock}
        onChange={manejarCambio}
      />

      <button type="submit">
        Guardar Producto
      </button>

    </form>

  );
}

export default FormularioProducto;