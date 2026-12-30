import { useState } from "react";
import "../style/addRepuestos.css";
const VACIO = { nombre: "", marca: "",categoria: "", descripcion: "", sku: "", precio_venta: "", cantidad: "" };

export const AddRepuestos = ({ onGuardar }) => {
  const [form, setForm] = useState(VACIO);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const guardado = await onGuardar(form);
    if (guardado) setForm(VACIO);
  };

  return (
    <form className="form-repuesto" onSubmit={handleSubmit}>
      <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} required />
      <input name="marca" placeholder="Marca" value={form.marca} onChange={handleChange} />
      <input name="categoria" placeholder="Categoría" value={form.categoria} onChange={handleChange} />
      <input name="descripcion" placeholder="Descripción" value={form.descripcion} onChange={handleChange} />
      <input name="sku" placeholder="SKU" value={form.sku} onChange={handleChange} />
      <input name="precio_venta" type="number" min="0" step="0.01" placeholder="Precio" value={form.precio_venta} onChange={handleChange} required />
      <input name="cantidad" type="number" min="0" placeholder="Cantidad" value={form.cantidad} onChange={handleChange} required />
      <button type="submit">Guardar</button>
    </form>
  );
};