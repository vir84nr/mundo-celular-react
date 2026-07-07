import "../assets/styles/home.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="home">

      <div className="hero">

        <div className="hero-texto">

          <span className="badge">
            🔥 Tienda oficial
          </span>

          <h2>
            Encontrá el celular perfecto para vos
          </h2>

          <p>
            Tecnología de última generación, precios accesibles
            y envío a todo el país. Comprá fácil, rápido y seguro.
          </p>

          <div className="hero-botones">

            <Link to="/productos" className="btn">
              Ver productos
            </Link>

            <Link to="/nosotros" className="btn btn-secundario">
              Conocenos
            </Link>

          </div>

        </div>

        <div className="hero-imagen">

          <img
            src="/images/banner.jpg"
            alt="Mundo Celular"
          />

        </div>

      </div>

      <section className="beneficios">

        <div className="card-beneficio">
          🚚 Envíos a todo el país
        </div>

        <div className="card-beneficio">
          🔒 Compra segura
        </div>

        <div className="card-beneficio">
          ⭐ Calidad garantizada
        </div>

      </section>

    </section>
  );
}

export default Home;