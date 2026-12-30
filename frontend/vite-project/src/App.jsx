import { useState, useEffect } from "react";
import { AddRepuestos } from "./ui/AddRepuestos";
import { TablaRepuestos } from "./ui/TablaRepuestos";

const API = "http://localhost:3000/ingreso";

export const App = () => {
  const [repuestos, setRepuestos] = useState([]);

  useEffect(() => {
    fetch(`${API}/repuestos`)
      .then((res) => {
        if (!res.ok) throw new Error("Error al listar");
        return res.json();
      })
      .then(setRepuestos)
      .catch((error) => console.error(error));
  }, []);

  const agregarRepuesto = async (datos) => {
    try {
      const res = await fetch(`${API}/repuestos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });
      const respuesta = await res.json();

      if (!res.ok) {
        alert(respuesta.error);
        return false;
      }

      setRepuestos((previos) => [...previos, respuesta]);
      return true;
    } catch {
      alert("No se pudo conectar con el servidor");
      return false;
    }
  };

  return (
    <>
      <AddRepuestos onGuardar={agregarRepuesto} />
      <TablaRepuestos repuestos={repuestos} />
    </>
  );
};