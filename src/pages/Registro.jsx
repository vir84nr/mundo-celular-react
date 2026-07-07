import "../assets/styles/registro.css";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Registro() {

  const { register } = useContext(AuthContext);

  const navigate = useNavigate();

  const [email,setEmail]=useState("");

  const [password,setPassword]=useState("");

  const registrar = async (e)=>{

    e.preventDefault();

    try{

      await register(email,password);

      navigate("/admin");

    }catch{

      alert("No se pudo registrar el usuario");

    }

  }

  return(

    <div className="login-container">

      <h2>Crear cuenta</h2>

      <form onSubmit={registrar}>

        <input
          type="email"
          placeholder="Correo"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button>

          Registrarse

        </button>

      </form>

    </div>

  )

}

export default Registro;