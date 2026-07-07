import "../../assets/styles/colaboradores.css";
import "../../assets/styles/footer.css";
import { useEffect, useState } from "react";

function Footer() {

  const [equipo, setEquipo] = useState([]);

  useEffect(() => {

    fetch("/data/nosotros.json")
      .then((respuesta) => respuesta.json())
      .then((datos) => setEquipo(datos))
      .catch((error) => console.log(error));

  }, []);

  return (

    <footer className="footer">

      <div className="footer-container">

        <div className="footer-titulo">

          <h2>
            Nuestros Colaboradores
          </h2>

          <p>
            En tu tienda de celulares online
          </p>

        </div>

        <div className="equipo">

          {equipo.map((persona) => (

            <div
              className="card-persona"
              key={persona.id}
            >

              <img
                src={persona.foto}
                alt={persona.nombre}
              />

              <h3>
                {persona.nombre}
              </h3>

              <span>
                {persona.puesto}
              </span>

            </div>

          ))}

        </div>

        <div className="footer-copy">

          © {new Date().getFullYear()} Mundo Celular · Todos los derechos reservados.

        </div>

      </div>

    </footer>

  );

}

export default Footer;