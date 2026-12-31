import { DeleteRepuestos } from "./DeleteRepuestos";
import "../style/tablaRepuestos.css"
import { DescontarRepuestos } from "./DescontarRepuestos";
import { SumarRepuestos } from "./SumarRepuestos";
export const TablaRepuestos = ({ repuestos }) => {
  if (!repuestos.length) return <p>No hay repuestos cargados.</p>;

  return (
    <div className="tabla-contenedor">
  <table>
    <thead>
      <tr>
        <th>Nombre</th>
        <th>Marca</th>
        <th>Categoría</th>
        <th>Precio</th>
        <th>Cantidad</th>
        <th>Acciones</th>
      </tr>
    </thead>

    <tbody>
      {repuestos.map((r) => (
        <tr key={r.id}>
          <td>{r.nombre}</td>
          <td>{r.marca || "-"}</td>
          <td>{r.categoria || "-"}</td>
          <td>${Number(r.precio_venta).toLocaleString("es-AR")}</td>
          <td>{r.cantidad}</td>
         <td>
  <DeleteRepuestos id={r.id} />
  <DescontarRepuestos id={r.id} />
  <SumarRepuestos id={r.id} />
</td>
        </tr>
      ))}
    </tbody>
  </table>
    </div>
);
};
