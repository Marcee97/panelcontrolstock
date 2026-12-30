export const TablaRepuestos = ({ repuestos }) => {
  if (!repuestos.length) return <p>No hay repuestos cargados.</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Marca</th>
          <th>Categoría</th> {/* después de <th>Marca</th> */}
          <th>Precio</th>
          <th>Cantidad</th>
        </tr>
      </thead>
      <tbody>
        {repuestos.map((r) => (
          <tr key={r.id}>
            <td>{r.nombre}</td>
            <td>{r.marca || "-"}</td>
            <td>{r.categoria || "-"}</td> {/* después del td de marca */}
            <td>${Number(r.precio_venta).toLocaleString("es-AR")}</td>
            <td>{r.cantidad}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
