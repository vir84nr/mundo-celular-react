import { useEffect, useState } from "react";

import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  updateDoc
} from "firebase/firestore";

import { db } from "../../firebase/firebaseConfig";

function AdminCupones() {

  const [cupones, setCupones] = useState([]);

  const [codigo, setCodigo] = useState("");

  const [descuento, setDescuento] = useState("");

  const cargarCupones = async () => {

    const ref = collection(db, "Cupones");

    const respuesta = await getDocs(ref);

    const lista = respuesta.docs.map(doc => ({

      id: doc.id,

      ...doc.data()

    }));

    setCupones(lista);

  };

  useEffect(() => {

    cargarCupones();

  }, []);

  const agregarCupon = async () => {

    if (!codigo || !descuento) return;

    await addDoc(

      collection(db, "Cupones"),

      {

        codigo: codigo.toUpperCase(),

        descuento: Number(descuento),

        activo: true

      }

    );

    setCodigo("");

    setDescuento("");

    cargarCupones();

  };

  const eliminarCupon = async (id) => {

    if (!window.confirm("¿Eliminar cupón?")) return;

    await deleteDoc(doc(db, "Cupones", id));

    cargarCupones();

  };

  const cambiarEstado = async (cupon) => {

    await updateDoc(

      doc(db, "Cupones", cupon.id),

      {

        activo: !cupon.activo

      }

    );

    cargarCupones();

  };

  return (

    <div className="admin-cupones">

      <h2>Administración de Cupones</h2>

      <div className="form-cupon">

        <input

          placeholder="Código"

          value={codigo}

          onChange={(e)=>setCodigo(e.target.value)}

        />

        <input

          type="number"

          placeholder="%"

          value={descuento}

          onChange={(e)=>setDescuento(e.target.value)}

        />

        <button onClick={agregarCupon}>

          Agregar

        </button>

      </div>

      <table className="tabla-admin">

        <thead>

          <tr>

            <th>Código</th>

            <th>Descuento</th>

            <th>Activo</th>

            <th>Acciones</th>

          </tr>

        </thead>

        <tbody>

          {

            cupones.map(cupon=>(

              <tr key={cupon.id}>

                <td>{cupon.codigo}</td>

                <td>{cupon.descuento}%</td>

                <td>

                  {

                    cupon.activo

                    ?

                    "✅"

                    :

                    "❌"

                  }

                </td>

                <td>

                  <button

                    className="btn-editar"

                    onClick={()=>cambiarEstado(cupon)}

                  >

                    {

                      cupon.activo

                      ?

                      "Desactivar"

                      :

                      "Activar"

                    }

                  </button>

                  <button

                    className="btn-eliminar"

                    onClick={()=>eliminarCupon(cupon.id)}

                  >

                    Eliminar

                  </button>

                </td>

              </tr>

            ))

          }

        </tbody>

      </table>

    </div>

  );

}

export default AdminCupones;