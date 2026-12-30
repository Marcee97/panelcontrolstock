const pool = require("../config/database");

const listarRepuestos = async (req, res) => {
    try {
        const { rows } = await pool.query(
            "SELECT * FROM repuestos WHERE activo ORDER BY nombre"
        );
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "No se pudo listar" });
    }
};

const crearRepuesto = async (req, res) => {
    const { nombre, marca,categoria, descripcion, sku, precio_venta, cantidad } = req.body;

    if (!nombre?.trim() || !(Number(precio_venta) >= 0) || !(Number(cantidad) >= 0)) {
        return res.status(400).json({ error: "Revisá nombre, precio y cantidad" });
    }

    try {
        const { rows } = await pool.query(
            `INSERT INTO repuestos (nombre, marca, categoria, descripcion, sku, precio_venta, cantidad)
             VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
            [nombre.trim(), marca || null, categoria, descripcion || null, sku || null, precio_venta, cantidad]
        );
        res.status(201).json(rows[0]);
    } catch (error) {
        if (error.code === "23505") {
            return res.status(409).json({ error: "Ese SKU ya existe" });
        }
        console.error(error);
        res.status(500).json({ error: "No se pudo crear" });
    }
};

module.exports = { listarRepuestos, crearRepuesto };