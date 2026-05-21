import { useEffect, useState } from "react";

function Footer() {

  const [equipo, setEquipo] = useState([]);

  useEffect(() => {

    fetch("/data/nosotros.json")
      .then((respuesta) => respuesta.json())
      .then((datos) => setEquipo(datos));

  }, []);

  return (
    <footer className="footer">

      <div className="empresa">

        <h2>Nuestros Colaboradores</h2>

        <p> En tu tienda de celulares online</p>

      </div>

      <div className="equipo">

        {equipo.map((persona) => (

          <div className="card-persona" key={persona.id}>

            <img
              src={persona.foto}
              alt={persona.nombre}
              width="120"
            />

            <h3>{persona.nombre}</h3>

            <p>{persona.puesto}</p>

          </div>

        ))}

      </div>

    </footer>
  );
}

export default Footer;
