import "../../assets/styles/navbar.css";
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";

import { AuthContext } from "../../context/AuthContext";
import { CartContext } from "../../context/CartContext";

function Navbar() {

  const { usuario, logout } = useContext(AuthContext);
  const { totalProductos } = useContext(CartContext);

  const navigate = useNavigate();

  const cerrarSesion = async () => {
    await logout();
    navigate("/");
  };

  return (

    <nav className="navbar">

      <div className="nav-container">

        <div className="logo">
          <Link to="/">📱 Mundo Celular</Link>
        </div>

        <div className="nav-links">

          <Link to="/">Inicio</Link>

          <Link to="/productos">Productos</Link>

          <Link to="/nosotros">Nosotros</Link>

          <Link to="/carrito" className="cart-link">
            🛒 Carrito
            {totalProductos > 0 && ` (${totalProductos})`}
          </Link>

          {usuario && (
            <Link to="/admin">
              Administración
            </Link>
          )}

          {usuario ? (
            <button
              className="btn-logout"
              onClick={cerrarSesion}
            >
              Cerrar sesión
            </button>
          ) : (
            <Link
              to="/login"
              className="btn-login"
            >
              Ingresar
            </Link>
          )}

        </div>

      </div>

    </nav>

  );

}

export default Navbar;