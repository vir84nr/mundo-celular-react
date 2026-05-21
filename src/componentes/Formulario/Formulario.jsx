import { useState } from "react";

function Formulario() {

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");

  const manejarSubmit = (e) => {
    e.preventDefault();

    alert("Formulario enviado");

    setNombre("");
    setEmail("");
  };

  return (
    <div className="formulario">

      <h2>Contacto</h2>

      <form onSubmit={manejarSubmit}>

        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">
          Enviar
        </button>

      </form>

    </div>
  );
}

export default Formulario;