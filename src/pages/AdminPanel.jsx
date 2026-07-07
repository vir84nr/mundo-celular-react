import "../assets/styles/admin.css";
import { useState } from "react";
import Admin from "./Admin";
import AdminCupones from "../componentes/AdminCupones/AdminCupones";

function AdminPanel() {

  const [seccion, setSeccion] = useState("productos");

  return (

    <div className="panel-admin">

      <h1>Panel de Administración</h1>

      <div className="tabs-admin">

        <button
          className={seccion === "productos" ? "activo" : ""}
          onClick={() => setSeccion("productos")}
        >
          📦 Productos
        </button>

        <button
          className={seccion === "cupones" ? "activo" : ""}
          onClick={() => setSeccion("cupones")}
        >
          🎟 Cupones
        </button>

      </div>

      {

        seccion === "productos"

          ? <Admin />

          : <AdminCupones />

      }

    </div>

  );

}

export default AdminPanel;