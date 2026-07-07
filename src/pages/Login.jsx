/*import "../assets/styles/login.css";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const { login } = useContext(AuthContext);

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const iniciarSesion = async (e) => {

    e.preventDefault();

    try {

      await login(email, password);

      navigate("/admin");

    } catch {

      setError("Correo o contraseña incorrectos");

    }

  };

  return (

    <div className="login-container">

      <h2>Iniciar sesión</h2>

      <form onSubmit={iniciarSesion}>

        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          required
        />

        <button type="submit">

          Ingresar

        </button>

      </form>

      {

        error &&

        <p className="error">

          {error}

        </p>

      }

      <p>

        ¿No tenés cuenta?

        <Link to="/registro">

          Registrarse

        </Link>

      </p>

    </div>

  );

}

export default Login;*/

import "../assets/styles/login.css";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const iniciarSesion = async (e) => {
    e.preventDefault();

    try {
      await login(email, password);
      navigate("/admin");
    } catch {
      setError("Correo o contraseña incorrectos");
    }
  };

  return (
    <div className="login"> {/* 👈 CAMBIO IMPORTANTE */}

      <div className="login-card">

        <h1>Iniciar sesión</h1>

        <form onSubmit={iniciarSesion}>

          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            required
          />

          <button type="submit">
            Ingresar
          </button>

        </form>

        {error && (
          <p className="error-login">
            {error}
          </p>
        )}

        {/*<p>
          ¿No tenés cuenta?{" "}
          <Link to="/registro">
            Registrarse
          </Link>
        </p>*/}

      </div>

    </div>
  );
}

export default Login;